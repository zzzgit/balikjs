import { createSignal } from 'solid-js'
import { DatePicker } from '../../src/DatePicker/DatePicker.jsx'
import '../../src/styles/index.css'

export function DatePickerShowcase() {
  const [basicDate, setBasicDate] = createSignal('2026-09-23')
  const [rangeDate, setRangeDate] = createSignal('2026-09-23')
  const [presetDate, setPresetDate] = createSignal('2000-01-01')

  const formatDate = (v) => {
    if (!v) return '—'
    const d = new Date(v)
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    })
  }

  return (
    <div>
      <h1>DatePicker</h1>
      <p>
        iOS-style date picker with three wheel columns (Year, Month, Day).
        Built-in trigger button shows selected date.
      </p>

      <h2>Basic</h2>
      <div class="showcase-demo-row">
        <div style={{ 'max-width': '300px' }}>
          <DatePicker
            value={basicDate()}
            onConfirm={(d) => setBasicDate(d)}
          />
        </div>
        <p style={{ 'font-size': '13px', color: 'var(--color-neutral-11)', margin: '8px 0 0' }}>
          Selected: {formatDate(basicDate())}
        </p>
      </div>

      <h2>With Date Range Limits</h2>
      <div class="showcase-demo-row">
        <div style={{ 'max-width': '300px' }}>
          <DatePicker
            value={rangeDate()}
            onConfirm={(d) => setRangeDate(d)}
            min={new Date(2020, 0, 1)}
            max={new Date(2026, 11, 31)}
            title="Select Date (Limited)"
          />
        </div>
      </div>

      <h2>Pre-set Value</h2>
      <div class="showcase-demo-row">
        <div style={{ 'max-width': '300px' }}>
          <DatePicker
            value={presetDate()}
            onConfirm={(d) => setPresetDate(d)}
            title="Birthday"
          />
        </div>
      </div>

      <h2>Disabled</h2>
      <div class="showcase-demo-row">
        <div style={{ 'max-width': '300px' }}>
          <DatePicker
            value={basicDate()}
            disabled
          />
        </div>
      </div>

      <h2>Sizes</h2>
      {['xs', 'sm', 'md', 'lg', 'xl'].map((size) => (
        <div class="showcase-demo-row" style={{ 'max-width': '300px' }}>
          <DatePicker
            value={presetDate()}
            size={size}
          />
        </div>
      ))}

      <h2>Usage</h2>
      <pre class="showcase-code">{`import { DatePicker } from '@balikjs/mobile'

<DatePicker
  value="2026-09-23"
  onConfirm={(value) => { ... }}
  min={new Date(2020, 0, 1)}
  max={new Date(2030, 11, 31)}
  title="Select Date"
/>`}</pre>
    </div>
  )
}
