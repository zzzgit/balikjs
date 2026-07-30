import { splitProps, mergeProps } from 'solid-js'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Link.module.css'

const DEFAULT_PROPS = {}

/**
 * @param {import('solid-js').JSX.AnchorHTMLAttributes<HTMLAnchorElement> & {
 *   class?: string
 * }} props
 */
export function Link(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'children'],
  )

  return (
    <a
      {...rest}
      data-part="root"
      class={cn(
        bem('balik-link'),
        styles.base,
        local.class,
      )}
    >
      {local.children}
    </a>
  )
}

export default Link
