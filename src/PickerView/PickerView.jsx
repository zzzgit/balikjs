import { splitProps, For, createEffect, onMount, onCleanup, createMemo } from 'solid-js'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import { ITEM_HEIGHT, createWheel } from './wheel.js'
import styles from './PickerView.module.css'

/**
 * @typedef {{ label: string, value: any, disabled?: boolean }} PickerItem
 * @typedef {{ items: PickerItem[], circular?: boolean, flex?: number }} PickerColumn
 */

function Column(props) {
  let listEl

  const wheel = createWheel({
    onSettle: (idx) => {
      const item = props.items[idx]
      if (item !== undefined) props.onChange(item.value)
    },
  })

  onMount(() => {
    wheel.mount(listEl)
    props.register?.(wheel)
  })
  onCleanup(() => {
    props.unregister?.(wheel)
    wheel.destroy()
  })

  createEffect(() => {
    const items = props.items
    wheel.configure({
      count: items.length,
      circular: !!props.circular,
      disabled: (i) => !!items[i]?.disabled,
    })
    const idx = items.findIndex((it) => it.value === props.value)
    if (idx >= 0) wheel.setIndex(idx)
  })

  const displayItems = createMemo(() => (
    props.circular ? [...props.items, ...props.items, ...props.items] : props.items
  ))

  return (
    <div
      class={styles.column}
      style={props.flex !== undefined ? { flex: props.flex } : undefined}
      data-part="column"
    >
      <div class={styles.columnViewport} data-part="column-viewport">
        <div class={styles.highlightBar} data-part="highlight-bar" />
        <div
          ref={listEl}
          class={styles.columnList}
          data-part="column-list"
          onPointerDown={(e) => wheel.onPointerDown(e)}
          onPointerMove={(e) => wheel.onPointerMove(e)}
          onPointerUp={(e) => wheel.onPointerUp(e)}
          onPointerCancel={() => wheel.onPointerCancel()}
        >
          <For each={displayItems()}>
            {(item) => (
              <div
                class={cn(
                  styles.item,
                  item.value === props.value && styles.itemSelected,
                  item.disabled && styles.itemDisabled,
                )}
                style={{ height: `${ITEM_HEIGHT}px` }}
                data-part="item"
              >
                {item.label}
              </div>
            )}
          </For>
        </div>
      </div>
    </div>
  )
}

/**
 * PickerView — inline iOS-style multi-column wheel picker.
 *
 * Pure view component: renders one wheel per column and reports value
 * changes. Wrap it in {@link Picker} for the bottom-sheet + confirm/cancel
 * flow, or embed it directly (as DatePicker does).
 *
 * @param {{
 *   columns: PickerColumn[]
 *   value: any[]
 *   onValueChange?: (values: any[], columnIndex: number) => void
 *   class?: string
 *   apiRef?: (api: { settle: () => any[] } | null) => void
 * }} props
 */
export function PickerView(props) {
  const [local] = splitProps(props, ['columns', 'value', 'onValueChange', 'class', 'apiRef'])

  const wheels = []

  const handleColumnChange = (columnIndex, value) => {
    const next = [...local.value]
    next[columnIndex] = value
    local.onValueChange?.(next, columnIndex)
  }

  // Resolve the resting value of every column right now, committing any
  // in-flight glide/drag. Parents use this on confirm so a wheel interrupted
  // mid-animation does not report its previous (stale) selection.
  const settle = () => local.columns.map((col, i) => {
    const wheel = wheels[i]
    if (!wheel) return local.value[i]
    const idx = wheel.settle()
    return col.items[idx]?.value
  })

  onMount(() => local.apiRef?.({ settle }))
  onCleanup(() => local.apiRef?.(null))

  return (
    <div
      class={cn(bem('balik-picker-view'), styles.columns, local.class)}
      data-part="columns"
    >
      <For each={local.columns}>
        {(col, i) => {
          const slot = i()
          return (
            <Column
              items={col.items}
              circular={col.circular}
              flex={col.flex}
              value={local.value[slot]}
              onChange={(v) => handleColumnChange(slot, v)}
              register={(wheel) => { wheels[slot] = wheel }}
              unregister={(wheel) => { if (wheels[slot] === wheel) wheels[slot] = null }}
            />
          )
        }}
      </For>
    </div>
  )
}

export default PickerView
