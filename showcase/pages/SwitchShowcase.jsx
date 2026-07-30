import { createSignal } from 'solid-js'
import { Switch } from '../../src/Switch/Switch.jsx'
import '../../src/styles/index.css'

// Controlled-only demo wrapper (docs/component-anatomy.md).
function DemoSwitch(props) {
  const [value, setValue] = createSignal(props.checked ?? false)
  return (
    <Switch
      {...props}
      checked={value()}
      onCheckedChange={(d) => setValue(d.checked)}
    />
  )
}

export function SwitchShowcase() {
  const [checked, setChecked] = createSignal(false)
  const [disabled, setDisabled] = createSignal(false)

  return (
    <div>
      <h1>Switch </h1>
      <p>
        A simple toggle control. Pass text as children — a plain{' '}
        <code>&lt;span&gt;</code> renders the visible label. For full slot-level
        composition, use <strong>Switch.Original</strong>.
      </p>

      <h2>States</h2>

      <h3 class="showcase-demo-label">Unchecked</h3>
      <div class="showcase-demo-col">
        <DemoSwitch>Enable notifications</DemoSwitch>
      </div>

      <h3 class="showcase-demo-label">Checked</h3>
      <div class="showcase-demo-col">
        <DemoSwitch checked>Dark mode</DemoSwitch>
      </div>

      <h2>Disabled</h2>

      <h3 class="showcase-demo-label">Disabled — Unchecked</h3>
      <div class="showcase-demo-col">
        <DemoSwitch disabled>Auto-save</DemoSwitch>
      </div>

      <h3 class="showcase-demo-label">Disabled — Checked</h3>
      <div class="showcase-demo-col">
        <DemoSwitch disabled checked>Auto-save</DemoSwitch>
      </div>

      <h2>Invalid</h2>
      <p>Validation error with danger outline.</p>

      <h3 class="showcase-demo-label">Invalid — Unchecked</h3>
      <div class="showcase-demo-col">
        <DemoSwitch invalid required>I agree to terms</DemoSwitch>
      </div>

      <h3 class="showcase-demo-label">Invalid — Checked</h3>
      <div class="showcase-demo-col">
        <DemoSwitch invalid required checked>I agree to terms</DemoSwitch>
      </div>

      <h2>Sizes</h2>
      <div class="showcase-demo-row">
        <DemoSwitch size="sm">Small</DemoSwitch>
        <DemoSwitch size="md">Medium</DemoSwitch>
        <DemoSwitch size="lg">Large</DemoSwitch>
      </div>

      <h2>Without Label</h2>
      <div class="showcase-demo-row">
        <DemoSwitch />
        <DemoSwitch checked />
        <DemoSwitch disabled />
      </div>

      <h2>Live Demo</h2>
      <div class="showcase-demo-col" style={{ gap: '12px' }}>
        <Switch
          checked={checked()}
          disabled={disabled()}
          onCheckedChange={(d) => setChecked(d.checked)}
        >
          {checked() ? 'Enabled' : 'Disabled'}
        </Switch>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            type="button"
            onClick={() => setChecked((v) => !v)}
            style={{
              padding: '6px 12px',
              border: '1px solid var(--color-disabled-border)',
              'border-radius': '8px',
              background: 'var(--b-bg)',
              'font-size': '13px',
              cursor: 'pointer',
            }}
          >
            Toggle: {String(checked())}
          </button>
          <button
            type="button"
            onClick={() => setDisabled((v) => !v)}
            style={{
              padding: '6px 12px',
              border: '1px solid var(--color-disabled-border)',
              'border-radius': '8px',
              background: 'var(--b-bg)',
              'font-size': '13px',
              cursor: 'pointer',
            }}
          >
            Disabled: {String(disabled())}
          </button>
        </div>
      </div>

      <h2>Switch.Original (Full Slot Access)</h2>
      <Switch.Original.Root checked>
        <Switch.Original.Control>
          <Switch.Original.Thumb />
        </Switch.Original.Control>
        <Switch.Original.Label>Custom label via Original</Switch.Original.Label>
        <Switch.Original.HiddenInput />
      </Switch.Original.Root>
    </div>
  )
}
