import { For, createSignal } from 'solid-js'
import { PhoneInput } from '../../src/PhoneInput/PhoneInput.jsx'
import '../../src/styles/index.css'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl']

function SizeRow(props) {
  return (
    <div class="showcase-demo-col">
      <For each={SIZES}>
        {(size) => (
          <PhoneInput size={size} {...props} placeholder={size} />
        )}
      </For>
    </div>
  )
}

export function PhoneInputShowcase() {
  const [ph, setPh] = createSignal('')
  const [cn, setCn] = createSignal('')

  return (
    <>
      <h1>PhoneInput </h1>
      <p>
        Phone input with a country-code prefix and preset digit masks
        (<code>+63</code> / <code>+86</code>). Value contract is raw digits;
        the field renders them grouped per preset. Variant and size parity with{' '}
        <strong>Input</strong>.
      </p>

      <h2>Variant</h2>

      <h3 class="showcase-demo-label">Solid</h3>
      <div class="showcase-demo-row">
        <PhoneInput variant="solid" placeholder="9XX-XXX-XXXX" />
      </div>

      <h3 class="showcase-demo-label">Outline</h3>
      <div class="showcase-demo-row">
        <PhoneInput variant="outline" placeholder="9XX-XXX-XXXX" />
      </div>

      <h3 class="showcase-demo-label">Singleline</h3>
      <div class="showcase-demo-row">
        <PhoneInput variant="singleline" placeholder="9XX-XXX-XXXX" />
      </div>

      <h2>Country Preset</h2>
      <p>
        Set <code>countryCode</code> to switch the prefix and the digit mask.
        Unknown codes fall back to the <code>+63</code> preset.
      </p>

      <h3 class="showcase-demo-label">Philippines (+63, default)</h3>
      <div class="showcase-demo-row">
        <PhoneInput countryCode="+63" placeholder="9XX-XXX-XXXX" />
      </div>

      <h3 class="showcase-demo-label">China (+86)</h3>
      <div class="showcase-demo-row">
        <PhoneInput countryCode="+86" placeholder="1XX-XXXX-XXXX" />
      </div>

      <h2>onValueChange (Live)</h2>
      <p>
        Type digits — the raw (unformatted) number is emitted via{' '}
        <code>onValueChange</code>.
      </p>

      <h3 class="showcase-demo-label">Philippines</h3>
      <div class="showcase-demo-row" style="align-items:flex-start;gap:16px">
        <div style="flex:1">
          <PhoneInput countryCode="+63" onValueChange={setPh} />
        </div>
        <code
          style={{
            'min-width': '160px',
            padding: '8px 12px',
            background: 'var(--color-neutral-2)',
            'border-radius': 'var(--b-radius-l1-md)',
            'font-size': '13px',
            'line-height': '1.6',
            opacity: ph() ? 1 : 0.4,
            transition: 'opacity 0.2s',
          }}
        >
          value: {ph() || '(empty)'}
        </code>
      </div>

      <h3 class="showcase-demo-label">China</h3>
      <div class="showcase-demo-row" style="align-items:flex-start;gap:16px">
        <div style="flex:1">
          <PhoneInput countryCode="+86" value={cn()} onValueChange={setCn} />
        </div>
        <code
          style={{
            'min-width': '160px',
            padding: '8px 12px',
            background: 'var(--color-neutral-2)',
            'border-radius': 'var(--b-radius-l1-md)',
            'font-size': '13px',
            'line-height': '1.6',
            opacity: cn() ? 1 : 0.4,
            transition: 'opacity 0.2s',
          }}
        >
          value: {cn() || '(empty)'}
        </code>
      </div>

      <h2>Size</h2>

      <h3 class="showcase-demo-label">Outline</h3>
      <SizeRow variant="outline" />

      <h3 class="showcase-demo-label">Solid</h3>
      <SizeRow variant="solid" />

      <h2>Disabled</h2>

      <h3 class="showcase-demo-label">Enabled</h3>
      <div class="showcase-demo-row">
        <PhoneInput variant="outline" placeholder="Outline" />
        <PhoneInput variant="solid" placeholder="Solid" />
        <PhoneInput variant="singleline" placeholder="Singleline" />
      </div>

      <h3 class="showcase-demo-label">Disabled</h3>
      <div class="showcase-demo-row">
        <PhoneInput variant="outline" disabled placeholder="Outline" />
        <PhoneInput variant="solid" disabled placeholder="Solid" />
        <PhoneInput variant="singleline" disabled placeholder="Singleline" />
      </div>

      <h3 class="showcase-demo-label">Disabled with value</h3>
      <div class="showcase-demo-row">
        <PhoneInput countryCode="+86" disabled value="13912345678" />
      </div>
    </>
  )
}
