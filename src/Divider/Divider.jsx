import { splitProps, mergeProps } from 'solid-js'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Divider.module.css'

const orientations = {
  horizontal: styles.horizontal,
  vertical: styles.vertical,
}

const DEFAULT_PROPS = {
  orientation: 'horizontal',
}

/**
 * @param {import('solid-js').JSX.HTMLAttributes<HTMLHRElement> & {
 *   orientation?: 'horizontal' | 'vertical'
 *   class?: string
 * }} props
 */
export function Divider(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['orientation', 'class'],
  )

  return (
    <hr
      {...rest}
      data-part="root"
      class={cn(
        bem('balik-divider', local.orientation),
        orientations[local.orientation],
        local.class,
      )}
    />
  )
}

export default Divider
