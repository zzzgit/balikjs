import { splitProps, mergeProps } from 'solid-js'
import { Loader2 } from 'lucide-solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Spinner.module.css'

const sizes = {
  xs: styles.sizeXs,
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
  xl: styles.sizeXl,
}

const DEFAULT_PROPS = {
  size: 'md',
}

/**
 * @param {{
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
 *   label?: string
 *   class?: string
 * }} props
 */
export function Spinner(props) {
  const [local] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['size', 'label', 'class'],
  )

  return (
    <Loader2
      role="status"
      data-part="root"
      aria-label={local.label || 'Loading'}
      class={cn(
        bem('balik-spinner', local.size),
        styles.base,
        sizes[local.size],
        local.class,
      )}
    />
  )
}

export default Spinner
