import { splitProps, mergeProps, For, createSignal, createMemo, createEffect } from 'solid-js'
import { Select as ArkSelect, useSelectContext } from '@ark-ui/solid'
import { ChevronDown } from 'lucide-solid'
import { BottomSheet } from '../BottomSheet/BottomSheet.jsx'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Select.module.css'

const triggerSizes = {
  xs: styles.triggerSizeXs,
  sm: styles.triggerSizeSm,
  md: styles.triggerSizeMd,
  lg: styles.triggerSizeLg,
  xl: styles.triggerSizeXl,
}

function SelectContent(props) {
  const api = useSelectContext()
  const isOpen = () => api().open
  const [keyword, setKeyword] = createSignal('')

  createEffect(() => {
    if (!api().open) setKeyword('')
  })

  const filteredItems = createMemo(() => {
    const k = keyword().toLowerCase()
    if (!k) return api().collection.items
    return api().collection.items.filter((item) =>
      item.label.toLowerCase().includes(k),
    )
  })

  return (
    <BottomSheet
      open={isOpen()}
      class={styles.sheet}
      onOpenChange={(d) => { if (!d.open) api().setOpen(false) }}
    >
      {props.filter && (
        <div class={styles.filterWrapper}>
          <input
            class={styles.filterInput}
            placeholder={props.filterPlaceholder || 'Search...'}
            value={keyword()}
            onInput={(e) => setKeyword(e.target.value)}
          />
        </div>
      )}
      <div class={`${styles.list} scroller`}>
        <For each={filteredItems()}>
          {(item) => (
            <ArkSelect.Item item={item} class={styles.item}>
              <ArkSelect.ItemText>{item.label}</ArkSelect.ItemText>
            </ArkSelect.Item>
          )}
        </For>
      </div>
    </BottomSheet>
  )
}

const DEFAULT_PROPS = {
  size: 'md',
  disabled: false,
  invalid: false,
  filter: false,
}

/**
 * iOS-style bottom-sheet select component.
 *
 * Wraps @ark-ui/solid's headless Select with Dialog (sheet mode) for the
 * mobile bottom-sheet UI. The trigger button and value management are
 * delegated to Ark UI.
 *
 * @param {import('solid-js').JSX.HTMLAttributes<HTMLDivElement> & {
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
 *   collection?: import('@ark-ui/solid').ListCollection<{ label: string, value: string, disabled?: boolean }>
 *   placeholder?: string
 *   disabled?: boolean
 *   invalid?: boolean
 *   filter?: boolean
 *   filterPlaceholder?: string
 * }} props
 */
export function Select(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['size', 'class', 'collection', 'placeholder', 'disabled', 'invalid', 'filter', 'filterPlaceholder', 'defaultValue'],
  )

  const read = (v) => (typeof v === 'function' ? v() : v)

  return (
    <div class={styles.root}>
    <ArkSelect.Root
      collection={local.collection}
      disabled={read(local.disabled)}
      {...rest}
    >
      <ArkSelect.Trigger
        class={cn(
          bem('balik-select', read(local.size)),
          styles.triggerBase,
          triggerSizes[read(local.size)],
          read(local.invalid) && styles.invalid,
          local.class,
        )}
      >
        <ArkSelect.ValueText
          placeholder={local.placeholder}
        />
        <span class={styles.indicator}>
          <ChevronDown size="1em" aria-hidden="true" />
        </span>
      </ArkSelect.Trigger>
      <SelectContent filter={local.filter} filterPlaceholder={local.filterPlaceholder} />
      <ArkSelect.HiddenSelect />
    </ArkSelect.Root>
    </div>
  )
}

Select.Original = ArkSelect

export default Select
