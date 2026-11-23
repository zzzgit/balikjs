import { splitProps, mergeProps, createMemo } from 'solid-js'
import { ark } from '@ark-ui/solid/factory'
import { Loader2 } from 'lucide-solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Button.module.css'

const roles = {
  outline: styles.outline,
  solid: styles.solid,
  plain: styles.plain,
}

const intents = {
  default: styles.intentDefault,
  neutral: styles.intentNeutral,
  danger: styles.intentDanger,
}

const sizes = {
  xs: styles.sizeXs,
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
  xl: styles.sizeXl,
}

const DEFAULT_PROPS = {
  variant: 'outline',
  intent: 'default',
  size: 'md',
  disabled: false,
  loading: false,
}

/**
 * @param {import('solid-js').JSX.ButtonHTMLAttributes<HTMLButtonElement> & {
 *   variant?: 'outline' | 'solid' | 'plain'
 *   intent?: 'default' | 'neutral' | 'danger'
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
 *   loading?: boolean
 * }} props
 */
export function Button(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['variant', 'intent', 'size', 'class', 'loading', 'disabled', 'children'],
  )

  const read = (v) => (typeof v === 'function' ? v() : v)

  const classNames = createMemo(() => {
    const requested = read(local.variant)
    const variant = requested === 'solid' || requested === 'plain' ? requested : 'outline'
    let intent = read(local.intent)
    // A solid neutral is indistinguishable from a solid accent at a glance —
    // solid fill leaves no room for the neutral distinction, so coerce it.
    if (intent === 'neutral' && variant === 'solid') intent = 'default'
    return cn(
      bem('balik-button', variant, intent, read(local.size)),
      styles.base,
      roles[variant],
      intents[intent],
      sizes[read(local.size)],
      read(local.loading) && styles.loadingButton,
      local.class,
    )
  })

  return (
    <ark.button
      {...rest}
      // KNOWN ISSUE: While loading, the button is only aria-disabled, not
      // actually disabled. pointer-events: none blocks mouse/touch input, but
      // keyboard activation (Tab to focus, then Enter/Space) still triggers a
      // click. Do not rely on this state to block programmatic or keyboard
      // interactions until the button is real-disabled or inert.
      disabled={local.disabled}
      aria-disabled={local.loading || local.disabled}
      class={classNames()}
    >
      {local.children}
      {local.loading && (
        <span class={styles.loadingOverlay}>
          <Loader2 class={styles.spinner} aria-hidden="true" />
        </span>
      )}
    </ark.button>
  )
}

Button.Original = ark

export default Button
