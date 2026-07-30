import { splitProps } from 'solid-js'
import { Tabs as ArkTabs } from '@ark-ui/solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Tabs.module.css'

/**
 * @param {import('@ark-ui/solid').TabsRootProps & { variant?: 'underline' | 'card' }} props
 */
function TabsRoot(props) {
  const [local, rest] = splitProps(props, ['variant', 'defaultValue', 'defaultIndex'])
  const variant = local.variant ?? 'card'
  return (
    <ArkTabs.Root
      class={cn(bem('balik-tabs'))}
      data-tabs-variant={variant}
      {...rest}
    />
  )
}

/**
 * @param {import('@ark-ui/solid').TabListProps & { class?: string }} props
 */
function TabsList(props) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <ArkTabs.List
      class={cn(bem('balik-tabs__list'), styles.list, local.class)}
      {...rest}
    />
  )
}

/**
 * @param {import('@ark-ui/solid').TabTriggerProps & { class?: string }} props
 */
function TabsTrigger(props) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <ArkTabs.Trigger
      class={cn(bem('balik-tabs__trigger'), styles.trigger, local.class)}
      {...rest}
    />
  )
}

/**
 * @param {import('@ark-ui/solid').TabContentProps & { class?: string }} props
 */
function TabsContent(props) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <ArkTabs.Content
      class={cn(bem('balik-tabs__content'), styles.content, local.class)}
      {...rest}
    />
  )
}

/**
 * @param {import('@ark-ui/solid').TabIndicatorProps & { class?: string }} props
 */
function TabsIndicator(props) {
  const [local, rest] = splitProps(props, ['class'])
  return (
    <ArkTabs.Indicator
      class={cn(bem('balik-tabs__indicator'), styles.indicator, local.class)}
      {...rest}
    />
  )
}

TabsRoot.Original = ArkTabs

export default TabsRoot
export {
  TabsRoot as Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  TabsIndicator,
}
