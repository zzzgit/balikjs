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

const intents = {
  default: styles.intentDefault,
  neutral: styles.intentNeutral,
}

const DEFAULT_PROPS = {
  variant: 'outline',
  intent: 'default',
  size: 'md',
  disabled: false,
}

/**
 * @param {import('solid-js').JSX.TextareaHTMLAttributes<HTMLTextAreaElement> & {
 *   variant?: 'solid' | 'outline'
 *   intent?: 'default' | 'neutral'
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
 * }} props
 */
export function Textarea(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['variant', 'intent', 'size', 'class'],
  )

  const intent = () => {
    // A solid neutral has no border to color, so it is indistinguishable
    // from the solid default — coerce it back (tsumiki convention).
    const i = local.intent
    return i === 'neutral' && local.variant === 'solid' ? 'default' : i
  }

  return (
    <ark.textarea
      {...rest}
      class={cn(
        bem('balik-textarea', local.variant, intent(), local.size),
        styles.base,
        variants[local.variant],
        intents[intent()] ?? intents.default,
        sizes[local.size],
        local.class,
      )}
    />
  )
}

Textarea.Original = ark

export default Textarea
