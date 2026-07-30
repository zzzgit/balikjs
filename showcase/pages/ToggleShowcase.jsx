import { createSignal } from 'solid-js'
import { Toggle, ToggleIndicator } from '../../src/Toggle/Toggle.jsx'
import { Bold, Italic, Underline } from 'lucide-solid'
import '../../src/styles/index.css'

// Controlled-only demo wrapper (docs/component-anatomy.md).
function DemoToggle(props) {
  const [value, setValue] = createSignal(props.pressed ?? false)
  return (
    <Toggle
      {...props}
      pressed={value()}
      onPressedChange={setValue}
    />
  )
}

export function ToggleShowcase() {
  const [pressed, setPressed] = createSignal(false)

  return (
    <div>
      <h1>Toggle</h1>
      <p>
        A pressable toggle button. Supports <strong>pressed</strong> state,
        <strong>disabled</strong>, and optional <strong>indicator</strong>.
      </p>

      <h2>Default</h2>
      <p>Simple on/off style toggle.</p>
      <div class="showcase-demo-row">
        <DemoToggle>
          <ToggleIndicator />
          Italic
        </DemoToggle>
      </div>

      <h2>Controlled</h2>
      <p>Programmatic pressed state management.</p>
      <div class="showcase-demo-col" style={{ gap: '12px' }}>
        <Toggle pressed={pressed()} onPressedChange={setPressed}>
          <ToggleIndicator />
          {pressed() ? 'On' : 'Off'}
        </Toggle>
        <p style={{ 'font-size': '13px', color: 'var(--color-neutral-9)' }}>
          Pressed: <strong>{String(pressed())}</strong>
        </p>
      </div>

      <h2>Icon-only Toolbar</h2>
      <p>Common toolbar-style toggles for rich text editing.</p>
      <div class="showcase-demo-row" style={{ gap: '4px' }}>
        <DemoToggle>
          <Bold size={16} />
        </DemoToggle>
        <DemoToggle pressed>
          <Italic size={16} />
        </DemoToggle>
        <DemoToggle>
          <Underline size={16} />
        </DemoToggle>
      </div>

      <h2>Disabled</h2>
      <p>Prevents interaction.</p>
      <div class="showcase-demo-row">
        <DemoToggle disabled>
          <ToggleIndicator />
          Disabled
        </DemoToggle>
        <DemoToggle disabled pressed>
          <ToggleIndicator />
          Disabled
        </DemoToggle>
      </div>
    </div>
  )
}
