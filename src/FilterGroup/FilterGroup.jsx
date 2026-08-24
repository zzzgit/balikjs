import { createSignal, For } from 'solid-js'
import { Button } from '../Button/Button.jsx'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './FilterGroup.module.css'

// Design note: FilterGroup renders its pills with the Button component
// (not ToggleGroup) to reuse Button's variant/intent styling and the
// neutral/outline/solid state language. Trade-off: the multi-select toggle
// logic (add/remove values) is reimplemented here instead of delegating to
// ToggleGroup's selection machinery. ToggleGroup still exists for consumers
// who want a plain segmented control.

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

  const handleItemClick = (itemValue) => {
    const current = value()
    const next = current.includes(itemValue)
      ? current.filter((v) => v !== itemValue)
      : [...current, itemValue]
    emit(next)
  }

  const pillClass = cn(styles.pill, props.buttonClass)

  return (
    <div class={cn(bem('balik-filter-group'), props.class)}>
      <div
        class={cn(styles.group, sticky() && styles.sticky)}
        style={typeof sticky() === 'number' ? { top: `${sticky()}px` } : undefined}
      >
        <Button
          type="button"
          size={size}
          variant={allActive() ? 'solid' : 'outline'}
          intent={allActive() ? 'default' : 'neutral'}
          data-state={allActive() ? 'on' : 'off'}
          class={pillClass}
          onClick={handleAllClick}
        >
          {allLabel}
        </Button>
        <div class={cn(styles.list, props.groupClass)}>
          <For each={items}>
            {(item) => (
              <Button
                type="button"
                size={size}
                variant="outline"
                intent={value().includes(item.value) ? 'default' : 'neutral'}
                disabled={item.disabled}
                data-state={value().includes(item.value) ? 'on' : 'off'}
                class={cn(pillClass, value().includes(item.value) && styles.selectedItem)}
                onClick={() => handleItemClick(item.value)}
              >
                {item.label}
              </Button>
            )}
          </For>
        </div>
      </div>
    </div>
  )
}

export default FilterGroup
export { FilterGroup }
