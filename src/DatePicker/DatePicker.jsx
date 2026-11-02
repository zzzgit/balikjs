import {
  splitProps,
  mergeProps,
  createSignal,
  createMemo,
  createEffect,
  onCleanup,
} from 'solid-js'
import { Calendar } from 'lucide-solid'
import { BottomSheet } from '../BottomSheet/BottomSheet.jsx'
import { PickerView } from '../PickerView/PickerView.jsx'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './DatePicker.module.css'

const MONTH_NAMES_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

function toDateString(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function parseValue(v) {
  if (v == null) return null
  if (v instanceof Date) return v
  const [y, m, d] = String(v).split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1)
}

function daysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v))
}

const sizes = {
  xs: styles.sizeXs,
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
  xl: styles.sizeXl,
}

const DEFAULT_PROPS = {
  title: 'Select Date',
  placeholder: 'Select Date',
  value: null,
  disabled: false,
  invalid: false,
  closeOnBackdrop: false,
  size: 'md',
}

/**
 * iOS-style date picker with three wheel columns and a built-in trigger button.
 *
 * The wheel UI is delegated to {@link PickerView}; the sheet chrome
 * (backdrop, grabber, animation) to {@link BottomSheet}.
 *
 * @param {{
 *   value?: Date | string | null
 *   onValueChange?: (value: string | null) => void
 *   onConfirm?: (value: string) => void
 *   onCancel?: () => void
 *   min?: Date
 *   max?: Date
 *   title?: string
 *   placeholder?: string
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
 *   disabled?: boolean
 *   invalid?: boolean
 *   closeOnBackdrop?: boolean
 *   class?: string
 * }} props
 */
export function DatePicker(props) {
  const [local] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    [
      'value', 'onValueChange', 'onConfirm', 'onCancel',
      'min', 'max', 'title', 'placeholder', 'size', 'disabled', 'invalid', 'closeOnBackdrop', 'class',
    ],
  )

  const now = new Date()
  const minDate = local.min || new Date(now.getFullYear() - 100, 0, 1)
  const maxDate = local.max || new Date(now.getFullYear() + 10, 11, 31)

  const minYear = minDate.getFullYear()
  const maxYear = maxDate.getFullYear()

  const [open, setOpen] = createSignal(false)
  const [selectedYear, setSelectedYear] = createSignal(now.getFullYear())
  const [selectedMonth, setSelectedMonth] = createSignal(now.getMonth())
  const [selectedDay, setSelectedDay] = createSignal(now.getDate())

  let pickerApi = null

  const maxDay = createMemo(() => daysInMonth(selectedYear(), selectedMonth()))

  const valueDate = createMemo(() => parseValue(local.value))

  // Keep the day in range when the month shrinks (e.g. Jan 31 → Feb).
  createEffect(() => {
    const m = maxDay()
    if (selectedDay() > m) setSelectedDay(m)
  })

  createEffect(() => {
    if (!open()) return
    const onKey = (e) => { if (e.key === 'Escape') cancel() }
    document.addEventListener('keydown', onKey)
    onCleanup(() => document.removeEventListener('keydown', onKey))
  })

  const columns = createMemo(() => {
    const y = selectedYear()
    return [
      {
        flex: 1.1,
        items: Array.from({ length: maxYear - minYear + 1 }, (_, i) => ({
          label: String(minYear + i),
          value: minYear + i,
        })),
      },
      {
        circular: true,
        items: MONTH_NAMES_SHORT.map((label, m) => ({
          label,
          value: m,
          disabled:
            (y === minYear && m < minDate.getMonth()) ||
            (y === maxYear && m > maxDate.getMonth()),
        })),
      },
      {
        flex: 0.9,
        circular: true,
        items: Array.from({ length: maxDay() }, (_, i) => ({
          label: String(i + 1).padStart(2, '0'),
          value: i + 1,
        })),
      },
    ]
  })

  const pickerValue = () => [selectedYear(), selectedMonth(), selectedDay()]

  const handlePickerChange = ([y, m, d]) => {
    setSelectedYear(y)
    setSelectedMonth(m)
    setSelectedDay(clamp(d, 1, daysInMonth(y, m)))
  }

  const weekday = createMemo(() => {
    const d = new Date(selectedYear(), selectedMonth(), selectedDay())
    return d.toLocaleDateString('en-US', { weekday: 'long' })
  })

  const displayLabel = () => {
    const v = valueDate()
    if (!v) return local.placeholder
    return `${MONTH_NAMES_SHORT[v.getMonth()]} ${v.getDate()}, ${v.getFullYear()}`
  }

  function openSheet() {
    if (local.disabled) return
    const d = valueDate() || now
    setSelectedYear(d.getFullYear())
    setSelectedMonth(d.getMonth())
    setSelectedDay(Math.min(d.getDate(), daysInMonth(d.getFullYear(), d.getMonth())))
    setOpen(true)
  }

  function confirm() {
    // Read the resting row from the wheels themselves: a Confirm pressed
    // mid-glide (or mid-drag) has not fired onValueChange yet, so the
    // selected* signals still hold the previous value.
    const [year, month, day] = pickerApi
      ? pickerApi.settle()
      : [selectedYear(), selectedMonth(), selectedDay()]
    const date = new Date(year, month, Math.min(day, daysInMonth(year, month)))
    const output = toDateString(date)
    local.onValueChange?.(output)
    local.onConfirm?.(output)
    setOpen(false)
  }

  function cancel() {
    local.onCancel?.()
    setOpen(false)
  }

  return (
    <>
      <button
        type="button"
        class={cn(
          bem('balik-date-picker-trigger', local.size),
          styles.trigger,
          sizes[local.size],
          local.disabled && styles.triggerDisabled,
          local.invalid && styles.invalid,
          local.class,
        )}
        disabled={local.disabled}
        onClick={openSheet}
        data-part="trigger"
      >
        <span class={cn(styles.triggerText, !valueDate() && styles.triggerPlaceholder)}>
          {displayLabel()}
        </span>
        <Calendar class={styles.triggerIcon} size={18} stroke-width={1.5} />
      </button>

      <BottomSheet
        open={open()}
        class={styles.sheet}
        dismissible={local.closeOnBackdrop}
        draggable={false}
        onOpenChange={(d) => { if (!d.open) cancel() }}
      >
        <div class={styles.header}>
          <button type="button" class={styles.headerButton} onClick={cancel}>Cancel</button>
          <span class={styles.headerTitle}>{local.title}</span>
          <button type="button" class={styles.headerButton} onClick={confirm}>Confirm</button>
        </div>
        <div class={styles.pickerBody} data-part="picker-body">
          <PickerView
            class={styles.columns}
            columns={columns()}
            value={pickerValue()}
            onValueChange={handlePickerChange}
            apiRef={(api) => { pickerApi = api }}
          />
          <p class={styles.weekday} data-part="weekday">{weekday()}</p>
        </div>
      </BottomSheet>
    </>
  )
}

export default DatePicker
