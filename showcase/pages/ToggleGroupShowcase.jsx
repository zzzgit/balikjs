import { createSignal, Show } from 'solid-js'
import { ToggleGroup, ToggleGroupItem } from '../../src/ToggleGroup/ToggleGroup.jsx'
import '../../src/styles/index.css'

export function ToggleGroupShowcase() {
  const [value, setValue] = createSignal(['a'])
  const [multiple, setMultiple] = createSignal(['html', 'css'])
  const [disabledVal, setDisabledVal] = createSignal(['left'])
  const [variant, setVariant] = createSignal(['outline'])

  return (
    <div>
      <h1>ToggleGroup</h1>
      <p>
        A set of toggleable buttons where one or more can be selected.
        Built on Ark UI <code>ToggleGroup</code>.
      </p>

      <h2>Single</h2>
      <p>Radio-style — one item selected at a time.</p>
      <div class="showcase-demo-col">
        <ToggleGroup size="xs" value={value()} onValueChange={(d) => setValue(d.value)}>
          <ToggleGroupItem value="a">Option A</ToggleGroupItem>
          <ToggleGroupItem value="b">Option B</ToggleGroupItem>
          <ToggleGroupItem value="c">Option C</ToggleGroupItem>
        </ToggleGroup>
        <Show when={value().length > 0}>
          <p style={{ 'margin': '8px 0 0', 'font-size': '13px' }}>
            Selected: <strong>{value().join(', ')}</strong>
          </p>
        </Show>
      </div>

      <h2>Multiple</h2>
      <p>Checkbox-style — any number of items can be selected.</p>
      <div class="showcase-demo-col">
        <ToggleGroup
          size="xs"
          multiple
          value={multiple()}
          onValueChange={(d) => setMultiple(d.value)}
        >
          <ToggleGroupItem value="html">HTML</ToggleGroupItem>
          <ToggleGroupItem value="css">CSS</ToggleGroupItem>
          <ToggleGroupItem value="js">JavaScript</ToggleGroupItem>
          <ToggleGroupItem value="ts">TypeScript</ToggleGroupItem>
          <ToggleGroupItem value="rs">Rust</ToggleGroupItem>
        </ToggleGroup>
      </div>

      <h2>Disabled</h2>
      <p>Mix of enabled and disabled items.</p>
      <div class="showcase-demo-row">
        <ToggleGroup size="xs" value={disabledVal()} onValueChange={(d) => setDisabledVal(d.value)}>
          <ToggleGroupItem value="left">Left</ToggleGroupItem>
          <ToggleGroupItem value="center" disabled>Center</ToggleGroupItem>
          <ToggleGroupItem value="right">Right</ToggleGroupItem>
        </ToggleGroup>
      </div>

      <h2>Intent</h2>
      <p>Border color — <code>default</code>/<code>accent</code> (accent) vs <code>neutral</code> (quiet gray).</p>
      <div class="showcase-demo-col">
        <ToggleGroup size="xs" value={variant()} onValueChange={(d) => setVariant(d.value)}>
          <ToggleGroupItem value="outline">Outline</ToggleGroupItem>
          <ToggleGroupItem value="solid">Solid</ToggleGroupItem>
          <ToggleGroupItem value="ghost">Ghost</ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup size="xs" intent="neutral" value={variant()} onValueChange={(d) => setVariant(d.value)}>
          <ToggleGroupItem value="outline">Outline</ToggleGroupItem>
          <ToggleGroupItem value="solid">Solid</ToggleGroupItem>
          <ToggleGroupItem value="ghost">Ghost</ToggleGroupItem>
        </ToggleGroup>
      </div>

      <h2>Usage</h2>
      <pre class="showcase-code"><code>{`import { ToggleGroup } from '@balikjs/mobile'

// Single select
<ToggleGroup size="xs" value={value()} onValueChange={(d) => setValue(d.value)}>
  <ToggleGroupItem value="a">Option A</ToggleGroupItem>
  <ToggleGroupItem value="b">Option B</ToggleGroupItem>
  <ToggleGroupItem value="c">Option C</ToggleGroupItem>
</ToggleGroup>

// Multiple select
<ToggleGroup size="xs" multiple value={value()} onValueChange={(d) => setValue(d.value)}>
  <ToggleGroupItem value="html">HTML</ToggleGroupItem>
  <ToggleGroupItem value="css">CSS</ToggleGroupItem>
  <ToggleGroupItem value="js">JavaScript</ToggleGroupItem>
</ToggleGroup>

// Disabled
<ToggleGroupItem value="center" disabled>Center</ToggleGroupItem>`}</code></pre>
    </div>
  )
}
