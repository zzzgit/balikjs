import { splitProps, mergeProps } from 'solid-js'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Empty.module.css'

const DEFAULT_PROPS = {
  title: 'No data',
}

/**
 * @param {{
 *   title?: string
 *   icon?: import('solid-js').JSX.Element
 *   class?: string
 * }} props
 */
export function Empty(props) {
  const [local] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['title', 'icon', 'class'],
  )

  return (
    <div
      class={cn(
        bem('balik-empty'),
        styles.base,
        local.class,
      )}
      data-part="root"
    >
      {local.icon}
      <p class={styles.title}>{local.title}</p>
    </div>
  )
}

export default Empty
