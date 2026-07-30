import { splitProps, mergeProps, createSignal, createRoot, Show } from 'solid-js'
import { render } from 'solid-js/web'
import { Dialog } from '../Dialog/Dialog.jsx'
import styles from './Confirm.module.css'

const DEFAULT_PROPS = {
  mode: 'sheet',
  title: 'Confirm',
  confirmLabel: 'Confirm',
  cancelLabel: 'Cancel',
  danger: false,
  loading: false,
}

/**
 * Confirm — a simplified confirmation dialog built on {@link Dialog}.
 *
 * Wraps Dialog and exposes a minimal API for the single use case:
 * "ask the user to confirm or cancel." Sheet mode is the default
 * and mainstream mode.
 *
 * Two buttons: `[Cancel] [Confirm]`, right-aligned.
 * One button (no `onCancel`): single centered `[Confirm]`.
 *
 * @param {{
 *   mode?: 'sheet' | 'modal'
 *   open: boolean
 *   onOpenChange?: (detail: { open: boolean }) => void
 *   title?: string
 *   confirmLabel?: string
 *   cancelLabel?: string
 *   danger?: boolean
 *   loading?: boolean
 *   onConfirm?: () => void
 *   onCancel?: () => void
 *   class?: string
 *   children?: import('solid-js').JSX.Element
 * }} props
 */
export function Confirm(props) {
  const [local] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    [
      'mode', 'open', 'onOpenChange', 'title',
      'confirmLabel', 'cancelLabel', 'danger', 'loading',
      'onConfirm', 'onCancel', 'class', 'children',
    ],
  )

  const hasCancel = !!local.onCancel

  return (
    <Dialog
      mode={local.mode}
      open={local.open}
      onOpenChange={local.onOpenChange}
      closeable={false}
      title={local.title}
      showCancel={hasCancel}
      showConfirm={true}
      cancelLabel={local.cancelLabel}
      confirmLabel={local.confirmLabel}
      danger={local.danger}
      loading={local.loading}
      onConfirm={local.onConfirm}
      onCancel={local.onCancel}
      footerClass={!hasCancel ? styles.footerCenter : undefined}
      class={local.class}
    >
      {local.children}
    </Dialog>
  )
}

// ── Imperative API ──────────────────────────────────────────────

let _resolve = null
let _reject = null
let _setState = null

// The container and Solid root are created lazily on the first
// `confirm()` call, so importing this module has no DOM side effects
// (keeps the module tree-shakeable when only `<Confirm>` is unused).
function ensureRoot() {
  if (_setState) return

  const container = document.createElement('div')
  document.body.appendChild(container)

  createRoot(() => {
    const [state, setState] = createSignal(null)
    _setState = setState

    const cleanup = (commit) => {
      const prev = state()
      if (commit.prev) return
      const resolve = _resolve
      const reject = _reject
      // Detach before settling so a subsequent confirm() (or the deferred
      // onOpenChange from the close animation) can't touch this promise.
      _resolve = null
      _reject = null
      if (commit.type === 'confirm') {
        resolve?.()
      } else {
        const err = new Error('Cancel')
        err.code = 'CANCEL'
        reject?.(err)
      }
      setState({ ...prev, open: false })
    }

    render(() => (
      <Show when={state()}>
        {(s) => (
          <Dialog
            mode={s().mode || 'sheet'}
            open={s().open}
            closeable={false}
            title={s().title || 'Confirm'}
            showCancel={!s().noCancel}
            showConfirm={true}
            confirmLabel={s().confirmLabel || 'Confirm'}
            cancelLabel={s().cancelLabel || 'Cancel'}
            danger={s().danger}
            footerClass={s().noCancel ? styles.footerCenter : undefined}
            onConfirm={() => cleanup({ type: 'confirm', prev: s() })}
            onCancel={() => cleanup({ type: 'cancel', prev: s() })}
            onOpenChange={(d) => {
              if (!d.open) {
                // Backdrop dismissal settles here; confirm/cancel have
                // already detached the handlers in cleanup().
                if (_reject) {
                  const err = new Error('Cancel')
                  err.code = 'CANCEL'
                  const reject = _reject
                  _resolve = null
                  _reject = null
                  reject(err)
                }
                setState(null)
              }
            }}
          >
            {s().children}
          </Dialog>
        )}
      </Show>
    ), container)
  })
}

/**
 * Open a confirmation dialog programmatically. Returns a promise that
 * **resolves** on confirm and **rejects** on cancel.
 *
 * ```js
 * try {
 *   await Confirm.confirm({ danger: true })
 *   // user confirmed
 * } catch (err) {
 *   if (err.code === 'CANCEL') {
 *     // user cancelled
 *   }
 * }
 * ```
 *
 * @param {{
 *   mode?: 'sheet' | 'modal'
 *   title?: string
 *   confirmLabel?: string
 *   cancelLabel?: string
 *   danger?: boolean
 *   noCancel?: boolean
 *   children?: import('solid-js').JSX.Element
 * }} options
 * @returns {Promise<void>}
 */
Confirm.confirm = (options = {}) => {
  ensureRoot()
  return new Promise((resolve, reject) => {
    // Supersede any in-flight confirm: settle its promise as a cancel so
    // its awaiter never hangs, then show the new dialog (last-caller-wins).
    if (_reject) {
      const err = new Error('Superseded by a newer confirm()')
      err.code = 'CANCEL'
      _reject(err)
    }
    _resolve = resolve
    _reject = reject
    _setState({ ...options, open: true })
  })
}

const confirm = Confirm.confirm

export default Confirm
export { confirm }
