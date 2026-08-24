import { For, createSignal } from 'solid-js'
import { createListCollection } from '@ark-ui/solid'
import { SelectPc } from '../../src/SelectPc/Select.jsx'
import '../../src/styles/index.css'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl']

const collection = createListCollection({
  items: [
    { label: 'React', value: 'react' },
    { label: 'Vue', value: 'vue' },
    { label: 'Angular', value: 'angular' },
    { label: 'Svelte', value: 'svelte' },
    { label: 'Solid', value: 'solid', disabled: true },
  ],
})

const filterCollection = createListCollection({
  items: [
    { label: 'Apple', value: 'apple' },
    { label: 'Banana', value: 'banana' },
    { label: 'Cherry', value: 'cherry' },
    { label: 'Date', value: 'date' },
    { label: 'Elderberry', value: 'elderberry' },
    { label: 'Fig', value: 'fig' },
    { label: 'Grape', value: 'grape' },
    { label: 'Honeydew', value: 'honeydew' },
    { label: 'Kiwi', value: 'kiwi' },
    { label: 'Lemon', value: 'lemon' },
    { label: 'Mango', value: 'mango' },
    { label: 'Orange', value: 'orange' },
    { label: 'Papaya', value: 'papaya' },
    { label: 'Raspberry', value: 'raspberry' },
    { label: 'Strawberry', value: 'strawberry' },
  ],
})

function SizeRow(props) {
  return (
    <div class="showcase-demo-col">
      <For each={SIZES}>
        {(size) => (
          <DemoSelectPc collection={collection} size={size} {...props} placeholder={size} />
        )}
      </For>
    </div>
  )
}

// Controlled-only demo wrapper (docs/component-anatomy.md).
function DemoSelectPc(props) {
  const [value, setValue] = createSignal(props.value ?? null)
  return (
    <SelectPc
      {...props}
      value={value()}
      onValueChange={(d) => setValue(d.value)}
    />
  )
}

export function SelectPcShowcase() {
  return (
    <>
      <h1>SelectPc </h1>
      <p>
        Dropdown select input. Bordered style with intent-color border. Same
        size steps as Button/Input. Full keyboard and ARIA support.
      </p>

      <h2>Variant</h2>

      <h3 class="showcase-demo-label">Outline</h3>
      <div class="showcase-demo-row">
        <DemoSelectPc collection={collection} placeholder="Select a framework" />
      </div>

      <h2>Intent</h2>
      <p>Border color — <code>default</code>/<code>accent</code> (accent) vs <code>neutral</code> (quiet gray).</p>

      <h3 class="showcase-demo-label">Default (accent)</h3>
      <div class="showcase-demo-row">
        <DemoSelectPc collection={collection} placeholder="Select a framework" />
      </div>

      <h3 class="showcase-demo-label">Neutral</h3>
      <div class="showcase-demo-row">
        <DemoSelectPc collection={collection} intent="neutral" placeholder="Select a framework" />
      </div>

      <h2>Size</h2>
      <p>Five size steps from xs to xl.</p>

      <h3 class="showcase-demo-label">Outline</h3>
      <SizeRow />

      <h2>Disabled</h2>
      <p>All interactions and dropdown are blocked.</p>

      <h3 class="showcase-demo-label">Enabled</h3>
      <div class="showcase-demo-row">
        <DemoSelectPc collection={collection} placeholder="Outline" />
      </div>

      <h3 class="showcase-demo-label">Disabled</h3>
      <div class="showcase-demo-row">
        <DemoSelectPc collection={collection} disabled placeholder="Outline" />
      </div>

      <h2>Filter</h2>
      <p>Enable filter to show a search input above the list for filtering options.</p>
      <div class="showcase-demo-row">
        <DemoSelectPc collection={filterCollection} filter placeholder="Select a fruit" />
      </div>
    </>
  )
}
