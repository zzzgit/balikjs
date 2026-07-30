import { splitProps, mergeProps } from 'solid-js'
import { Portal } from 'solid-js/web'
import { Popover as ArkPopover } from '@ark-ui/solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Popover.module.css'

/**
 * @param {import('@ark-ui/solid').PopoverRootProps & {
 *   class?: string
 * }} props
 */
const DEFAULT_PROPS = {}

function PopoverRoot(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'children', 'defaultOpen'],
  )

  return (
    <ArkPopover.Root {...rest} lazyMount unmountOnExit>
      {local.children}
    </ArkPopover.Root>
  )
}

/**
 * @param {import('@ark-ui/solid').PopoverTriggerProps & {
 *   class?: string
 * }} props
 */
function PopoverTrigger(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'children'],
  )

  return (
    <ArkPopover.Trigger
      {...rest}
      as="div"
      class={cn(
        bem('balik-popover__trigger'),
        local.class,
      )}
    >
      {local.children}
    </ArkPopover.Trigger>
  )
}

/**
 * @param {import('@ark-ui/solid').PopoverContentProps & {
 *   class?: string
 * }} props
 */
function PopoverContent(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'children'],
  )

  return (
    <Portal mount={document.body}>
      <ArkPopover.Positioner class={styles.positioner}>
        <ArkPopover.Content
          {...rest}
          class={cn(
            bem('balik-popover__content'),
            styles.content,
            local.class,
          )}
        >
          <ArkPopover.Arrow class={styles.arrow}>
            <ArkPopover.ArrowTip class={styles.arrowTip} />
          </ArkPopover.Arrow>
          {local.children}
        </ArkPopover.Content>
      </ArkPopover.Positioner>
    </Portal>
  )
}

/**
 * @param {import('@ark-ui/solid').PopoverCloseTriggerProps & {
 *   class?: string
 * }} props
 */
function PopoverCloseTrigger(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'children'],
  )

  return (
    <ArkPopover.CloseTrigger
      {...rest}
      class={cn(
        styles.closeTrigger,
        local.class,
      )}
    >
      {local.children}
    </ArkPopover.CloseTrigger>
  )
}

/**
 * @param {import('@ark-ui/solid').PopoverTitleProps & {
 *   class?: string
 * }} props
 */
function PopoverTitle(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'children'],
  )

  return (
    <ArkPopover.Title
      {...rest}
      class={cn(
        styles.title,
        local.class,
      )}
    >
      {local.children}
    </ArkPopover.Title>
  )
}

/**
 * @param {import('@ark-ui/solid').PopoverDescriptionProps & {
 *   class?: string
 * }} props
 */
function PopoverDescription(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'children'],
  )

  return (
    <ArkPopover.Description
      {...rest}
      class={cn(
        styles.description,
        local.class,
      )}
    >
      {local.children}
    </ArkPopover.Description>
  )
}

PopoverRoot.Original = ArkPopover

export default PopoverRoot
export {
  PopoverRoot as Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverTitle,
  PopoverDescription,
  PopoverCloseTrigger,
}
