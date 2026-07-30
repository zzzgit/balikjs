import { For } from 'solid-js'
import { ToggleGroup, ToggleGroupItem } from '../../src/ToggleGroup/ToggleGroup.jsx'

const THEMES = [
  { key: 'rounded', label: 'Rounded' },
  { key: 'sharp', label: 'Sharp' },
  { key: 'compact', label: 'Compact' },
  { key: 'pill', label: 'Pill' },
]

export function ThemeSwitcher(props) {
  return (
    <div style={{ display: 'flex', gap: '8px', 'margin-bottom': '16px' }}>
      <ToggleGroup
        size="xs"
        value={[props.active]}
        onValueChange={(d) => props.onChange(d.value[0])}
      >
        <For each={THEMES}>
          {(t) => (
            <ToggleGroupItem value={t.key}>{t.label}</ToggleGroupItem>
          )}
        </For>
      </ToggleGroup>
    </div>
  )
}
