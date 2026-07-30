import { splitProps, mergeProps } from 'solid-js'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Card.module.css'

const DEFAULT_PROPS = {}

/**
 * @param {import('solid-js').JSX.HTMLAttributes<HTMLDivElement> & {
 *   class?: string
 * }} props
 */
export function Card(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'children'],
  )

  return (
    <div
      {...rest}
      data-part="root"
      class={cn(
        bem('balik-card'),
        styles.base,
        local.class,
      )}
    >
      {local.children}
    </div>
  )
}

export default Card
