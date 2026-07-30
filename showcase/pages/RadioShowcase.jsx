import { createSignal } from 'solid-js'
import { RadioGroup, Radio } from '../../src/RadioGroup/index.js'
import '../../src/styles/index.css'

export function RadioShowcase() {
  const [value, setValue] = createSignal('a')
  const [fruit, setFruit] = createSignal('apple')
  const [size, setSize] = createSignal('md')
  const [noLabel, setNoLabel] = createSignal('yes')
  const [groupDisabled, setGroupDisabled] = createSignal('a')
  const [itemDisabled, setItemDisabled] = createSignal('a')

  return (
    <div>
      <h1>Radio / RadioGroup </h1>
      <p>
        A group of mutually exclusive options. Built on{' '}
        <strong>RadioGroup.Root</strong> + <strong>RadioGroup.Item</strong> from
        Ark UI. Fixed single size with 20×20px control circle and 10×10px inner
        dot (scale-in animation on select).
      </p>

      <h2>Vertical (Default)</h2>
      <RadioGroup label="Choose a fruit" value={fruit()} onValueChange={(d) => setFruit(d.value)}>
        <Radio value="apple">Apple</Radio>
        <Radio value="banana">Banana</Radio>
        <Radio value="cherry">Cherry</Radio>
      </RadioGroup>

      <h2>Horizontal</h2>
      <RadioGroup label="Select size" orientation="horizontal" value={size()} onValueChange={(d) => setSize(d.value)}>
        <Radio value="sm">Small</Radio>
        <Radio value="md">Medium</Radio>
        <Radio value="lg">Large</Radio>
      </RadioGroup>

      <h2>Without Label</h2>
      <RadioGroup value={noLabel()} onValueChange={(d) => setNoLabel(d.value)}>
        <Radio value="yes">Yes</Radio>
        <Radio value="no">No</Radio>
      </RadioGroup>

      <h2>Disabled</h2>

      <h3 class="showcase-demo-label">Group Disabled</h3>
      <RadioGroup label="Disabled Group" disabled value={groupDisabled()} onValueChange={(d) => setGroupDisabled(d.value)}>
        <Radio value="a">Option A</Radio>
        <Radio value="b">Option B</Radio>
        <Radio value="c">Option C</Radio>
      </RadioGroup>

      <h3 class="showcase-demo-label">Single Item Disabled</h3>
      <RadioGroup label="With disabled item" value={itemDisabled()} onValueChange={(d) => setItemDisabled(d.value)}>
        <Radio value="a">Option A</Radio>
        <Radio value="b" disabled>Option B (disabled)</Radio>
        <Radio value="c">Option C</Radio>
      </RadioGroup>

      <h2>Controlled</h2>
      <RadioGroup label="Pick one" value={value()} onValueChange={(d) => setValue(d.value)}>
        <Radio value="a">Alpha</Radio>
        <Radio value="b">Beta</Radio>
        <Radio value="c">Gamma</Radio>
      </RadioGroup>
      <p style={{ 'font-size': '13px', 'margin-top': '8px', color: 'var(--color-disabled-fg)' }}>
        Current value: <strong>{value()}</strong>
      </p>
    </div>
  )
}
