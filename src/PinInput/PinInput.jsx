import { splitProps, mergeProps, createContext, useContext } from 'solid-js'
import { PinInput as ArkPinInput } from '@ark-ui/solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './PinInput.module.css'

const PinInputContext = createContext({ size: 'md' })

const DEFAULT_PROPS = {
  size: 'md',
}

const sizes = {
  xs: styles.sizeXs,
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
  xl: styles.sizeXl,
}

function PinInputRoot(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'children', 'size', 'defaultValue'],
  )

  return (
    <PinInputContext.Provider value={{ size: local.size }}>
      <ArkPinInput.Root
        {...rest}
        class={cn(bem('balik-pin-input'), styles.root, local.class)}
      >
        {local.children}
      </ArkPinInput.Root>
    </PinInputContext.Provider>
  )
}

function PinInputLabel(props) {
  const [local, rest] = splitProps(props, ['class'])

  return (
    <ArkPinInput.Label
      {...rest}
      class={cn(styles.label, local.class)}
    />
  )
}

function PinInputControl(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])

  return (
    <ArkPinInput.Control
      {...rest}
      class={cn(styles.control, local.class)}
    >
      {local.children}
    </ArkPinInput.Control>
  )
}

function PinInputInput(props) {
  const ctx = useContext(PinInputContext)
  const [local, rest] = splitProps(mergeProps({}, props), ['class'])

  return (
    <ArkPinInput.Input
      {...rest}
      class={cn(styles.input, sizes[ctx.size], local.class)}
    />
  )
}

function PinInputHiddenInput(props) {
  const [local, rest] = splitProps(props, ['class'])

  return (
    <ArkPinInput.HiddenInput
      {...rest}
      class={local.class}
    />
  )
}

PinInputRoot.Original = ArkPinInput

export default PinInputRoot
export {
  PinInputRoot as PinInput,
  PinInputLabel,
  PinInputControl,
  PinInputInput,
  PinInputHiddenInput,
}
