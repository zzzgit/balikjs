import { splitProps, mergeProps } from 'solid-js'
import { X } from 'lucide-solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './CloseButton.module.css'

const sizes = {
  xs: styles.sizeXs,
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
  xl: styles.sizeXl,
  '2xl': styles.size2xl,
}

const DEFAULT_PROPS = {
  size: 'md',
  rounded: false,
}

/**
 * @param {import('solid-js').JSX.ButtonHTMLAttributes<HTMLButtonElement> & {
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
 *   rounded?: boolean
 *   class?: string
 * }} props
 */
export function CloseButton(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['size', 'rounded', 'class'],
  )

  return (
    <button
      data-part="root"
      {...rest}
      type="button"
      aria-label="Close"
      class={cn(
        bem('balik-close-button', local.size),
        styles.base,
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
