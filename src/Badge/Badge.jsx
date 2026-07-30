import { splitProps, mergeProps, Show } from 'solid-js'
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

const solidIntents = {
  default: styles.solidDefault,
  danger: styles.solidDanger,
  success: styles.solidSuccess,
  warning: styles.solidWarning,
  info: styles.solidInfo,
  intent: styles.solidIntent,
}

const outlineIntents = {
  default: styles.outlineDefault,
  danger: styles.outlineDanger,
  success: styles.outlineSuccess,
  warning: styles.outlineWarning,
  info: styles.outlineInfo,
  intent: styles.outlineIntent,
}

const intentClasses = {
  solid: solidIntents,
  outline: outlineIntents,
}

const DEFAULT_PROPS = {
  size: 'md',
  intent: 'default',
  solid: true,
  dot: false,
}

/**
 * @param {import('solid-js').JSX.HTMLAttributes<HTMLSpanElement> & {
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
 *   intent?: 'default' | 'danger' | 'success' | 'warning' | 'info' | 'intent'
 *   solid?: boolean
 *   dot?: boolean
 *   class?: string
 *   children?: import('solid-js').JSX.Element
 * }} props
 */
export function Badge(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['size', 'intent', 'solid', 'dot', 'class', 'children'],
  )

  const variant = local.solid ? 'solid' : 'outline'

  return (
    <span
      {...rest}
      data-part="root"
      class={cn(
        bem('balik-badge', variant, local.intent, local.size),
        styles.base,
        sizes[local.size],
        intentClasses[variant][local.intent],
        local.class,
      )}
    >
      <Show when={local.dot}>
        <span class={styles.dot} aria-hidden="true" data-part="dot" />
      </Show>
      {local.children}
    </span>
  )
}

export default Badge
