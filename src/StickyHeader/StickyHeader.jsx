import { splitProps, mergeProps } from 'solid-js'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './StickyHeader.module.css'

const DEFAULT_PROPS = {
  offsetTop: 0,
}

/**
 * @param {import('solid-js').JSX.HTMLAttributes<HTMLDivElement> & {
 *   class?: string
 *   offsetTop?: number
 *   shadow?: boolean
 * }} props
 */
export function StickyHeader(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'children', 'offsetTop', 'shadow'],
  )

  return (
    <div
      {...rest}
      class={cn(
        bem('balik-sticky-header'),
        styles.base,
        local.shadow && styles.shadow,
        local.class,
      )}
      style={{
        top: `${local.offsetTop}px`,
        ...(typeof rest.style === 'object' ? rest.style : undefined),
      }}
      data-part="root"
    >
      {local.children}
    </div>
  )
}

export default StickyHeader
