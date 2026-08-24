import { splitProps, mergeProps, Show, createMemo } from 'solid-js'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Badge.module.css'

const sizes = {
  xs: styles.sizeXs,
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
  xl: styles.sizeXl,
  '2xl': styles.size2xl,
}

const variants = {
  solid: styles.solid,
  surface: styles.surface,
  subtle: styles.subtle,
  outline: styles.outline,
}

const intents = {
  neutral: styles.intentNeutral,
  accent: styles.intentAccent,
  danger: styles.intentDanger,
  success: styles.intentSuccess,
  warning: styles.intentWarning,
}

// Back-compat: the old default intent maps to neutral; info/intent to accent.
const intentMap = { default: 'neutral', info: 'accent', intent: 'accent' }

const DEFAULT_PROPS = {
  variant: 'subtle',
  intent: 'default',
  size: 'md',
  dot: false,
}

/**
 * @param {import('solid-js').JSX.HTMLAttributes<HTMLSpanElement> & {
 *   variant?: 'solid' | 'surface' | 'subtle' | 'outline'
 *   intent?: 'neutral' | 'accent' | 'danger' | 'success' | 'warning' | 'default' | 'info' | 'intent'
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
 *   dot?: boolean
 *   class?: string
 *   children?: import('solid-js').JSX.Element
 * }} props
 */
export function Badge(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['variant', 'intent', 'size', 'dot', 'class', 'children'],
  )

  const read = (v) => (typeof v === 'function' ? v() : v)

  const className = createMemo(() => {
    const variant = read(local.variant)
    const intent = intentMap[read(local.intent)] || read(local.intent)
    return cn(
      bem('balik-badge', variant, intent, read(local.size)),
      styles.base,
      variants[variant],
      intents[intent],
      sizes[read(local.size)],
      local.class,
    )
  })

  return (
    <span
      {...rest}
      data-part="root"
      class={className()}
    >
      <Show when={local.dot}>
        <span class={styles.dot} aria-hidden="true" data-part="dot" />
      </Show>
      {local.children}
    </span>
  )
}

export default Badge
