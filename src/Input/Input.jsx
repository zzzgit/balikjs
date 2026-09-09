import { splitProps, mergeProps, createSignal, createMemo } from 'solid-js'
import { ark } from '@ark-ui/solid/factory'
import { useFieldContext } from '@ark-ui/solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Input.module.css'

const variants = {
  solid: styles.solid,
  outline: styles.outline,
  singleline: styles.singleline,
}

const sizes = {
  xs: styles.sizeXs,
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
  xl: styles.sizeXl,
}

const intents = {
  default: styles.intentDefault,
  neutral: styles.intentNeutral,
}

const DEFAULT_PROPS = {
  variant: 'outline',
  intent: 'default',
  size: 'md',
  disabled: false,
  invalid: false,
}

/**
 * @param {import('solid-js').JSX.InputHTMLAttributes<HTMLInputElement> & {
 *   variant?: 'solid' | 'outline' | 'singleline'
 *   intent?: 'default' | 'neutral'
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
 *   prefix?: import('solid-js').JSX.Element
 *   suffix?: import('solid-js').JSX.Element
 *   invalid?: boolean
 *   class?: string
 *   inputClassName?: string
 * }} props
 */
export function Input(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['variant', 'intent', 'size', 'class', 'inputClassName', 'type', 'prefix', 'suffix', 'disabled', 'invalid', 'ref'],
  )

  const [showPassword, setShowPassword] = createSignal(false)
  const isPassword = local.type === 'password'
  let inputEl = null

  // Field context (when rendered inside <Field>) provides disabled/invalid.
  const field = useFieldContext()
  const read = (v) => (typeof v === 'function' ? v() : v)
  const effectiveDisabled = () => read(local.disabled) || (field?.()?.disabled ?? false)
  const effectiveInvalid = () => read(local.invalid) || (field?.()?.invalid ?? false)

  // Edge elements (prefix / suffix / password toggle) sit at the boundary,
  // so the matching side padding is reduced via the hasPrefix / hasSuffix
  // modifier classes (see Input.module.css).
  const hasPrefix = local.prefix != null
  const hasSuffix = local.suffix != null || isPassword

  const wrapperClass = createMemo(() => {
    const variant = read(local.variant)
    let intent = read(local.intent)
    // A solid neutral has no border to color, so it is indistinguishable
    // from the solid default — coerce it back (tsumiki convention).
    if (intent === 'neutral' && variant === 'solid') intent = 'default'
    return cn(
      bem('balik-input', variant, intent, local.size),
      styles.base,
      variants[variant],
      intents[intent] ?? intents.default,
      sizes[local.size],
      effectiveDisabled() && styles.disabled,
      effectiveInvalid() && styles.invalid,
      hasPrefix && styles.hasPrefix,
      hasSuffix && styles.hasSuffix,
      local.class,
    )
  })

  const handleAffixPointerUp = (e) => {
    if (effectiveDisabled()) return
    const target = e.target
    if (target && target.closest && target.closest('button, a, input, select, textarea, label, [contenteditable]')) return
    inputEl?.focus()
  }

  return (
    <div class={wrapperClass()} data-part="root">
      {local.prefix != null && (
        <span
          class={cn(bem('balik-input__affix'), styles.affix)}
          data-part="affix"
          onPointerUp={handleAffixPointerUp}
        >
          {local.prefix}
        </span>
      )}
      <ark.input
        ref={(el) => {
          inputEl = el
          if (typeof local.ref === 'function') local.ref(el)
        }}
        {...rest}
        disabled={effectiveDisabled()}
        aria-invalid={effectiveInvalid() || undefined}
        data-invalid={effectiveInvalid() ? '' : undefined}
        type={isPassword ? (showPassword() ? 'text' : 'password') : local.type}
        class={cn(
          bem('balik-input__input'),
          styles.input,
          local.inputClassName,
        )}
      />
      {isPassword && local.suffix == null ? (
        <button
          type="button"
          data-part="password-toggle"
          class={cn(bem('balik-input__password-toggle'), styles.passwordToggle)}
          onClick={() => setShowPassword((v) => !v)}
          tabIndex={-1}
          aria-label={showPassword() ? 'Hide password' : 'Show password'}
        >
          {showPassword() ? (
            <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
              <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
              <line x1="1" y1="1" x2="23" y2="23" />
            </svg>
          ) : (
            <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          )}
        </button>
      ) : local.suffix != null ? (
        <span
          class={cn(bem('balik-input__affix'), styles.affix)}
          data-part="affix"
          onPointerUp={handleAffixPointerUp}
        >
          {local.suffix}
        </span>
      ) : null}
    </div>
  )
}

Input.Original = ark

export default Input
