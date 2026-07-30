import { createSignal } from 'solid-js'
import { Picker } from '../../src/Picker/Picker.jsx'
import { PickerView } from '../../src/PickerView/PickerView.jsx'
import { Button } from '../../src/Button/Button.jsx'
import '../../src/styles/index.css'

const fruitColumns = [
  {
    items: [
      { label: 'Apple', value: 'apple' },
      { label: 'Banana', value: 'banana' },
      { label: 'Cherry', value: 'cherry' },
      { label: 'Dragon Fruit', value: 'dragonfruit' },
      { label: 'Elderberry', value: 'elderberry' },
      { label: 'Fig', value: 'fig' },
      { label: 'Grape', value: 'grape' },
      { label: 'Honeydew', value: 'honeydew' },
    ],
  },
]

const timeColumns = [
  {
    circular: true,
    items: Array.from({ length: 24 }, (_, i) => ({
      label: String(i).padStart(2, '0'),
      value: i,
    })),
  },
  {
    circular: true,
    items: Array.from({ length: 60 }, (_, i) => ({
      label: String(i).padStart(2, '0'),
      value: i,
    })),
  },
]

const sizeColumns = [
  {
    items: [
      { label: 'Small', value: 's' },
      { label: 'Medium', value: 'm' },
      { label: 'Large', value: 'l' },
      { label: 'X-Large (sold out)', value: 'xl', disabled: true },
    ],
  },
  {
    items: [
      { label: 'Red', value: 'red' },
      { label: 'Green', value: 'green' },
      { label: 'Blue', value: 'blue' },
    ],
  },
]

export function PickerShowcase() {
  const [openFruit, setOpenFruit] = createSignal(false)
  const [fruit, setFruit] = createSignal(null)

  const [openTime, setOpenTime] = createSignal(false)
  const [time, setTime] = createSignal(null)

  const [openSize, setOpenSize] = createSignal(false)
  const [size, setSize] = createSignal(null)

  const [inlineValue, setInlineValue] = createSignal([12, 30])

  return (
    <div>
      <h1>Picker</h1>
      <p>
        Multi-column wheel picker in a bottom sheet. Flick for momentum,
        tap a row to select it, drag the grabber down to dismiss.
      </p>

      <h2>Single Column</h2>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenFruit(true)}>
          {fruit() ? `Fruit: ${fruit()}` : 'Pick a fruit'}
        </Button>
      </div>
      <Picker
        open={openFruit()}
        onOpenChange={(d) => setOpenFruit(d.open)}
        title="Fruit"
        columns={fruitColumns}
        value={[fruit() ?? 'apple']}
        onConfirm={([v]) => setFruit(v)}
      />

      <h2>Multi Column (circular)</h2>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenTime(true)}>
          {time() ? `Time: ${time()}` : 'Pick a time'}
        </Button>
      </div>
      <Picker
        open={openTime()}
        onOpenChange={(d) => setOpenTime(d.open)}
        title="Time"
        columns={timeColumns}
        value={time() ? time().split(':').map(Number) : [12, 30]}
        onConfirm={([h, m]) => setTime(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`)}
      />

      <h2>Disabled Options</h2>
      <p>Disabled rows are skipped when the wheel settles.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenSize(true)}>
          {size() ? `Size: ${size().join(' / ')}` : 'Pick size & color'}
        </Button>
      </div>
      <Picker
        open={openSize()}
        onOpenChange={(d) => setOpenSize(d.open)}
        title="Size & Color"
        columns={sizeColumns}
        value={size() ?? ['m', 'red']}
        onConfirm={(v) => setSize(v)}
      />

      <h2>Inline PickerView</h2>
      <p>
        <code>PickerView</code> is the raw wheel without the sheet — embed it anywhere.
        Value: {String(inlineValue()[0]).padStart(2, '0')}:{String(inlineValue()[1]).padStart(2, '0')}
      </p>
      <div style={{ 'max-width': '320px', border: '1px solid var(--color-neutral-6)', 'border-radius': '12px', overflow: 'hidden' }}>
        <PickerView
          columns={timeColumns}
          value={inlineValue()}
          onValueChange={(v) => setInlineValue(v)}
        />
      </div>
    </div>
  )
}
