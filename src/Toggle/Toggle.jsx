import { splitProps } from 'solid-js'
import { Toggle as ArkToggle } from '@ark-ui/solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Toggle.module.css'

function ToggleRoot(props) {
  const [local, rest] = splitProps(props, ['class', 'children', 'defaultPressed'])
  return (
    <ArkToggle.Root
      {...rest}
      class={cn(bem('balik-toggle'), styles.root, local.class)}
    >
      {local.children}
    </ArkToggle.Root>
  )
}

function ToggleIndicator(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])
  return <ArkToggle.Indicator {...rest} class={cn(styles.indicator, local.class)}>{local.children}</ArkToggle.Indicator>
}

ToggleRoot.Original = ArkToggle

export default ToggleRoot
export { ToggleRoot as Toggle, ToggleIndicator }
