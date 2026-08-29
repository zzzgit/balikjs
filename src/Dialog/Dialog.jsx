import { splitProps, mergeProps, createEffect, on, Show } from 'solid-js'
import { Portal } from 'solid-js/web'
import { Dialog as ArkDialog } from '@ark-ui/solid'
import { CloseButton } from '../CloseButton/CloseButton.jsx'
import { cn } from '../utils/cn.js'
import { bem } from '../utils/bem.js'
import { Button } from '../Button/Button.jsx'
import styles from './Dialog.module.css'

const DEFAULT_PROPS = {
  mode: 'sheet',
  modal: true,
  lazyMount: true,
  unmountOnExit: true,
  closeable: true,
  backdropBlur: true,
  showCancel: true,
  showConfirm: true,
  cancelLabel: 'Cancel',
  confirmLabel: 'Confirm',
  loading: false,
  danger: false,
  backdropDismissible: false,
}

// Sheet-mode dialogs are expected to have a title — header-less content
// belongs in `BottomSheet`. Warn once, globally, so a missing title is
// noticed without spamming the console on every render.
let warnedSheetNoTitle = false

/**
 * Dialog — a unified dialog component built directly on Ark UI's `Dialog` primitive.
 *
 * Two visual modes via the `mode` prop:
 * - `mode="sheet"` (default) — slides up from the bottom, full-width, top-rounded corners
 * - `mode="modal"` — centered overlay with scale animation
 *
 * Both modes share the same Ark UI foundation (focus trap, Escape-to-close,
 * scroll lock) and the same Cancel / Confirm button footer.
 *
 * @param {{
 *   mode?: 'sheet' | 'modal'
 *   open?: boolean
 *   onOpen?: () => void
 *   onClose?: () => void
 *   onOpenChange?: (detail: { open: boolean }) => void
 *   title?: string
 *   closeable?: boolean
 *   lazyMount?: boolean
 *   unmountOnExit?: boolean
 *   showCancel?: boolean
 *   showConfirm?: boolean
 *   cancelLabel?: string
 *   confirmLabel?: string
 *   onCancel?: () => void  // explicit cancel only: Cancel button, ×, Escape, backdrop
 *   onConfirm?: () => void // closes via `open=false` fire `onClose` (not `onCancel`)
 *   loading?: boolean
 *   danger?: boolean
 *   backdropDismissible?: boolean
 *   backdropBlur?: boolean
 *   footerClass?: string
 *   footerPlacement?: 'top' | 'bottom'
 *   class?: string
 *   children?: import('solid-js').JSX.Element
 * }} props
 */
export function Dialog(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    [
      'mode', 'onOpen', 'onClose', 'onOpenChange',
      'title', 'closeable', 'lazyMount', 'unmountOnExit',
      'showCancel', 'showConfirm', 'cancelLabel', 'confirmLabel',
      'onCancel', 'onConfirm', 'loading', 'danger',
      'backdropDismissible', 'backdropBlur', 'modal',
      'defaultOpen',
      'footerClass', 'footerPlacement', 'class', 'children',
    ],
  )

  const isModal = local.mode === 'modal'
  const isControlled = () => local.open !== undefined

  // `onCancel` must fire only for an explicit cancel (Cancel button, × trigger,
  // Escape, or backdrop dismissal). Ark invokes `onOpenChange` only for
  // interaction-initiated changes — so a close reported here is always an
  // explicit cancel. Programmatic closes (consumers typically set `open=false`
  // after `onConfirm`) go through Ark's CONTROLLED.CLOSE, which does NOT invoke
  // `onOpenChange`; those are reported as plain closes by the effect below.
  const handleOpenChange = (detail) => {
    if (detail.open) {
      if (!isControlled()) local.onOpen?.()
    } else {
      local.onCancel?.()
      if (!isControlled()) local.onClose?.()
    }
    local.onOpenChange?.(detail)
  }

  // In controlled mode the dialog state lives in the consumer's signal, so the
  // actual open→close transition must be observed here to fire `onClose` for
  // every close (including confirm-triggered ones) exactly once.
  createEffect(on(
    () => local.open,
    (open, prevOpen) => {
      if (prevOpen === undefined || open === prevOpen) return
      if (open) local.onOpen?.()
      else local.onClose?.()
    },
  ))

  const handleCancel = () => {
    local.onCancel?.()
    local.onOpenChange?.({ open: false })
  }

  const handleConfirm = () => {
    local.onConfirm?.()
  }

  const singleButton = local.showCancel !== local.showConfirm

  const hasHeader = () =>
    Boolean(local.title) || (isModal && local.closeable && !local.loading)

  if (!isModal && !local.title && !warnedSheetNoTitle) {
    warnedSheetNoTitle = true
    console.warn('[Dialog] sheet mode requires a title; use BottomSheet for header-less content.')
  }

  const footerEl = (
    <div data-scope="dialog" data-part="footer" class={cn(styles.footer, !isModal && local.footerPlacement !== 'top' && styles.footerSheet, singleButton && styles.footerSingle, local.footerClass)}>
      <Show when={local.showCancel}>
        <Button size="sm" intent="neutral" data-part="negative-trigger" disabled={local.loading} onClick={handleCancel}>
          {local.cancelLabel}
        </Button>
      </Show>
      <Show when={local.showConfirm}>
        <Button size="sm" variant="solid" data-part="positive-trigger" intent={local.danger ? 'danger' : 'default'} loading={local.loading} onClick={handleConfirm}>
          {local.confirmLabel}
        </Button>
      </Show>
    </div>
  )

  return (
    <ArkDialog.Root
      {...rest}
      onOpenChange={handleOpenChange}
      modal={local.modal}
      lazyMount={local.lazyMount}
      unmountOnExit={local.unmountOnExit}
      closeOnInteractOutside={local.backdropDismissible && !local.loading}
    >
      <Portal mount={document.body}>
        <ArkDialog.Backdrop class={cn(styles.backdrop, local.backdropBlur && styles.blurred)} />
        <ArkDialog.Positioner class={cn(styles.positioner, !isModal && styles.positionerSheet)}>
          <ArkDialog.Content
            class={cn(
              bem('balik-dialog'),
              styles.content,
              isModal ? styles.contentModal : styles.contentSheet,
              local.class,
            )}
          >
            {hasHeader() && (
              <div data-scope="dialog" data-part="header" class={styles.header}>
                {local.title && (
                  <ArkDialog.Title class={styles.title}>
                    {local.title}
                  </ArkDialog.Title>
                )}
                {isModal && local.closeable && !local.loading && (
                  <ArkDialog.CloseTrigger asChild={CloseButton} class={styles.close} />
                )}
              </div>
            )}
            {local.footerPlacement === 'top' && (local.showCancel || local.showConfirm) && footerEl}
            <div data-scope="dialog" data-part="body" class={styles.body}>{local.children}</div>
            {local.footerPlacement !== 'top' && (local.showCancel || local.showConfirm) && footerEl}
          </ArkDialog.Content>
        </ArkDialog.Positioner>
      </Portal>
    </ArkDialog.Root>
  )
}

/** The underlying Ark UI `Dialog` primitive. */
Dialog.Original = ArkDialog

export default Dialog
