import { createSignal } from 'solid-js'
import { FilterGroup } from '../../src/FilterGroup/FilterGroup.jsx'
import '../../src/styles/index.css'

// Controlled-only demo wrapper (docs/component-anatomy.md).
function DemoFilterGroup(props) {
  const [value, setValue] = createSignal(props.value ?? [])
  return (
    <FilterGroup {...props} value={value()} onValueChange={setValue} />
  )
}

export function FilterGroupShowcase() {
  const [status, setStatus] = createSignal([])
  const [type, setType] = createSignal(['fruit'])

  return (
    <div>
      <h1>FilterGroup</h1>
      <p>
        A generic multi-select filter bar rendered as independent pill chips.
        Selecting any chip clears "All"; clearing everything falls back to "All".
        Supports <code>size</code> prop: xs, sm, md, lg, xl.
      </p>

      <h2>Basic (xs)</h2>
      <p>Select status filters. Try checking and unchecking items.</p>
      <div class="showcase-demo-col">
        <FilterGroup
          size="xs"
          items={[
            { value: 'pending', label: 'Pending' },
            { value: 'active', label: 'Active' },
            { value: 'completed', label: 'Completed' },
            { value: 'cancelled', label: 'Cancelled' },
          ]}
          value={status()}
          onValueChange={setStatus}
        />
        <p style={{ 'margin-top': '8px', 'font-size': '13px' }}>
          Selected: <strong>{status().length === 0 ? 'All' : status().join(', ')}</strong>
        </p>
      </div>

      <h2>With Default Values (xs)</h2>
      <p>Pre-select "Fruit" on mount.</p>
      <div class="showcase-demo-col">
        <FilterGroup
          size="xs"
          items={[
            { value: 'fruit', label: 'Fruit' },
            { value: 'vegetable', label: 'Vegetable' },
            { value: 'meat', label: 'Meat' },
            { value: 'dairy', label: 'Dairy' },
            { value: 'seafood', label: 'Seafood' },
          ]}
          value={type()}
          onValueChange={setType}
        />
        <p style={{ 'margin-top': '8px', 'font-size': '13px' }}>
          Selected: <strong>{type().length === 0 ? 'All' : type().join(', ')}</strong>
        </p>
      </div>

      <h2>Custom All Label (xs)</h2>
      <p>Use a different label for the "All" button.</p>
      <div class="showcase-demo-col">
        <DemoFilterGroup
          size="xs"
          allLabel="All"
          items={[
            { value: 'mobile', label: 'Mobile' },
            { value: 'tablet', label: 'Tablet' },
            { value: 'desktop', label: 'Desktop' },
          ]}
        />
      </div>

      <h2>Sizes</h2>
      <div class="showcase-demo-col">
        <p>xs</p>
        <DemoFilterGroup
          size="xs"
          items={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]}
        />
        <p style={{ 'margin-top': '12px' }}>sm</p>
        <DemoFilterGroup
          size="sm"
          items={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]}
        />
        <p style={{ 'margin-top': '12px' }}>md</p>
        <DemoFilterGroup
          size="md"
          items={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]}
        />
        <p style={{ 'margin-top': '12px' }}>lg</p>
        <DemoFilterGroup
          size="lg"
          items={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]}
        />
        <p style={{ 'margin-top': '12px' }}>xl</p>
        <DemoFilterGroup
          size="xl"
          items={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]}
        />
      </div>

      <h2>Usage</h2>
      <pre class="showcase-code"><code>{`import { FilterGroup } from '@balikjs/mobile'
import { createSignal } from 'solid-js'

const [value, setValue] = createSignal([])

<FilterGroup
  size="xs"
  items={[
    { value: 'pending', label: 'Pending' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
  ]}
  onValueChange={setValue}
/>

// With initial value
<FilterGroup
  size="xs"
  items={[...]}
  value={value()}
  allLabel="All Status"
  onValueChange={setValue}
/>`}</code></pre>
    </div>
  )
}
