import { splitProps, mergeProps } from 'solid-js'
import { ToggleGroup as ArkToggleGroup } from '@ark-ui/solid'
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

const DEFAULT_PROPS = {
  size: 'md',
}

/**
 * @param {import('@ark-ui/solid').ToggleGroupRootProps & {
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
 *   class?: string
 * }} props
 */
export function ToggleGroup(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'children', 'size', 'defaultValue'],
  )

  return (
    <ArkToggleGroup.Root
      {...rest}
      class={cn(
        bem('balik-toggle-group'),
        styles.root,
        sizes[local.size],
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
