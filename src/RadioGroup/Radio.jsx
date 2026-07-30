import { splitProps, mergeProps } from 'solid-js'
import { RadioGroup as ArkRadioGroup } from '@ark-ui/solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Radio.module.css'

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
 * @param {import('@ark-ui/solid').RadioGroupItemProps & {
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
 *   class?: string
 * }} props
 */
export function Radio(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'children', 'size'],
  )

  return (
    <ArkRadioGroup.Item
      {...rest}
      class={cn(
        bem('balik-radio'),
        styles.item,
        sizes[local.size],
        local.class,
      )}
    >
      <ArkRadioGroup.ItemControl class={styles.control} />
      <ArkRadioGroup.ItemText class={styles.text}>
        {local.children}
      </ArkRadioGroup.ItemText>
      <ArkRadioGroup.ItemHiddenInput />
    </ArkRadioGroup.Item>
  )
}

Radio.Original = ArkRadioGroup

export default Radio
