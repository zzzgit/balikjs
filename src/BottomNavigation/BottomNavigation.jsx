import { splitProps, mergeProps, createMemo } from 'solid-js'
import { Dynamic } from 'solid-js/web'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './BottomNavigation.module.css'

/**
 * @param {{
 *   icon: import('solid-js').JSX.Element
 *   activeIcon?: import('solid-js').JSX.Element
 *   label: string
 *   active?: boolean
 *   href?: string
 *   onClick?: (e: MouseEvent) => void
 * }} props
 */
export function BottomNavigationItem(props) {
  const [local] = splitProps(props, ['icon', 'activeIcon', 'label', 'active', 'href', 'onClick'])

  const shown = createMemo(() => (local.active && local.activeIcon ? local.activeIcon : local.icon))

  const tag = local.href ? 'a' : 'button'

  return (
    <Dynamic
      component={tag}
      {...(local.href ? { href: local.href } : { type: 'button' })}
      class={styles.item}
      data-active={local.active ? '' : undefined}
      onClick={local.onClick}
      data-part="item"
    >
      <span class={styles.icon}>{shown()}</span>
      <span class={styles.label}>{local.label}</span>
    </Dynamic>
  )
}

const DEFAULT_PROPS = {}

/**
 * @param {import('solid-js').JSX.HTMLAttributes<HTMLElement> & {
 *   class?: string
 * }} props
 */
export function BottomNavigation(props) {
  const [local] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'children'],
  )

  return (
    <nav
      data-part="root"
      class={cn(
        bem('balik-bottom-navigation'),
        styles.root,
        local.class,
      )}
    >
      {local.children}
    </nav>
  )
}

export default BottomNavigation
