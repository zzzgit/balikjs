import { For, createSignal } from 'solid-js'
import { SearchInput } from '../../src/SearchInput/SearchInput.jsx'
import '../../src/styles/index.css'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl']

function SizeRow(props) {
  return (
    <div class="showcase-demo-col">
      <For each={SIZES}>
        {(size) => (
          <SearchInput size={size} {...props} placeholder={size} />
        )}
      </For>
    </div>
  )
}

export function SearchInputShowcase() {
  const [debounceKeyword, setDebounceKeyword] = createSignal('')
  const [immediateKeyword, setImmediateKeyword] = createSignal('')

  return (
    <>
      <h1>SearchInput </h1>
      <p>
        Search input with a leading search icon, debounced keyword-change
        callback, and variant/size parity with <strong>Input</strong>.
      </p>

      <h2>Variant</h2>

      <h3 class="showcase-demo-label">Solid</h3>
      <div class="showcase-demo-row">
        <SearchInput variant="solid" placeholder="Search..." />
      </div>

      <h3 class="showcase-demo-label">Outline</h3>
      <div class="showcase-demo-row">
        <SearchInput variant="outline" placeholder="Search..." />
      </div>

      <h3 class="showcase-demo-label">Singleline</h3>
      <div class="showcase-demo-row">
        <SearchInput variant="singleline" placeholder="Search..." />
      </div>

      <h2>Size</h2>
      <p>Five size steps from xs (32px) to xl (48px), height-anchored.</p>

      <h3 class="showcase-demo-label">Outline</h3>
      <SizeRow variant="outline" />

      <h3 class="showcase-demo-label">Solid</h3>
      <SizeRow variant="solid" />

      <h3 class="showcase-demo-label">Singleline</h3>
      <SizeRow variant="singleline" />

      <h2>Debounce (onKeywordChange)</h2>
      <p>
        Type something below — the callback fires after a configurable delay
        (default 300 ms). The immediate input value and the debounced keyword
        are shown separately.
      </p>

      <h3 class="showcase-demo-label">Default (300 ms)</h3>
      <div class="showcase-demo-row" style="align-items:flex-start;gap:16px">
        <div style="flex:1">
          <SearchInput
            placeholder="Type to search..."
            onKeywordChange={setDebounceKeyword}
          />
        </div>
        <code
          style={{
            'min-width': '200px',
            padding: '8px 12px',
            background: 'var(--color-neutral-2)',
            'border-radius': 'var(--b-radius-l1-md)',
            'font-size': '13px',
            'line-height': '1.6',
            opacity: debounceKeyword() ? 1 : 0.4,
            transition: 'opacity 0.2s',
          }}
        >
          keyword: "{debounceKeyword() || '(waiting…)'}"
        </code>
      </div>

      <h3 class="showcase-demo-label">Slow (1000 ms)</h3>
      <div class="showcase-demo-row" style="align-items:flex-start;gap:16px">
        <div style="flex:1">
          <SearchInput
            debounce={1000}
            placeholder="1-second debounce…"
            onKeywordChange={setImmediateKeyword}
          />
        </div>
        <code
          style={{
            'min-width': '200px',
            padding: '8px 12px',
            background: 'var(--color-neutral-2)',
            'border-radius': 'var(--b-radius-l1-md)',
            'font-size': '13px',
            'line-height': '1.6',
            opacity: immediateKeyword() ? 1 : 0.4,
            transition: 'opacity 0.2s',
          }}
        >
          keyword: "{immediateKeyword() || '(waiting…)'}"
        </code>
      </div>

      <h2>Disabled</h2>

      <h3 class="showcase-demo-label">Enabled</h3>
      <div class="showcase-demo-row">
        <SearchInput variant="outline" placeholder="Outline" />
        <SearchInput variant="solid" placeholder="Solid" />
        <SearchInput variant="singleline" placeholder="Singleline" />
      </div>

      <h3 class="showcase-demo-label">Disabled</h3>
      <div class="showcase-demo-row">
        <SearchInput variant="outline" disabled placeholder="Outline" />
        <SearchInput variant="solid" disabled placeholder="Solid" />
        <SearchInput variant="singleline" disabled placeholder="Singleline" />
      </div>
    </>
  )
}
