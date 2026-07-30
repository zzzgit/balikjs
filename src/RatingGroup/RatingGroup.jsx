import { splitProps, mergeProps, Show } from 'solid-js'
import {
  RatingGroup as ArkRatingGroup,
  useRatingGroupContext,
  useRatingGroupItemContext,
} from '@ark-ui/solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './RatingGroup.module.css'

function StarFull() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
      <title>Full star</title>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" />
    </svg>
  )
}

function StarHalf() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24">
      <title>Half star</title>
      <defs>
        <linearGradient id="half-gradient" x1="0" x2="1" y1="0" y2="0">
          <stop offset="50%" stop-color="currentColor" />
          <stop offset="50%" stop-color="var(--color-neutral-6)" />
        </linearGradient>
      </defs>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" fill="url(#half-gradient)" />
    </svg>
  )
}

function StarEmpty() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
      <title>Empty star</title>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" />
    </svg>
  )
}

function RatingGroupItemChild() {
  const itemCtx = useRatingGroupItemContext()
  const state = itemCtx()

  return (
    <Show when={state.half} fallback={state.checked || state.highlighted ? <StarFull /> : <StarEmpty />}>
      <StarHalf />
    </Show>
  )
}

function RatingGroupRoot(props) {
  const [local, rest] = splitProps(props, ['class', 'children', 'defaultValue'])

  return (
    <ArkRatingGroup.Root
      {...rest}
      class={cn(bem('balik-rating-group'), styles.root, local.class)}
    >
      {local.children}
    </ArkRatingGroup.Root>
  )
}

function RatingGroupLabel(props) {
  const [local, rest] = splitProps(props, ['class'])

  return (
    <ArkRatingGroup.Label
      {...rest}
      class={cn(styles.label, local.class)}
    />
  )
}

function RatingGroupControl(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])

  return (
    <ArkRatingGroup.Control
      {...rest}
      class={cn(styles.control, local.class)}
    >
      {local.children}
    </ArkRatingGroup.Control>
  )
}

function RatingGroupItem(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])

  return (
    <ArkRatingGroup.Item
      {...rest}
      class={cn(styles.item, local.class)}
    >
      {local.children || <RatingGroupItemChild />}
    </ArkRatingGroup.Item>
  )
}

function RatingGroupHiddenInput(props) {
  const [local, rest] = splitProps(props, ['class'])

  return (
    <ArkRatingGroup.HiddenInput
      {...rest}
      class={local.class}
    />
  )
}

RatingGroupRoot.Original = ArkRatingGroup

export default RatingGroupRoot
export {
  RatingGroupRoot as RatingGroup,
  RatingGroupLabel,
  RatingGroupControl,
  RatingGroupItem,
  RatingGroupHiddenInput,
}
