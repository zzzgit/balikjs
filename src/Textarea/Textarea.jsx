import { splitProps, mergeProps } from 'solid-js'
import { ark } from '@ark-ui/solid/factory'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Textarea.module.css'

const variants = {
  solid: styles.solid,
  outline: styles.outline,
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
  size: 'md',
  disabled: false,
}

/**
 * @param {import('solid-js').JSX.TextareaHTMLAttributes<HTMLTextAreaElement> & {
 *   variant?: 'solid' | 'outline'
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
 * }} props
 */
export function Textarea(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['variant', 'size', 'class'],
  )

  return (
    <ark.textarea
      {...rest}
      class={cn(
        bem('balik-textarea', local.variant, local.size),
        styles.base,
        variants[local.variant],
        sizes[local.size],
        local.class,
      )}
    />
  )
}

Textarea.Original = ark

export default Textarea
