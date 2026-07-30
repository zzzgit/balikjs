import { mergeProps, splitProps } from 'solid-js'
import { Fieldset as ArkFieldset } from '@ark-ui/solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Fieldset.module.css'

const read = (v) => (typeof v === 'function' ? v() : v)

/**
 * @param {import('solid-js').JSX.HTMLAttributes<HTMLFieldSetElement> & {
 *   helper?: import('solid-js').Accessor<string> | string
 *   class?: string
 * }} props
 */
function Fieldset(props = {}) {
  const [local, rest] = splitProps(
    mergeProps({ helper: '' }, props),
    ['helper', 'class', 'children'],
  )

  return (
    <ArkFieldset.Root {...rest} class={cn(bem('balik-fieldset'), styles.root, local.class)}>
      {local.children}
      {read(local.helper) ? (
        <ArkFieldset.HelperText class={styles.helperText}>{read(local.helper)}</ArkFieldset.HelperText>
      ) : null}
    </ArkFieldset.Root>
  )
}

Fieldset.Original = ArkFieldset

export default Fieldset
export { Fieldset }
