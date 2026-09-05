import { splitProps, mergeProps, createSignal, createEffect, on } from 'solid-js'
import { Input } from '../Input/Input.jsx'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './PhoneInput.module.css'

const PHONE_PRESETS = {
  '+63': { digits: 10, format: '###-###-####', placeholder: '9XX-XXX-XXXX' },
  '+86': { digits: 11, format: '###-####-####', placeholder: '1XX-XXXX-XXXX' },
}

const presetFor = (countryCode) => PHONE_PRESETS[countryCode] || PHONE_PRESETS['+63']

const parseFormat = (format) => {
  const groups = []
  const seps = []
  let n = 0
  for (const ch of format) {
    if (ch === '#') {
      n += 1
      continue
    }
    groups.push(n)
    seps.push(ch)
    n = 0
  }
  groups.push(n)
  return { groups, seps }
}

const applyFormat = (digits, format) => {
  const { groups, seps } = parseFormat(format)
  const total = groups.reduce((a, b) => a + b, 0)
  const d = (digits || '').replace(/\D/g, '').slice(0, total)
  if (!d) return ''
  const parts = []
  let pos = 0
  for (const g of groups) {
    parts.push(d.slice(pos, pos + g))
    pos += g
  }
  const out = [parts[0]]
  for (let i = 1; i < parts.length; i++) {
    if (!parts[i]) break
    out.push(seps[i - 1], parts[i])
  }
  return out.join('')
}

const DEFAULT_PROPS = {
  countryCode: '+63',
  variant: 'outline',
  intent: 'default',
  size: 'md',
  disabled: false,
  invalid: false,
}

/**
 * Phone input with a country-code prefix and preset digit masks.
 *
 * The value contract is the raw digits (no separators); the field renders
 * them formatted per the country preset. Ported from the tsumiki preset
 * table (+63 / +86) with an escape hatch for other codes via the
 * placeholder-only +63 fallback.
 *
 * @param {import('solid-js').JSX.InputHTMLAttributes<HTMLInputElement> & {
 *   variant?: 'solid' | 'outline' | 'singleline'
 *   intent?: 'default' | 'neutral'
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
 *   value?: string | null
 *   onValueChange?: (value: string) => void
 *   countryCode?: string
 *   placeholder?: string
 *   disabled?: boolean
 *   invalid?: boolean
 *   class?: string
 *   inputClassName?: string
 * }} props
 */
export function PhoneInput(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['variant', 'size', 'intent', 'class', 'inputClassName', 'disabled', 'invalid', 'value', 'onValueChange', 'countryCode', 'placeholder'],
  )

  const read = (v) => (typeof v === 'function' ? v() : v)
  const preset = () => presetFor(read(local.countryCode))
  const placeholder = () => read(local.placeholder) ?? preset().placeholder

  const [focused, setFocused] = createSignal(false)
  const [displayValue, setDisplayValue] = createSignal('')

  createEffect(
    on(
      () => read(local.value),
      (val) => {
        if (focused()) return
        setDisplayValue(applyFormat(String(val ?? ''), preset().format))
      },
      { defer: false },
    ),
  )

  const handleInput = (e) => {
    setDisplayValue(e.target.value)
    const digits = e.target.value.replace(/\D/g, '').slice(0, preset().digits)
    local.onValueChange?.(digits)
  }

  const handleFocus = (e) => {
    setFocused(true)
    rest.onFocus?.(e)
  }

  const handleBlur = (e) => {
    setFocused(false)
    const digits = e.target.value.replace(/\D/g, '').slice(0, preset().digits)
    setDisplayValue(applyFormat(digits, preset().format))
    rest.onBlur?.(e)
  }

  const countryCode = read(local.countryCode)

  return (
    <Input
      {...rest}
      variant={local.variant}
      size={local.size}
      intent={local.intent}
      disabled={local.disabled}
      invalid={local.invalid}
      class={cn(bem('balik-phone-input', local.variant, local.size), local.class)}
      inputClassName={cn(bem('balik-phone-input__input'), local.inputClassName)}
      type="tel"
      inputmode="numeric"
      maxlength={preset().format.length}
      placeholder={placeholder()}
      value={displayValue()}
      onInput={handleInput}
      onFocus={handleFocus}
      onBlur={handleBlur}
      prefix={countryCode ? (
        <span class={styles.countryCode}>{countryCode}</span>
      ) : undefined}
    />
  )
}

export default PhoneInput
