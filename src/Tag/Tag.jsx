import { splitProps, mergeProps, createMemo } from 'solid-js'
import { CloseButton } from '../CloseButton/CloseButton.jsx'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Tag.module.css'

const variants = {
  solid: styles.solid,
  surface: styles.surface,
  subtle: styles.subtle,
  outline: styles.outline,
}

const intents = {
  neutral: styles.intentNeutral,
  accent: styles.intentAccent,
  success: styles.intentSuccess,
  warning: styles.intentWarning,
  danger: styles.intentDanger,
}

// Back-compat: the old default intent maps to neutral; info to accent.
const intentMap = { default: 'neutral', info: 'accent' }

const sizes = {
  xs: styles.sizeXs,
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
  xl: styles.sizeXl,
  '2xl': styles.size2xl,
}

const DEFAULT_PROPS = {
  variant: 'subtle',
  intent: 'default',
  size: 'sm',
  closable: false,
}

/**
 * @param {import('solid-js').JSX.HTMLAttributes<HTMLSpanElement> & {
 *   variant?: 'solid' | 'surface' | 'subtle' | 'outline'
 *   intent?: 'neutral' | 'accent' | 'danger' | 'success' | 'warning' | 'default' | 'info'
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
 *   closable?: boolean
 *   onClose?: () => void
 *   class?: string
 *   children?: import('solid-js').JSX.Element
 * }} props
 */
export function Tag(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['variant', 'intent', 'size', 'closable', 'onClose', 'class', 'children'],
  )

  const read = (v) => (typeof v === 'function' ? v() : v)

  const className = createMemo(() => {
    const variant = read(local.variant)
    const intent = intentMap[read(local.intent)] || read(local.intent)
    return cn(
      bem('balik-tag', variant, intent, read(local.size)),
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
      {local.children}
      {local.closable && (
        <CloseButton
          size="xs"
          rounded
          class={styles.close}
          data-part="close"
          onClick={(e) => { e.stopPropagation(); local.onClose?.() }}
        />
      )}
    </span>
  )
}

export default Tag
