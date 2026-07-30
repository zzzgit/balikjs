import { splitProps, mergeProps } from 'solid-js'
import { Popover, PopoverTrigger, PopoverContent } from '../Popover/Popover.jsx'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Fab.module.css'

const DEFAULT_PROPS = {}

/**
 * @param {import('solid-js').JSX.ButtonHTMLAttributes<HTMLButtonElement> & {
 *   icon: import('solid-js').JSX.Element
 *   class?: string
 * }} props
 */
export function Fab(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['icon', 'class'],
  )

  return (
    <button
      {...rest}
      type="button"
      data-part="root"
      class={cn(
        bem('balik-fab'),
        styles.base,
        local.class,
      )}
    >
      <span class={styles.icon} data-part="icon">{local.icon}</span>
    </button>
  )
}

/**
 * @param {import('solid-js').JSX.ButtonHTMLAttributes<HTMLButtonElement> & {
 *   icon: import('solid-js').JSX.Element
 *   label?: string
 *   class?: string
 * }} props
 */
function FabItem(props) {
  const [local, rest] = splitProps(props, ['icon', 'label', 'class'])

  return (
    <button
      {...rest}
      type="button"
      class={[
        styles.item,
        local.class,
      ]
        .filter(Boolean)
        .join(' ')}
      data-part="item"
    >
      <span class={styles.itemIcon} data-part="icon">{local.icon}</span>
      {local.label && <span class={styles.itemLabel} data-part="label">{local.label}</span>}
    </button>
  )
}

/**
 * @param {{
 *   icon: import('solid-js').JSX.Element
 *   'aria-label'?: string
 *   class?: string
 *   style?: string | import('solid-js').JSX.CSSProperties
 *   children?: import('solid-js').JSX.Element
 * }} props
 */
function FabGroup(props) {
  const [local] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['icon', 'aria-label', 'class', 'style', 'children'],
  )

  return (
    <Popover positioning={{ placement: 'top-end', gutter: 16 }}>
      <PopoverTrigger>
        <Fab icon={local.icon} aria-label={local['aria-label']} class={styles.trigger} />
      </PopoverTrigger>
      <PopoverContent class={styles.groupContent}>
        <div class={styles.items} data-part="items">{local.children}</div>
      </PopoverContent>
    </Popover>
  )
}

export default Fab
export { FabGroup, FabItem }
