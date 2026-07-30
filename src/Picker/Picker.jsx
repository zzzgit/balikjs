import { splitProps, mergeProps, createSignal, createEffect } from 'solid-js'
import { BottomSheet } from '../BottomSheet/BottomSheet.jsx'
import { PickerView } from '../PickerView/PickerView.jsx'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Picker.module.css'

const DEFAULT_PROPS = {
  cancelLabel: 'Cancel',
  confirmLabel: 'Confirm',
}

/**
 * Picker — multi-column wheel picker in a bottom sheet.
 *
 * Wraps {@link PickerView} with the standard sheet chrome:
 * grabber, Cancel / title / Confirm header. Selection is buffered —
 * `onConfirm` fires with the picked values only when the user confirms;
 * closing any other way discards the draft.
 *
 * @param {{
 *   open: boolean
 *   onOpenChange?: (detail: { open: boolean }) => void
 *   columns: import('../PickerView/PickerView.jsx').PickerColumn[]
 *   value?: any[]
 *   onValueChange?: (values: any[], columnIndex: number) => void
 *   onConfirm?: (values: any[]) => void
 *   onCancel?: () => void
 *   title?: string
 *   cancelLabel?: string
 *   confirmLabel?: string
 *   class?: string
 *   children?: import('solid-js').JSX.Element
 * }} props
 */
export function Picker(props) {
  const [local] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    [
      'open', 'onOpenChange', 'columns', 'value', 'onValueChange',
      'onConfirm', 'onCancel', 'title', 'cancelLabel', 'confirmLabel',
      'class', 'children',
    ],
  )

  const [draft, setDraft] = createSignal([])

  // Re-seed the draft from `value` every time the sheet opens.
  createEffect(() => {
    if (local.open) {
      setDraft(local.value ? [...local.value] : local.columns.map((c) => c.items[0]?.value))
    }
  })

  const cancel = () => {
    local.onCancel?.()
    local.onOpenChange?.({ open: false })
  }

  const confirm = () => {
    local.onConfirm?.(draft())
    local.onOpenChange?.({ open: false })
  }

  return (
    <BottomSheet
      open={local.open}
      class={cn(bem('balik-picker'), styles.sheet, local.class)}
      onOpenChange={(d) => { if (!d.open) cancel() }}
    >
      <div class={styles.header} data-part="header">
        <button type="button" class={styles.headerButton} onClick={cancel} data-part="cancel">
          {local.cancelLabel}
        </button>
        <span class={styles.headerTitle} data-part="title">{local.title}</span>
        <button type="button" class={styles.headerButton} onClick={confirm} data-part="confirm">
          {local.confirmLabel}
        </button>
      </div>
      <div class={styles.body} data-part="picker-body">
        <PickerView
          columns={local.columns}
          value={draft()}
          onValueChange={(values, columnIndex) => {
            setDraft(values)
            local.onValueChange?.(values, columnIndex)
          }}
        />
        {local.children}
      </div>
    </BottomSheet>
  )
}

export default Picker
