import { splitProps, mergeProps } from 'solid-js'
import { Checkbox as ArkCheckbox, useCheckboxContext } from '@ark-ui/solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Checkbox.module.css'

const sizes = {
  xs: styles.sizeXs,
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
  xl: styles.sizeXl,
  '2xl': styles.size2xl,
}

const DEFAULT_PROPS = {
  size: 'md',
  rounded: true,
}

function Indicator() {
  const api = useCheckboxContext()

  return (
    <ArkCheckbox.Indicator
      indeterminate={api().indeterminate}
      class={styles.indicator}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="3px"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <title>{api().indeterminate ? 'Indeterminate' : 'Check'}</title>
        {api().indeterminate ? (
          <path d="M5 12h14" />
        ) : (
          <path d="M20 6 9 17l-5-5" />
        )}
      </svg>
    </ArkCheckbox.Indicator>
  )
}

/**
 * @param {import('@ark-ui/solid').CheckboxRootProps & {
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
 *   rounded?: boolean
 *   class?: string
 * }} props
 */
export function Checkbox(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'children', 'size', 'rounded', 'defaultChecked'],
  )

  return (
    <ArkCheckbox.Root
      {...rest}
      class={cn(
        bem('balik-checkbox'),
        styles.root,
        sizes[local.size],
        local.rounded && styles.rounded,
        local.class,
      )}
    >
      <ArkCheckbox.Control class={styles.control}>
        <Indicator />
      </ArkCheckbox.Control>
      <ArkCheckbox.Label class={styles.label}>
        {local.children}
      </ArkCheckbox.Label>
      <ArkCheckbox.HiddenInput />
    </ArkCheckbox.Root>
  )
}

Checkbox.Original = ArkCheckbox

export default Checkbox
