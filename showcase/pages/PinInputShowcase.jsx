import { createSignal, For } from 'solid-js'
import { PinInput, PinInputLabel, PinInputControl, PinInputInput } from '../../src/PinInput/PinInput.jsx'
import '../../src/styles/index.css'

// Controlled-only demo wrapper (docs/component-anatomy.md).
function DemoPinInput(props) {
  const [value, setValue] = createSignal(props.value ?? [])
  return (
    <PinInput
      {...props}
      value={value()}
      onValueChange={(d) => setValue(d.value)}
    />
  )
}

export function PinInputShowcase() {
  const [value, setValue] = createSignal([])

  return (
    <div>
      <h1>PinInput</h1>
      <p>
        A component for entering one-time passwords (OTP) or PIN codes.
        Supports <strong>mask</strong>, <strong>otp</strong> autocomplete,
        <strong>disabled</strong>, and <strong>blurOnComplete</strong> modes.
      </p>

      <h2>Default (4 digits)</h2>
      <p>Standard numeric PIN input with 4 fields.</p>
      <div class="showcase-demo-row">
        <DemoPinInput placeholder="0">
          <PinInputLabel>Enter PIN</PinInputLabel>
          <PinInputControl>
            <For each={[0, 1, 2, 3]}>{(i) => <PinInputInput index={i} />}</For>
          </PinInputControl>
        </DemoPinInput>
      </div>

      <h2>6 Digits</h2>
      <p>6-digit code for higher security OTP flows.</p>
      <div class="showcase-demo-row">
        <DemoPinInput placeholder="0">
          <PinInputLabel>Verification code</PinInputLabel>
          <PinInputControl>
            <For each={[0, 1, 2, 3, 4, 5]}>{(i) => <PinInputInput index={i} />}</For>
          </PinInputControl>
        </DemoPinInput>
      </div>

      <h2>Masked</h2>
      <p>Password-style masking for sensitive codes.</p>
      <div class="showcase-demo-row">
        <DemoPinInput mask placeholder="*">
          <PinInputLabel>Security code</PinInputLabel>
          <PinInputControl>
            <For each={[0, 1, 2, 3]}>{(i) => <PinInputInput index={i} />}</For>
          </PinInputControl>
        </DemoPinInput>
      </div>

      <h2>Alphanumeric</h2>
      <p>Allow letters and numbers for product keys.</p>
      <div class="showcase-demo-row">
        <DemoPinInput type="alphanumeric" placeholder="">
          <PinInputLabel>License key</PinInputLabel>
          <PinInputControl>
            <For each={[0, 1, 2, 3]}>{(i) => <PinInputInput index={i} />}</For>
          </PinInputControl>
        </DemoPinInput>
      </div>

      <h2>OTP Autocomplete</h2>
      <p>Enables native SMS OTP autofill on mobile.</p>
      <div class="showcase-demo-row">
        <DemoPinInput otp placeholder="0">
          <PinInputLabel>SMS Code</PinInputLabel>
          <PinInputControl>
            <For each={[0, 1, 2, 3, 5]}>{(i) => <PinInputInput index={i} />}</For>
          </PinInputControl>
        </DemoPinInput>
      </div>

      <h2>Disabled</h2>
      <p>Prevents input, used during submission or read-only states.</p>

      <h3 class="showcase-demo-label">Enabled</h3>
      <div class="showcase-demo-row">
        <DemoPinInput placeholder="0">
          <PinInputControl>
            <For each={[0, 1, 2, 3]}>{(i) => <PinInputInput index={i} />}</For>
          </PinInputControl>
        </DemoPinInput>
      </div>

      <h3 class="showcase-demo-label">Disabled</h3>
      <div class="showcase-demo-row">
        <DemoPinInput disabled placeholder="0" value={['8', '2', '4', '6']}>
          <PinInputControl>
            <For each={[0, 1, 2, 3]}>{(i) => <PinInputInput index={i} />}</For>
          </PinInputControl>
        </DemoPinInput>
      </div>

      <h2>Invalid</h2>
      <p>Shows error state for wrong code entries.</p>
      <div class="showcase-demo-row">
        <DemoPinInput invalid placeholder="0" value={['1', '2', '3', '4']}>
          <PinInputLabel>Wrong code</PinInputLabel>
          <PinInputControl>
            <For each={[0, 1, 2, 3]}>{(i) => <PinInputInput index={i} />}</For>
          </PinInputControl>
        </DemoPinInput>
      </div>

      <h2>Controlled</h2>
      <p>Programmatic value management with event callbacks.</p>
      <div class="showcase-demo-col" style={{ gap: '12px' }}>
        <PinInput
          placeholder="0"
          value={value()}
          onValueChange={(d) => setValue(d.value)}
          onValueComplete={(d) => alert('Completed: ' + d.valueAsString)}
        >
          <PinInputLabel>Controlled OTP</PinInputLabel>
          <PinInputControl>
            <For each={[0, 1, 2, 3, 4, 5]}>{(i) => <PinInputInput index={i} />}</For>
          </PinInputControl>
        </PinInput>
        <p style={{ 'font-size': '13px', color: 'var(--color-neutral-9)' }}>
          Current value: <strong>{value().join('') || '—'}</strong>
        </p>
      </div>
    </div>
  )
}
