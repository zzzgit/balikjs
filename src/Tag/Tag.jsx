import { splitProps, mergeProps } from 'solid-js'
import { CloseButton } from '../CloseButton/CloseButton.jsx'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Tag.module.css'

const variants = {
  solid: styles.solid,
  outline: styles.outline,
}

const intents = {
  default: styles.intentDefault,
  success: styles.intentSuccess,
  warning: styles.intentWarning,
  danger: styles.intentDanger,
  info: styles.intentInfo,
}

const sizes = {
  xs: styles.sizeXs,
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
  xl: styles.sizeXl,
  '2xl': styles.size2xl,
}

const DEFAULT_PROPS = {
  variant: 'solid',
  intent: 'default',
  size: 'sm',
  closable: false,
}

/**
 * @param {import('solid-js').JSX.HTMLAttributes<HTMLSpanElement> & {
 *   variant?: 'solid' | 'outline'
 *   intent?: 'default' | 'success' | 'warning' | 'danger' | 'info'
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

  return (
    <span
      {...rest}
      data-part="root"
      class={cn(
        bem('balik-tag', local.variant, local.intent, local.size),
        styles.base,
        variants[local.variant],
        intents[local.intent],
        sizes[local.size],
        local.class,
      )}
    >
      {local.children}
      {local.closable && (
        <CloseButton size="xs" rounded class={styles.close} data-part="close" onClick={(e) => { e.stopPropagation(); local.onClose?.() }} />
      )}
    </span>
  )
}

export default Tag
