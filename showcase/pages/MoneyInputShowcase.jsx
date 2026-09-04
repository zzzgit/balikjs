import { For, createSignal } from 'solid-js'
import { MoneyInput } from '../../src/MoneyInput/MoneyInput.jsx'
import '../../src/styles/index.css'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl']

function SizeRow(props) {
  return (
    <div class="showcase-demo-col">
      <For each={SIZES}>
        {(size) => (
          <MoneyInput size={size} {...props} placeholder={size} />
        )}
      </For>
    </div>
  )
}

export function MoneyInputShowcase() {
  const [value, setValue] = createSignal(null)
  const [integerValue, setIntegerValue] = createSignal(null)

  return (
    <>
      <h1>MoneyInput </h1>
      <p>
        Currency input with thousand-separator formatting, configurable currency
        prefix/suffix, and decimal precision. Formats on blur, shows raw numeric
        value on focus. Variant and size parity with <strong>Input</strong>.
      </p>

      <h2>Variant</h2>

      <h3 class="showcase-demo-label">Solid</h3>
      <div class="showcase-demo-row">
        <MoneyInput variant="solid" placeholder="0.00" />
      </div>

      <h3 class="showcase-demo-label">Outline</h3>
      <div class="showcase-demo-row">
        <MoneyInput variant="outline" placeholder="0.00" />
      </div>

      <h3 class="showcase-demo-label">Singleline</h3>
      <div class="showcase-demo-row">
        <MoneyInput variant="singleline" placeholder="0.00" />
      </div>

      <h2>Intent</h2>
      <p>
        Border color — <code>default</code> (accent) vs <code>neutral</code>{' '}
        (quiet gray). Ignored on solid.
      </p>

      <h3 class="showcase-demo-label">Default (accent)</h3>
      <div class="showcase-demo-col">
        <MoneyInput intent="default" placeholder="0.00" />
        <MoneyInput variant="singleline" intent="default" placeholder="0.00" />
      </div>

      <h3 class="showcase-demo-label">Neutral</h3>
      <div class="showcase-demo-col">
        <MoneyInput intent="neutral" placeholder="0.00" />
        <MoneyInput variant="singleline" intent="neutral" placeholder="0.00" />
      </div>

      <h2>Size</h2>
      <p>Five size steps from xs (32px) to xl (48px), height-anchored.</p>

      <h3 class="showcase-demo-label">Outline</h3>
      <SizeRow variant="outline" />

      <h3 class="showcase-demo-label">Solid</h3>
      <SizeRow variant="solid" />

      <h3 class="showcase-demo-label">Singleline</h3>
      <SizeRow variant="singleline" />

      <h2>Currency Prefix / Suffix</h2>
      <p>
        Use <code>currency</code> for a prefix symbol and <code>suffix</code> for
        a trailing unit label.
      </p>

      <h3 class="showcase-demo-label">CNY (¥ + 元)</h3>
      <div class="showcase-demo-row">
        <MoneyInput currency="¥" suffix="元" placeholder="0.00" />
      </div>

      <h3 class="showcase-demo-label">USD ($)</h3>
      <div class="showcase-demo-row">
        <MoneyInput currency="$" placeholder="0.00" />
      </div>

      <h3 class="showcase-demo-label">EUR (€)</h3>
      <div class="showcase-demo-row">
        <MoneyInput currency="€" placeholder="0.00" />
      </div>

      <h3 class="showcase-demo-label">No currency, suffix only</h3>
      <div class="showcase-demo-row">
        <MoneyInput suffix="元" placeholder="0.00" />
      </div>

      <h2>Precision</h2>

      <h3 class="showcase-demo-label">2 decimals (default)</h3>
      <div class="showcase-demo-row">
        <MoneyInput precision={2} placeholder="0.00" />
      </div>

      <h3 class="showcase-demo-label">0 decimals (integer)</h3>
      <div class="showcase-demo-row">
        <MoneyInput
          precision={0}
          placeholder="0"
          onValueChange={setIntegerValue}
        />
      </div>
      <p style="margin-top:8px;opacity:0.6;font-size:13px">
        Integer value: {integerValue() != null ? String(integerValue()) : '(none)'}
      </p>

      <h3 class="showcase-demo-label">4 decimals</h3>
      <div class="showcase-demo-row">
        <MoneyInput precision={4} placeholder="0.0000" />
      </div>

      <h2>onValueChange (Live)</h2>
      <p>
        Type a number and tab out — the raw numeric value is emitted via{' '}
        <code>onValueChange</code>.
      </p>

      <h3 class="showcase-demo-label">¥ currency</h3>
      <div class="showcase-demo-row" style="align-items:flex-start;gap:16px">
        <div style="flex:1">
          <MoneyInput
            currency="¥"
            placeholder="Enter amount..."
            onValueChange={setValue}
          />
        </div>
        <code
          style={{
            'min-width': '160px',
            padding: '8px 12px',
            background: 'var(--color-neutral-2)',
            'border-radius': 'var(--b-radius-l1-md)',
            'font-size': '13px',
            'line-height': '1.6',
            opacity: value() != null ? 1 : 0.4,
            transition: 'opacity 0.2s',
          }}
        >
          value: {value() != null ? String(value()) : '(null)'}
        </code>
      </div>

      <h2>Min / Max</h2>
      <p>Value is rejected if outside the <code>[min, max]</code> range on blur.</p>

      <h3 class="showcase-demo-label">min=100, max=99999</h3>
      <div class="showcase-demo-row">
        <MoneyInput min={100} max={99999} placeholder="100 – 99,999" />
      </div>

      <h2>Disabled</h2>

      <h3 class="showcase-demo-label">Enabled</h3>
      <div class="showcase-demo-row">
        <MoneyInput variant="outline" placeholder="Outline" />
        <MoneyInput variant="solid" placeholder="Solid" />
        <MoneyInput variant="singleline" placeholder="Singleline" />
      </div>

      <h3 class="showcase-demo-label">Disabled</h3>
      <div class="showcase-demo-row">
        <MoneyInput variant="outline" disabled placeholder="Outline" />
        <MoneyInput variant="solid" disabled placeholder="Solid" />
        <MoneyInput variant="singleline" disabled placeholder="Singleline" />
      </div>

      <h3 class="showcase-demo-label">Disabled with value</h3>
      <div class="showcase-demo-row">
        <MoneyInput variant="outline" disabled currency="¥" value={1234.56} />
      </div>
    </>
  )
}
