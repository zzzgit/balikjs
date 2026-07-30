import { splitProps, mergeProps, createContext, useContext } from 'solid-js'
import { Progress as ArkProgress } from '@ark-ui/solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Progress.module.css'

const ProgressContext = createContext({ size: 'md', striped: false })

const DEFAULT_PROPS = {
  size: 'md',
  striped: false,
}

const sizes = {
  xs: styles.sizeXs,
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
  xl: styles.sizeXl,
}

function ProgressRoot(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'children', 'size', 'striped'],
  )

  return (
    <ProgressContext.Provider value={{ size: local.size, striped: local.striped }}>
      <ArkProgress.Root
        {...rest}
        class={cn(bem('balik-progress'), styles.root, sizes[local.size], local.class)}
      >
        {local.children}
      </ArkProgress.Root>
    </ProgressContext.Provider>
  )
}

function ProgressTrack(props) {
  const [local, rest] = splitProps(props, ['class'])
  return <ArkProgress.Track {...rest} class={cn(styles.track, local.class)} />
}

function ProgressRange(props) {
  const ctx = useContext(ProgressContext)
  const [local, rest] = splitProps(props, ['class'])
  return (
    <ArkProgress.Range
      {...rest}
      class={cn(styles.range, ctx.striped && styles.striped, local.class)}
    />
  )
}

function ProgressLabel(props) {
  const [local, rest] = splitProps(props, ['class'])
  return <ArkProgress.Label {...rest} class={cn(styles.label, local.class)} />
}

function ProgressValueText(props) {
  const [local, rest] = splitProps(props, ['class'])
  return <ArkProgress.ValueText {...rest} class={cn(styles.valueText, local.class)} />
}

ProgressRoot.Original = ArkProgress

export default ProgressRoot
export {
  ProgressRoot as Progress,
  ProgressTrack,
  ProgressRange,
  ProgressLabel,
  ProgressValueText,
}
