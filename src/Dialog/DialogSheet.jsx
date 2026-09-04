import { splitProps, mergeProps, createEffect, createSignal, on, onCleanup, Show } from 'solid-js'
import { Portal } from 'solid-js/web'
import { trapFocus } from '@zag-js/focus-trap'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import { useScrollLock } from '../utils/useScrollLock.js'
import styles from './Dialog.module.css'

// DialogSheet — the bottom-sheet presentation of `Dialog` (mode="sheet").
// Standalone, deliberately NOT the ark dialog.
//
// Why this exists (Aug 2026): the ark dialog is modal by default, and its
// body scroll-lock (@zag-js/remove-scroll) pins <body> on iOS with
// `position: fixed` (setBodyStyleIOS in remove-scroll). On an installed
// standalone PWA (`viewport-fit=cover` + black-translucent status bar) that
// makes WebKit stop extending the layout viewport under the status bar, so
// the viewport height shrinks (~47px). Every `position: fixed` / `100dvh`
// surface then bottoms out above the real screen bottom, leaving a dark gap
// under a bottom-anchored sheet. The non-modal BottomSheet never shrinks
// (it locks with a plain `overflow: hidden`, no pinning), and its
// flush-to-true-bottom behavior is this library's standard for sheets.
//
// Sheet mode therefore cannot reuse the ark modal; it is rendered here as a
// BottomSheet-style overlay (fixed + presence gate + focus trap + our own
// scroll lock, all Ark-free) so it stays flush to the true screen bottom.
//
// This component covers only the FIRST of the modal's three layers:
//   1. Essential layer (implemented): dismiss semantics (Escape + opt-in
//      backdrop tap, both blocked while `loading`), a shared @zag-js focus
//      trap (same stack BottomSheet uses, so it pauses a parent modal
//      dialog's trap), and aria-labelledby wiring.
//   2. NEVER use ark's modal scroll-lock: restoring it re-introduces the iOS
//      viewport shrink above — the entire reason this component exists.
//      Background lock is done via `useScrollLock` (overflow: hidden), the
//      same non-pinning mechanism BottomSheet already ships.
//
// If someone needs BOTH a locked background AND a flush bottom on iOS
// standalone, present content over BottomSheet (or ark's Drawer, non-modal)
// — never route a bottom-anchored surface through the ark modal.

const EXIT_FALLBACK_MS = 200 // --b-duration-overlay-exit

const toMs = (value) => {
  const v = String(value).trim().toLowerCase()
  if (!v) return 0
  if (v.endsWith('ms')) return parseFloat(v) || 0
  if (v.endsWith('s')) return (parseFloat(v) || 0) * 1000
  return parseFloat(v) || 0
}

let titleSeq = 0

/**
 * @param {{
 *   open: boolean
 *   title?: string
 *   footer?: import('solid-js').JSX.Element
 *   footerPlacement?: 'top' | 'bottom'
 *   backdropBlur?: boolean
 *   backdropDismissible?: boolean
 *   loading?: boolean
 *   lazyMount?: boolean
 *   unmountOnExit?: boolean
 *   class?: string
 *   onDismiss?: () => void
 *   children?: import('solid-js').JSX.Element
 * }} props
 */
export function DialogSheet(props) {
  const [local] = splitProps(
    mergeProps({ lazyMount: true, unmountOnExit: true }, props),
    [
      'open', 'title', 'children', 'footer', 'footerPlacement',
      'backdropBlur', 'backdropDismissible', 'loading',
      'lazyMount', 'unmountOnExit', 'class', 'onDismiss',
    ],
  )

  const readOpen = () => local.open

  // Presence gate (mirrors ark's Presence / BottomSheet): the overlay emits
  // DOM nodes only after the first open and, with `unmountOnExit`, survives
  // the exit transition so the slide-down still plays.
  const [present, setPresent] = createSignal(local.lazyMount === false ? true : readOpen())
  // `shown` drives `data-state`. When a lazy sheet mounts for the first time it
  // is inserted in the closed state and flipped open right after — forcing a
  // style recalc in between so the closed→open CSS transition plays instead of
  // the sheet popping in already-open.
  const [shown, setShown] = createSignal(readOpen())

  let contentEl
  let exitTimer = null

  const measureExitMs = () => {
    if (!contentEl) return EXIT_FALLBACK_MS
    const duration = getComputedStyle(contentEl).transitionDuration
    const ms = String(duration)
      .split(',')
      .reduce((max, d) => Math.max(max, toMs(d)), 0)
    return ms > 0 ? ms : EXIT_FALLBACK_MS
  }

  createEffect(on(readOpen, (open, prevOpen) => {
    if (open) {
      if (exitTimer) { clearTimeout(exitTimer); exitTimer = null }
      if (present()) {
        setShown(true)
      } else {
        setPresent(true)
        // DOM updates synchronously in Solid, so the sheet is inserted (still
        // closed) by the time setPresent returns; force one style recalc, then
        // flip to the open state so the slide-up transition runs.
        const flipOpen = () => {
          if (contentEl) void contentEl.offsetWidth
          setShown(true)
        }
        if (contentEl) flipOpen()
        else queueMicrotask(flipOpen)
      }
    } else if (prevOpen) {
      setShown(false)
      if (local.unmountOnExit) {
        exitTimer = setTimeout(() => {
          exitTimer = null
          setPresent(false)
        }, measureExitMs())
      }
    }
  }))

  onCleanup(() => {
    if (exitTimer) clearTimeout(exitTimer)
  })

  // Lock body scroll while open — plain `overflow: hidden` via the shared
  // counter, never ark's position:fixed pinning (see the header comment).
  useScrollLock(readOpen)

  // Focus-trap the sheet while it is open (BottomSheet's exact strategy).
  // @zag-js/focus-trap keeps a module-level trap stack shared with ark's
  // dialog trap: opening a portaled Select inside this sheet pauses this
  // trap so the sheet's filter input can hold focus on iOS, and closing it
  // resumes this trap.
  createEffect(on(readOpen, (open) => {
    if (!open) return
    const destroy = trapFocus(contentEl, {
      initialFocus: false,
      escapeDeactivates: false,
      clickOutsideDeactivates: false,
      allowOutsideClick: true,
      returnFocusOnDeactivate: true,
    })
    onCleanup(destroy)
  }))

  // Escape dismisses as an explicit cancel. Independent of
  // `backdropDismissible`: ark's modal dialog also closes on Escape by
  // default. While `loading` the dialog is undismissable, so Escape is a no-op.
  createEffect(on(readOpen, (open) => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Esc') {
        e.preventDefault()
        if (!local.loading) local.onDismiss?.()
      }
    }
    document.addEventListener('keydown', onKey)
    onCleanup(() => document.removeEventListener('keydown', onKey))
  }))

  const handleBackdropClick = () => {
    if (local.backdropDismissible && !local.loading) local.onDismiss?.()
  }

  const title = local.title
  const titleId = title ? `balik-dialog-title-${++titleSeq}` : undefined
  const state = () => (shown() ? 'open' : 'closed')

  return (
    <Show when={present()}>
      <Portal mount={document.body}>
        <div
          class={cn(styles.backdrop, local.backdropBlur && styles.blurred)}
          data-state={state()}
          onClick={handleBackdropClick}
          aria-hidden="true"
          data-scope="dialog"
          data-part="backdrop"
        />
        <div class={cn(styles.positioner, styles.positionerSheet)} data-scope="dialog" data-part="positioner">
          <div
            ref={contentEl}
            class={cn(
              bem('balik-dialog'),
              styles.content,
              styles.contentSheet,
              local.class,
            )}
            data-state={state()}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-label={title ? undefined : 'Dialog'}
            data-scope="dialog"
            data-part="content"
          >
            {title && (
              <div class={styles.header} data-scope="dialog" data-part="header">
                <h2 id={titleId} class={styles.title} data-part="title">{title}</h2>
              </div>
            )}
            {local.footerPlacement === 'top' && local.footer}
            <div class={styles.body} data-scope="dialog" data-part="body">{local.children}</div>
            {local.footerPlacement !== 'top' && local.footer}
          </div>
        </div>
      </Portal>
    </Show>
  )
}

export default DialogSheet
