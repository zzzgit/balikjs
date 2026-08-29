import { splitProps, mergeProps, createSignal, createEffect, on } from 'solid-js'
import { Input } from '../Input/Input.jsx'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './MoneyInput.module.css'

const DEFAULT_PROPS = {
  variant: 'outline',
  size: 'md',
  disabled: false,
  intent: 'default',
  precision: 2,
  min: 0,
}

/**
 * @param {import('solid-js').JSX.InputHTMLAttributes<HTMLInputElement> & {
 *   variant?: 'solid' | 'outline' | 'singleline'
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
 *   intent?: 'default' | 'neutral'
 *   value?: number | null
 *   onValueChange?: (value: number | null) => void
 *   currency?: string
 *   suffix?: string
 *   precision?: number
 *   min?: number
 *   max?: number
 *   locale?: string
 * }} props
 */
export function MoneyInput(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    [
      'variant', 'size', 'class', 'inputClassName', 'disabled', 'value', 'onValueChange',
      'currency', 'suffix', 'precision', 'min', 'max', 'locale', 'placeholder', 'intent',
    ],
  )

  const [focused, setFocused] = createSignal(false)
  const [displayValue, setDisplayValue] = createSignal('')
  let inputRef

  const formatNumber = (num) => {
    if (num === null || num === undefined || Number.isNaN(num)) return ''
    const locale = local.locale ?? (typeof navigator !== 'undefined' ? navigator.language : 'en-US')
    try {
      return new Intl.NumberFormat(locale, {
        minimumFractionDigits: local.precision,
        maximumFractionDigits: local.precision,
      }).format(num)
    } catch {
      return num.toFixed(local.precision)
    }
  }

  const parseNumber = (str) => {
    if (!str || str === '-') return null
    const cleaned = str.replace(/[^\d.-]/g, '')
    const num = Number.parseFloat(cleaned)
    if (Number.isNaN(num)) return null
    if (local.min !== undefined && num < local.min) return null
    if (local.max !== undefined && num > local.max) return null
    return num
  }

  createEffect(
    on(
      () => local.value,
      (val) => {
        if (!focused()) {
          setDisplayValue(formatNumber(val ?? null))
        } else {
          setDisplayValue(val != null ? String(val) : '')
        }
      },
      { defer: false },
    ),
  )

  const handleInput = (e) => {
    const raw = e.target.value
    setDisplayValue(raw)
  }

  const handleFocus = (e) => {
    setFocused(true)
    const num = parseNumber(displayValue())
    setDisplayValue(num != null ? String(num) : displayValue())
    rest.onFocus?.(e)
  }

  const handleBlur = (e) => {
    setFocused(false)
    const num = parseNumber(displayValue())
    if (num != null && local.precision >= 0) {
      const fixed = Number.parseFloat(num.toFixed(local.precision))
      local.onValueChange?.(fixed)
      setDisplayValue(formatNumber(fixed))
    } else if (displayValue() === '' || displayValue() === '-') {
      local.onValueChange?.(null)
      setDisplayValue('')
    } else {
      local.onValueChange?.(num)
      setDisplayValue(formatNumber(num ?? null))
    }
    rest.onBlur?.(e)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.target.blur()
    }
    rest.onKeyDown?.(e)
  }

  return (
    <Input
      {...rest}
      ref={inputRef}
      variant={local.variant}
      size={local.size}
      intent={local.intent}
      disabled={local.disabled}
      class={cn(bem('balik-money-input', local.variant, local.size), local.class)}
      inputClassName={cn(bem('balik-money-input__input'), local.inputClassName)}
      type="text"
      inputmode="decimal"
      placeholder={local.placeholder || (local.currency ? `0${'.'.repeat(local.precision > 0 ? 1 : 0)}${'0'.repeat(local.precision)}` : undefined)}
      value={displayValue()}
      onInput={handleInput}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      prefix={local.currency && (
        <span class={styles.currency}>{local.currency}</span>
      )}
      suffix={local.suffix && (
        <span class={styles.suffix}>{local.suffix}</span>
      )}
    />
  )
}

export default MoneyInput
