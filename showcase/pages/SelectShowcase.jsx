import { For, createSignal } from 'solid-js'
import { createListCollection } from '@ark-ui/solid'
import { Select } from '../../src/Select/Select.jsx'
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
          <DemoSelect collection={collection} size={size} {...props} placeholder={size} />
        )}
      </For>
    </div>
  )
}

// Controlled-only demo wrapper (docs/component-anatomy.md).
function DemoSelect(props) {
  const [value, setValue] = createSignal(props.value ?? null)
  return (
    <Select
      {...props}
      value={value()}
      onValueChange={(d) => setValue(d.value)}
    />
  )
}

export function SelectShowcase() {
  return (
    <div>
      <h1>Select iOS </h1>
      <p>
        iOS-style bottom sheet selector. Tapping the trigger opens a sheet
        that slides up from the bottom with scrollable options. Backdrop tap to dismiss.
      </p>

      <h2>Basic</h2>
      <div class="showcase-demo-row">
        <DemoSelect collection={collection} placeholder="Select a framework" />
      </div>

      <h2>Size</h2>
      <p>Five size steps from xs to xl.</p>
      <SizeRow />

      <h2>Disabled</h2>

      <h3 class="showcase-demo-label">Enabled</h3>
      <div class="showcase-demo-row">
        <DemoSelect collection={collection} placeholder="Enabled" />
      </div>

      <h3 class="showcase-demo-label">Disabled</h3>
      <div class="showcase-demo-row">
        <DemoSelect collection={collection} disabled placeholder="Disabled" />
      </div>

      <h2>Filter</h2>
      <p>Enable filter to show a search input above the list for filtering options.</p>
      <div class="showcase-demo-row">
        <DemoSelect collection={filterCollection} filter placeholder="Select a fruit" />
      </div>

      <h2>Usage</h2>
      <pre class="showcase-code">{`import { createListCollection } from '@ark-ui/solid'
import { Select } from '@balikjs/mobile'

const collection = createListCollection({
  items: [
    { label: 'React', value: 'react' },
    { label: 'Vue', value: 'vue' },
    { label: 'Solid', value: 'solid', disabled: true },
  ],
})

<Select
  collection={collection}
  value={value()}
  onValueChange={(d) => setValue(d.value)}
  placeholder="Select a framework"
/>`}</pre>
    </div>
  )
}
