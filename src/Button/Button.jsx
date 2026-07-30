import { splitProps, mergeProps } from 'solid-js'
import { ark } from '@ark-ui/solid/factory'
import { Loader2 } from 'lucide-solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Button.module.css'

const roles = {
  outline: styles.outline,
  solid: styles.solid,
}

const intents = {
  default: styles.intentDefault,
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
  solid: false,
  danger: false,
  size: 'md',
  disabled: false,
  loading: false,
}

/**
 * @param {import('solid-js').JSX.ButtonHTMLAttributes<HTMLButtonElement> & {
 *   solid?: boolean
 *   danger?: boolean
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
 *   loading?: boolean
 * }} props
 */
export function Button(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['solid', 'danger', 'size', 'class', 'loading', 'disabled', 'children'],
  )

  const roleKey = local.solid ? 'solid' : 'outline'
  const intentKey = local.danger ? 'danger' : 'default'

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
      class={cn(
        bem('balik-button', roleKey, intentKey, local.size),
        styles.base,
        roles[roleKey],
        intents[intentKey],
        sizes[local.size],
        local.loading && styles.loadingButton,
        local.class,
      )}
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
