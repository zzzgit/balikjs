import { createSignal } from 'solid-js'
import { Checkbox } from '../../src/Checkbox/Checkbox.jsx'
import '../../src/styles/index.css'

function DemoGroup(props) {
  return (
    <div class="showcase-demo-col" style={{ gap: '8px' }}>
      {props.children}
    </div>
  )
}

function Section(props) {
  return (
    <div style={{ margin: '16px 0' }}>
      <h3 class="showcase-demo-label">{props.title}</h3>
      {props.children}
    </div>
  )
}

// Controlled-only demo wrapper. balik components are controlled-only
// (docs/component-anatomy.md): the consumer owns the state signal and
// reports changes via a callback. Every checkbox below is wired through
// `checked` + `onCheckedChange` — no uncontrolled/default* usage.
function DemoCheckbox(props) {
  const [value, setValue] = createSignal(props.checked ?? false)
  return (
    <Checkbox
      {...props}
      checked={value()}
      onCheckedChange={(d) => setValue(d.checked)}
    />
  )
}

function MatrixSection(props) {
  return (
    <div style={{ display: 'flex', gap: '32px', 'flex-wrap': 'wrap' }}>
      {/* Enabled */}
      <DemoGroup>
        <small style="color: var(--color-secondary-fg)">Enabled</small>
        <DemoCheckbox {...props}>Unchecked</DemoCheckbox>
        <DemoCheckbox {...props} checked>Checked</DemoCheckbox>
        <DemoCheckbox {...props} checked="indeterminate">Indeterminate</DemoCheckbox>
      </DemoGroup>
      {/* Disabled */}
      <DemoGroup>
        <small style="color: var(--color-secondary-fg)">Disabled</small>
        <DemoCheckbox {...props} disabled>Unchecked</DemoCheckbox>
        <DemoCheckbox {...props} disabled checked>Checked</DemoCheckbox>
        <DemoCheckbox {...props} disabled checked="indeterminate">Indeterminate</DemoCheckbox>
      </DemoGroup>
    </div>
  )
}

export function CheckboxShowcase() {
  const [checked, setChecked] = createSignal(true)
  const [indeterminate, setIndeterminate] = createSignal(false)
  const [disabled, setDisabled] = createSignal(false)

  return (
    <div>
      <h1>Checkbox</h1>
      <p>
        A control that allows the user to toggle between checked and unchecked
        states. Supports <strong>rounded</strong>, <strong>checked</strong> /
        <strong>indeterminate</strong>, <strong>disabled</strong>, and{' '}
        <strong>invalid</strong> states.
      </p>

      {/* ── Rounded (default) / Valid ── */}
      <h2>Rounded (default) / Valid</h2>
      <MatrixSection />

      {/* ── Rounded (default) / Invalid ── */}
      <h2>Rounded (default) / Invalid</h2>
      <MatrixSection invalid />

      {/* ── Not Rounded / Valid ── */}
      <h2>Not Rounded (rounded=false) / Valid</h2>
      <MatrixSection rounded={false} />

      {/* ── Not Rounded / Invalid ── */}
      <h2>Not Rounded (rounded=false) / Invalid</h2>
      <MatrixSection rounded={false} invalid />

      {/* ── Without Label ── */}
      <h2>Without Label</h2>
      <Section title="Icon-only (rounded default)">
        <DemoGroup>
          <DemoCheckbox />
          <DemoCheckbox checked />
          <DemoCheckbox checked="indeterminate" />
        </DemoGroup>
      </Section>
      <Section title="Icon-only (rounded=false)">
        <DemoGroup>
          <DemoCheckbox rounded={false} />
          <DemoCheckbox rounded={false} checked />
          <DemoCheckbox rounded={false} checked="indeterminate" />
        </DemoGroup>
      </Section>

      {/* ── Live Demo ── */}
      <h2>Live Demo</h2>
      <DemoGroup>
        <Checkbox
          checked={indeterminate() ? 'indeterminate' : checked()}
          disabled={disabled()}
          onCheckedChange={(d) => {
            setChecked(d.checked === true)
            setIndeterminate(false)
          }}
        >
          {indeterminate()
            ? 'Indeterminate'
            : `Checked: ${String(checked())}`}
          {disabled() ? ' (disabled)' : ''}
        </Checkbox>
        <div style={{ display: 'flex', gap: '8px', 'margin-top': '4px' }}>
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
            Toggle Check
          </button>
          <button
            type="button"
            onClick={() => setIndeterminate((v) => !v)}
            style={{
              padding: '6px 12px',
              border: '1px solid var(--color-disabled-border)',
              'border-radius': '8px',
              background: 'var(--b-bg)',
              'font-size': '13px',
              cursor: 'pointer',
            }}
          >
            Indeterminate: {String(indeterminate())}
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
      </DemoGroup>
    </div>
  )
}
