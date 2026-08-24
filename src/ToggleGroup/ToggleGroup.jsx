import { splitProps, mergeProps } from 'solid-js'
import { ToggleGroup as ArkToggleGroup, useFieldContext } from '@ark-ui/solid'
import { cn } from '../utils/cn.js'
import { bem } from '../utils/bem.js'
import styles from './ToggleGroup.module.css'

const sizes = {
  xs: styles.sizeXs,
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
  xl: styles.sizeXl,
}

const intents = {
  default: styles.intentAccent,
  neutral: styles.intentNeutral,
  accent: styles.intentAccent,
}

const DEFAULT_PROPS = {
  size: 'md',
  intent: 'default',
  invalid: false,
}

/**
 * @param {import('@ark-ui/solid').ToggleGroupRootProps & {
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
 *   intent?: 'default' | 'neutral' | 'accent'
 *   invalid?: boolean
 *   class?: string
 * }} props
 */
export function ToggleGroup(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'children', 'size', 'defaultValue', 'intent', 'invalid'],
  )

  const field = useFieldContext()
  const read = (v) => (typeof v === 'function' ? v() : v)
  const effectiveInvalid = () => read(local.invalid) || (field?.()?.invalid ?? false)

  return (
    <ArkToggleGroup.Root
      {...rest}
      aria-invalid={effectiveInvalid() || undefined}
      data-invalid={effectiveInvalid() ? '' : undefined}
      class={cn(
        bem('balik-toggle-group', read(local.intent)),
        styles.root,
        intents[read(local.intent)],
        sizes[read(local.size)],
        effectiveInvalid() && styles.invalid,
        local.class,
      )}
    >
      {local.children}
    </ArkToggleGroup.Root>
  )
}

/**
 * @param {import('@ark-ui/solid').ToggleGroupItemProps & {
 *   class?: string
 * }} props
 */
export function ToggleGroupItem(props) {
  const [local, rest] = splitProps(
    props,
    ['class', 'children'],
  )

  return (
    <ArkToggleGroup.Item
      {...rest}
      class={cn(
        bem('balik-toggle-group__item'),
        styles.item,
        local.class,
      )}
    >
      {local.children}
    </ArkToggleGroup.Item>
  )
}

ToggleGroup.Original = ArkToggleGroup

export default ToggleGroup
