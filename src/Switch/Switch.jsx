import { splitProps, mergeProps } from 'solid-js'
import { Switch as ArkSwitch } from '@ark-ui/solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Switch.module.css'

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
}

/**
 * @param {import('@ark-ui/solid').SwitchRootProps & {
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
 *   class?: string
 * }} props
 */
export function Switch(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'children', 'size', 'defaultChecked'],
  )

  return (
    <ArkSwitch.Root
      {...rest}
      class={cn(
        bem('balik-switch'),
        styles.root,
        sizes[local.size],
        local.class,
      )}
    >
      <ArkSwitch.Control class={styles.control}>
        <ArkSwitch.Thumb class={styles.thumb} />
      </ArkSwitch.Control>
      {local.children && (
        <ArkSwitch.Label class={styles.label}>
          {local.children}
        </ArkSwitch.Label>
      )}
      <ArkSwitch.HiddenInput />
    </ArkSwitch.Root>
  )
}

Switch.Original = ArkSwitch

export default Switch
