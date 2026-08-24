import { splitProps, mergeProps, For, createSignal, createMemo } from 'solid-js'
import { Portal } from 'solid-js/web'
import { Select as ArkSelect } from '@ark-ui/solid'
import { ChevronDown } from 'lucide-solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './SelectPc.module.css'

const triggerVariants = {
  outline: styles.triggerVariantOutline,
}

const triggerSizes = {
  xs: styles.triggerSizeXs,
  sm: styles.triggerSizeSm,
  md: styles.triggerSizeMd,
  lg: styles.triggerSizeLg,
  xl: styles.triggerSizeXl,
}

const triggerIntents = {
  default: styles.triggerIntentAccent,
  neutral: styles.triggerIntentNeutral,
  accent: styles.triggerIntentAccent,
}

const DEFAULT_PROPS = {
  variant: 'outline',
  size: 'md',
  disabled: false,
  invalid: false,
  intent: 'default',
  filter: false,
}

/**
 * @param {import('solid-js').JSX.HTMLAttributes<HTMLDivElement> & {
 *   variant?: 'outline'
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
 *   intent?: 'default' | 'neutral' | 'accent'
 *   collection?: import('@ark-ui/solid').ListCollection<{ label: string, value: string, disabled?: boolean }>
 *   placeholder?: string
 *   disabled?: boolean
 *   invalid?: boolean
 *   filter?: boolean
 *   filterPlaceholder?: string
 * }} props
 */export function SelectPc(props) {
  const merged = mergeProps(DEFAULT_PROPS, props)
  const userOnOpenChange = merged.onOpenChange
  const [local, rest] = splitProps(
    merged,
    ['variant', 'size', 'class', 'collection', 'placeholder', 'disabled', 'invalid', 'intent', 'filter', 'filterPlaceholder', 'defaultValue'],
  )

  const [keyword, setKeyword] = createSignal('')
  const read = (v) => (typeof v === 'function' ? v() : v)
  const items = () => local.collection?.items ?? []
  const filteredItems = createMemo(() => {
    const k = keyword().toLowerCase()
    if (!k) return items()
    return items().filter((item) =>
      item.label.toLowerCase().includes(k),
    )
  })
  const triggerBorderRadius = `var(--b-radius-l2-${local.size})`

  return (
    <ArkSelect.Root
      class={styles.root}
      {...rest}
      collection={local.collection}
      disabled={read(local.disabled)}
      closeOnSelect
      lazyMount
      unmountOnExit
      positioning={{ sameWidth: true }}
      onOpenChange={(details) => {
        if (!details.open) setKeyword('')
        if (typeof userOnOpenChange === 'function') userOnOpenChange(details)
      }}
    >
      <ArkSelect.Control>
        <ArkSelect.Trigger
          class={cn(
            bem('balik-select', read(local.variant), read(local.intent), read(local.size)),
            styles.triggerBase,
            triggerVariants[read(local.variant)],
            triggerSizes[read(local.size)],
            triggerIntents[read(local.intent)],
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
      </ArkSelect.Control>
      <Portal>
        <ArkSelect.Positioner>
        <ArkSelect.Content
          class={styles.content}
          style={{ '--_border-radius': triggerBorderRadius }}
        >
          {local.filter && (
            <div class={styles.filterWrapper}>
              <input
                class={styles.filterInput}
                placeholder={local.filterPlaceholder || 'Search...'}
                value={keyword()}
                onInput={(e) => setKeyword(e.target.value)}
              />
            </div>
          )}
          <ArkSelect.ItemGroup>
            <For each={filteredItems()}>
              {(item) => (
                <ArkSelect.Item item={item} class={styles.item}>
                  <ArkSelect.ItemText>{item.label}</ArkSelect.ItemText>
                </ArkSelect.Item>
              )}
            </For>
          </ArkSelect.ItemGroup>
        </ArkSelect.Content>
      </ArkSelect.Positioner>
      </Portal>
      <ArkSelect.HiddenSelect />
    </ArkSelect.Root>
  )
}

SelectPc.Original = ArkSelect

export default SelectPc
