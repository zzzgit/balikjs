import { splitProps, mergeProps } from 'solid-js'
import { RadioGroup as ArkRadioGroup } from '@ark-ui/solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './RadioGroup.module.css'

const DEFAULT_PROPS = {}

/**
 * @param {import('@ark-ui/solid').RadioGroupRootProps & {
 *   label?: string
 *   class?: string
 * }} props
 */
export function RadioGroup(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['label', 'class', 'children', 'defaultValue'],
  )

  return (
    <ArkRadioGroup.Root
      {...rest}
      class={cn(
        bem('balik-radio-group'),
        styles.root,
        local.class,
      )}
    >
      {local.label && (
        <ArkRadioGroup.Label class={styles.label}>
          {local.label}
        </ArkRadioGroup.Label>
      )}
      {local.children}
    </ArkRadioGroup.Root>
  )
}

RadioGroup.Original = ArkRadioGroup

export default RadioGroup
