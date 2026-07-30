import { splitProps, mergeProps } from 'solid-js'
import { Portal } from 'solid-js/web'
import { Tooltip as ArkTooltip } from '@ark-ui/solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Tooltip.module.css'

const DEFAULT_PROPS = {
  openDelay: 300,
  closeDelay: 100,
}

/**
 * @param {import('@ark-ui/solid').TooltipRootProps & {
 *   content: string
 *   class?: string
 * }} props
 */
export function Tooltip(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['content', 'class', 'children', 'defaultOpen'],
  )

  return (
    <ArkTooltip.Root {...rest} openDelay={local.openDelay} closeDelay={local.closeDelay} class={cn(bem('balik-tooltip'))}>
      <ArkTooltip.Trigger as="div" class={styles.trigger}>
        {local.children}
      </ArkTooltip.Trigger>
      <Portal mount={document.body}>
        <ArkTooltip.Positioner class={styles.positioner}>
          <ArkTooltip.Content class={styles.content}>
            <ArkTooltip.Arrow class={styles.arrow}>
              <ArkTooltip.ArrowTip class={styles.arrowTip} />
            </ArkTooltip.Arrow>
            {local.content}
          </ArkTooltip.Content>
        </ArkTooltip.Positioner>
      </Portal>
    </ArkTooltip.Root>
  )
}

Tooltip.Original = ArkTooltip

export default Tooltip
