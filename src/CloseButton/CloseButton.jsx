import { splitProps, mergeProps } from 'solid-js'
import { X } from 'lucide-solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './CloseButton.module.css'

const variants = {
  plain: styles.plain,
  solid: styles.solid,
  surface: styles.surface,
  subtle: styles.subtle,
  outline: styles.outline,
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
  '2xl': styles.size2xl,
}

const DEFAULT_PROPS = {
  variant: 'plain',
  intent: 'neutral',
  size: 'md',
  rounded: false,
}

/**
 * @param {import('solid-js').JSX.ButtonHTMLAttributes<HTMLButtonElement> & {
 *   variant?: 'plain' | 'solid' | 'surface' | 'subtle' | 'outline'
 *   intent?: 'default' | 'neutral' | 'danger'
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
 *   rounded?: boolean
 *   class?: string
 * }} props
 */
export function CloseButton(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['variant', 'intent', 'size', 'rounded', 'class'],
  )

  return (
    <button
      data-part="root"
      {...rest}
      type="button"
      aria-label="Close"
      class={cn(
        bem('balik-close-button', local.variant, local.intent, local.size),
        styles.base,
        variants[local.variant],
        intents[local.intent],
        sizes[local.size],
        local.rounded && styles.rounded,
        local.class,
      )}
    >
      <X aria-hidden="true" />
    </button>
  )
}

export default CloseButton
