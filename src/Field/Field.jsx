import { mergeProps, splitProps } from 'solid-js'
import { Field as ArkField } from '@ark-ui/solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Field.module.css'

const read = (v) => (typeof v === 'function' ? v() : v)

/**
 * @param {import('solid-js').JSX.HTMLAttributes<HTMLDivElement> & {
 *   label?: import('solid-js').Accessor<string> | string
 *   error?: import('solid-js').Accessor<string> | string
 *   helper?: import('solid-js').Accessor<string> | string
 *   required?: boolean
 *   invalid?: boolean
 *   disabled?: boolean
 *   readOnly?: boolean
 *   compact?: boolean
 *   class?: string
 * }} props
 */
function Field(props = {}) {
  const [local, rest] = splitProps(
    mergeProps({ label: '', error: '', helper: '', required: false, compact: false }, props),
    ['label', 'error', 'helper', 'required', 'compact', 'invalid', 'disabled', 'readOnly', 'class', 'children'],
  )

  const error = () => read(local.error)
  const helper = () => read(local.helper)
  const hasError = () => !!error()
  const hasHelper = () => !!helper()
  const isCompact = () => read(local.compact)
  const required = () => read(local.required)
  const invalid = () => {
    if (hasError()) return true
    return local.invalid === undefined ? undefined : read(local.invalid)
  }
  const disabled = () => (local.disabled === undefined ? undefined : read(local.disabled))
  const readOnly = () => (local.readOnly === undefined ? undefined : read(local.readOnly))

  return (
    <ArkField.Root
      {...rest}
      invalid={invalid()}
      disabled={disabled()}
      readOnly={readOnly()}
      required={required()}
      class={cn(
        bem('balik-field', isCompact() && 'compact'),
        isCompact() ? styles.compact : styles.root,
        local.class,
      )}
    >
      {read(local.label) ? (
        <ArkField.Label class={cn(styles.label, isCompact() && styles.compactLabel)}>
          {read(local.label)}
          {required() && <ArkField.RequiredIndicator class={styles.required}>*</ArkField.RequiredIndicator>}
        </ArkField.Label>
      ) : null}
      {isCompact() ? <div class={styles.inputWrap}>{local.children}</div> : local.children}
      {hasError() ? (
        <ArkField.ErrorText class={styles.errorText}>{error()}</ArkField.ErrorText>
      ) : hasHelper() ? (
        <ArkField.HelperText class={styles.helperText}>{helper()}</ArkField.HelperText>
      ) : null}
    </ArkField.Root>
  )
}

Field.Original = ArkField

export default Field
export { Field }
