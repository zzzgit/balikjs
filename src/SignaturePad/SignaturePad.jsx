import { splitProps, mergeProps } from 'solid-js'
import { SignaturePad as ArkSignaturePad } from '@ark-ui/solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './SignaturePad.module.css'

const DEFAULT_PROPS = {
  label: 'Signature',
  height: 160,
  clearLabel: 'Clear',
}

/**
 * SignaturePad — a signature capture pad built on Ark UI's `SignaturePad`
 * primitive. Strokes are drawn as SVG paths (touch + mouse), stored as
 * path strings, and exposed through a hidden input for form submission.
 *
 * @param {{
 *   label?: string
 *   height?: number
 *   clearLabel?: string
 *   class?: string
 *   children?: import('solid-js').JSX.Element
 *   drawing?: import('@zag-js/signature-pad').DrawingOptions
 *   name?: string
 *   disabled?: boolean
 *   readOnly?: boolean
 *   required?: boolean
 *   onDraw?: (details: { paths: string[] }) => void
 *   onDrawEnd?: (details: { paths: string[]; getDataUrl: Function }) => void
 * }} props
 */
export function SignaturePad(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['label', 'height', 'clearLabel', 'class', 'children'],
  )

  return (
    <ArkSignaturePad.Root
      {...rest}
      style={{ '--_sp-height': `${local.height}px` }}
      class={cn(bem('balik-signature-pad'), styles.root, local.class)}
    >
      <ArkSignaturePad.Label class={styles.label}>{local.label}</ArkSignaturePad.Label>
      <ArkSignaturePad.Control class={styles.control}>
        <ArkSignaturePad.Segment />
        <ArkSignaturePad.Guide class={styles.guide} />
      </ArkSignaturePad.Control>
      {local.children ?? (
        <ArkSignaturePad.ClearTrigger class={styles.clear}>{local.clearLabel}</ArkSignaturePad.ClearTrigger>
      )}
      <ArkSignaturePad.HiddenInput />
    </ArkSignaturePad.Root>
  )
}

SignaturePad.Original = ArkSignaturePad

/** The underlying Ark UI `SignaturePad` primitive. */
export function SignaturePadLabel(props) {
  const [local, rest] = splitProps(props, ['class'])
  return <ArkSignaturePad.Label {...rest} class={cn(styles.label, local.class)} />
}

export function SignaturePadControl(props) {
  const [local, rest] = splitProps(props, ['class'])
  return <ArkSignaturePad.Control {...rest} class={cn(styles.control, local.class)} />
}

export function SignaturePadSegment(props) {
  const [local, rest] = splitProps(props, ['class'])
  return <ArkSignaturePad.Segment {...rest} class={local.class} />
}

export function SignaturePadGuide(props) {
  const [local, rest] = splitProps(props, ['class'])
  return <ArkSignaturePad.Guide {...rest} class={cn(styles.guide, local.class)} />
}

export function SignaturePadClearTrigger(props) {
  const [local, rest] = splitProps(props, ['class'])
  return <ArkSignaturePad.ClearTrigger {...rest} class={cn(styles.clear, local.class)} />
}

export function SignaturePadHiddenInput(props) {
  const [local, rest] = splitProps(props, ['class'])
  return <ArkSignaturePad.HiddenInput {...rest} class={local.class} />
}

SignaturePad.Label = SignaturePadLabel
SignaturePad.Control = SignaturePadControl
SignaturePad.Segment = SignaturePadSegment
SignaturePad.Guide = SignaturePadGuide
SignaturePad.ClearTrigger = SignaturePadClearTrigger
SignaturePad.HiddenInput = SignaturePadHiddenInput

export default SignaturePad
