import { splitProps, mergeProps, createMemo, For } from 'solid-js'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Skeleton.module.css'

const DEFAULT_PROPS = {
  count: 1,
  circle: false,
}

/**
 * @param {import('solid-js').JSX.HTMLAttributes<HTMLDivElement> & {
 *   width?: string
 *   height?: string
 *   circle?: boolean
 *   count?: number
 *   class?: string
 * }} props
 */
export function Skeleton(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['width', 'height', 'circle', 'count', 'class'],
  )

  const items = createMemo(() =>
    Array.from({ length: local.count }, (_, i) => i),
  )

  const lineClass = () =>
    cn(
      bem('balik-skeleton'),
      styles.base,
      local.circle && styles.circle,
      local.class,
    )

  return (
    <div {...rest} class={local.count > 1 ? styles.wrapper : undefined} data-part="root">
      <For each={items()}>
        {() => (
          <span
            role="presentation"
            data-part="item"
            aria-hidden="true"
            class={lineClass()}
            style={{
              width: local.width || undefined,
              height: local.height || undefined,
            }}
          />
        )}
      </For>
    </div>
  )
}

export default Skeleton
