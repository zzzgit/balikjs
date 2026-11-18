import { splitProps, mergeProps, createEffect, createMemo, createSignal, on, onCleanup } from 'solid-js'
import { Portal } from 'solid-js/web'
import { trapFocus } from '@zag-js/focus-trap'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import { useScrollLock } from '../utils/useScrollLock.js'
import styles from './BottomSheet.module.css'

const DEFAULT_PROPS = {
  dismissible: true,
  backdropBlur: true,
  draggable: true,
}

// Drag-to-dismiss tuning.
const CLOSE_DISTANCE_RATIO = 0.3 // close when dragged past 30% of sheet height
const CLOSE_VELOCITY = 0.5 // px/ms — close on a fast downward flick
const RUBBER_BAND_FACTOR = 3 // resistance when dragging upward

let titleSeq = 0

/**
 * BottomSheet — a free-form presentation layer.
 *
 * Exactly three parts: backdrop + optional header (grabber and/or title) +
 * content. When `title` is provided it lives in the header, so the same drag
 * gesture that moves the grabber also moves the title. Other headers and
 * footers remain regular consumer content. The content area is a
 * `display: flex; flex-direction: column` container with `padding: 0 24px`
 * only — no vertical padding, no margin, no scrolling. Spacing and scrolling
 * are entirely consumer-owned (a scrollable section is a
 * `flex: 1; min-height: 0; overflow-y: auto` child).
 *
 * @param {{
 *   open: boolean
 *   onOpen?: () => void
 *   onClose?: () => void
 *   onOpenChange?: (detail: { open: boolean }) => void
 *   title?: string
 *   dismissible?: boolean
 *   draggable?: boolean
 *   backdropBlur?: boolean
 *   class?: string
 *   contentClass?: string
 *   children?: import('solid-js').JSX.Element
 * }} props
 */
export function BottomSheet(props) {
  const [local] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['open', 'onOpen', 'onClose', 'onOpenChange', 'title', 'dismissible', 'draggable', 'backdropBlur', 'class', 'contentClass', 'children'],
  )

  let sheetEl
  const [dragging, setDragging] = createSignal(false)
  const hasHeader = () => local.draggable || Boolean(local.title)
  const titleId = createMemo(() => (local.title ? `balik-bottom-sheet-title-${++titleSeq}` : undefined))

  let startY = 0
  let currentDy = 0
  let lastY = 0
  let lastT = 0
  let velocity = 0
  let rafId = 0
  let pendingTranslate = null

  // Coalesce pointermove writes into one transform per frame; fast fingers
  // emit several moves per frame and redundant style writes cause jank.
  const flushTransform = () => {
    rafId = 0
    if (pendingTranslate === null || !sheetEl) return
    sheetEl.style.transform = `translate3d(0, ${pendingTranslate}px, 0)`
  }

  const scheduleTransform = (px) => {
    pendingTranslate = px
    if (!rafId) rafId = requestAnimationFrame(flushTransform)
  }

  const cancelTransform = () => {
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0 }
    pendingTranslate = null
  }

  const onGrabberPointerDown = (e) => {
    if (!local.draggable) return
    e.currentTarget.setPointerCapture(e.pointerId)
    startY = lastY = e.clientY
    lastT = e.timeStamp
    velocity = 0
    currentDy = 0
    setDragging(true)
  }

  const onGrabberPointerMove = (e) => {
    if (!dragging()) return
    const dy = e.clientY - startY
    const dt = e.timeStamp - lastT
    if (dt > 0) velocity = (e.clientY - lastY) / dt
    lastY = e.clientY
    lastT = e.timeStamp
    currentDy = dy
    // Follow the finger downward; rubber-band resistance upward.
    scheduleTransform(dy >= 0 ? dy : dy / RUBBER_BAND_FACTOR)
  }

  const settle = (shouldClose) => {
    setDragging(false)
    cancelTransform()
    // Clear the inline transform — the CSS transition (re-enabled once the
    // `dragging` class is gone) animates from the dragged position to
    // either the open (0) or closed (100%) resting state.
    sheetEl.style.transform = ''
    if (shouldClose) handleOpenChange({ open: false })
  }

  const onGrabberPointerUp = () => {
    if (!dragging()) return
    const sheetHeight = sheetEl.offsetHeight || 1
    const passedDistance = currentDy > sheetHeight * CLOSE_DISTANCE_RATIO
    const flicked = currentDy > 0 && velocity > CLOSE_VELOCITY
    settle(local.dismissible && (passedDistance || flicked))
  }

  const onGrabberPointerCancel = () => {
    if (!dragging()) return
    settle(false)
  }

  const handleOpenChange = (detail) => {
    local.onOpenChange?.(detail)
  }

  // Lock body scroll when open.
  useScrollLock(() => local.open)

  onCleanup(cancelTransform)

  // Focus-trap the sheet while it is open. `@zag-js/focus-trap` keeps a module
  // level trap stack shared with Ark UI's dialog focus trap: activating this
  // trap pauses the parent dialog's trap (so a portaled sheet's filter input
  // can hold focus on iOS), and deactivating it resumes the dialog's trap.
  createEffect(on(() => local.open, (open) => {
    if (!open) return
    const destroy = trapFocus(sheetEl, {
      initialFocus: false,
      escapeDeactivates: false,
      clickOutsideDeactivates: false,
      allowOutsideClick: true,
      returnFocusOnDeactivate: true,
    })
    onCleanup(destroy)
  }))

  createEffect(on(() => local.open, (open) => {
    if (open) {
      local.onOpen?.()
    } else {
      local.onClose?.()
    }
  }, { defer: true }))

  return (
    <Portal mount={document.body}>
      <div
        class={cn(styles.backdrop, local.backdropBlur && styles.blurred)}
        data-open={local.open ? '' : undefined}
        onClick={() => { if (local.dismissible) handleOpenChange({ open: false }) }}
        data-part="backdrop"
      />
      <div
        ref={sheetEl}
        class={cn(
          bem('balik-bottom-sheet'),
          styles.sheet,
          dragging() && styles.dragging,
          local.class,
        )}
        data-open={local.open ? '' : undefined}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId()}
        aria-label={local.title ? undefined : 'BottomSheet'}
      >
        {hasHeader() && (
          <div
            class={cn(styles.header, local.draggable && styles.draggable)}
            data-part="header"
            onPointerDown={onGrabberPointerDown}
            onPointerMove={onGrabberPointerMove}
            onPointerUp={onGrabberPointerUp}
            onPointerCancel={onGrabberPointerCancel}
          >
            {local.draggable && (
              <div class={styles.grabberRow}>
                <div class={styles.grabber} data-part="grabber" />
              </div>
            )}
            {local.title && (
              <h2 id={titleId()} class={styles.title} data-part="title">{local.title}</h2>
            )}
          </div>
        )}
        <div class={cn(styles.content, local.contentClass)} data-part="content">
          {local.children}
        </div>
      </div>
    </Portal>
  )
}

export default BottomSheet
