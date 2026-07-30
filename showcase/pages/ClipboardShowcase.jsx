import { For, createSignal } from 'solid-js'
import { Clipboard } from '../../src/Clipboard/Clipboard.jsx'
import '../../src/styles/index.css'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl']

export function ClipboardShowcase() {
  const sampleValue = 'Hello from Balik Clipboard!'

  return (
    <div>
      <h1>Clipboard </h1>
      <p>
        Click to copy a value to the system clipboard. The icon changes to a
        checkmark for 2 seconds on success. Supports fallback copy for older
        browsers.
      </p>

      <h2>Size</h2>
      <p>Five size steps from xs (28px) to xl (44px).</p>

      <div class="showcase-demo-row" style="align-items:center;gap:12px">
        <For each={SIZES}>
          {(size) => (
            <div style="display:flex;flex-direction:column;align-items:center;gap:4px">
              <Clipboard size={size} value={sampleValue} />
              <span style="font-size:11px;color:var(--color-disabled-fg)">{size}</span>
            </div>
          )}
        </For>
      </div>

      <h2>Interaction</h2>
      <p>
        Tap the button below to copy. The icon will briefly switch to a checkmark.
      </p>

      <div class="showcase-demo-row" style="align-items:center;gap:12px">
        <Clipboard value={sampleValue} />
        <code
          style={{
            padding: '8px 12px',
            background: 'var(--color-neutral-2)',
            'border-radius': 'var(--b-radius-l1-md)',
            'font-size': '13px',
          }}
        >
          {sampleValue}
        </code>
      </div>
    </div>
  )
}
