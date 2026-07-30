import { createSignal, For } from 'solid-js'
import { ToggleGroup as ArkToggleGroup } from '@ark-ui/solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './FilterGroup.module.css'

const sizes = {
  xs: styles.sizeXs,
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
  xl: styles.sizeXl,
}

/**
 * @param {{
 *   items?: Array<{ label: string, value: string, disabled?: boolean }>
 *   value?: string[]
 *   defaultValue?: string[]
 *   onValueChange?: (value: string[]) => void
 *   allLabel?: string
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
 *   buttonClass?: string
 *   groupClass?: string
 *   class?: string
 *   sticky?: boolean | number
 * }} props
 */
const FilterGroup = (props) => {
  const allLabel = props.allLabel ?? 'All'
  const items = props.items ?? []
  const size = props.size ?? 'md'
  const sticky = () => props.sticky ?? false

  const [internalValue, setInternalValue] = createSignal(props.defaultValue ?? [])

  const isControlled = () => props.value !== undefined
  const value = () => (isControlled() ? props.value ?? [] : internalValue())

  const allActive = () => value().length === 0

  const emit = (val) => {
    if (!isControlled()) setInternalValue(val)
    props.onValueChange?.(val)
  }

  const handleAllClick = () => {
    if (allActive()) return
    emit([])
  }

  const handleOtherChange = (d) => {
    emit(d.value)
  }

  return (
    <div class={cn(bem('balik-filter-group'), props.class)}>
      <div
        class={cn(styles.group, sizes[size], sticky() && styles.sticky)}
        style={typeof sticky() === 'number' ? { top: `${sticky()}px` } : undefined}
      >
        <button
          class={cn(styles.item, bem('balik-filter-group__item'), props.buttonClass)}
          data-state={allActive() ? 'on' : 'off'}
          onClick={handleAllClick}
          type="button"
        >
          {allLabel}
        </button>
        <ArkToggleGroup.Root
          class={cn(styles.list, bem('balik-toggle-group'), props.groupClass)}
          multiple
          value={allActive() ? [] : value()}
          onValueChange={handleOtherChange}
        >
          <For each={items}>
            {(item) => (
              <ArkToggleGroup.Item
                class={cn(styles.item, bem('balik-filter-group__item'), props.buttonClass)}
                value={item.value}
                disabled={item.disabled}
              >
                {item.label}
              </ArkToggleGroup.Item>
            )}
          </For>
        </ArkToggleGroup.Root>
      </div>
    </div>
  )
}

export default FilterGroup
export { FilterGroup }
