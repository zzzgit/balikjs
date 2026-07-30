import { splitProps, mergeProps } from 'solid-js'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './SafeArea.module.css'

const DEFAULT_PROPS = {
  position: 'top',
}

/**
 * @param {import('solid-js').JSX.HTMLAttributes<HTMLDivElement> & {
 *   class?: string
 *   position?: 'top' | 'bottom' | 'left' | 'right'
 * }} props
 */
export function SafeArea(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'children', 'position'],
  )

  return (
    <div
      {...rest}
      data-part="root"
      class={cn(
        bem('balik-safe-area'),
        styles.base,
        styles[local.position],
        local.class,
      )}
    >
      {local.children}
    </div>
  )
}

export default SafeArea
