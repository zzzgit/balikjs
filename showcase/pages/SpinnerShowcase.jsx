import { For } from 'solid-js'
import { Spinner } from '../../src/Spinner/Spinner.jsx'
import '../../src/styles/index.css'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl']

export function SpinnerShowcase() {
  return (
    <div>
      <h1>Spinner </h1>
      <p>Animated loading indicator. Uses <strong>Loader2</strong> from lucide-solid, same as Button's loading state.</p>

      <h2>Size</h2>
      <p>Five size steps from xs (14px) to xl (40px).</p>

      <div class="showcase-demo-row" style="align-items:center;gap:16px">
        <For each={SIZES}>
          {(size) => (
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px">
              <Spinner size={size} />
              <span style="font-size:11px;color:var(--color-disabled-fg)">{size}</span>
            </div>
          )}
        </For>
      </div>

      <h2>With Label</h2>

      <div class="showcase-demo-row" style="align-items:flex-end;gap:24px">
        <div style="display:flex;flex-direction:column;align-items:center;gap:8px">
          <Spinner size="sm" />
          <span style="font-size:12px;color:var(--color-disabled-fg)">Loading</span>
        </div>
        <div style="display:flex;flex-direction:column;align-items:center;gap:8px">
          <Spinner size="lg" />
          <span style="font-size:14px;color:var(--color-disabled-fg)">Please wait...</span>
        </div>
      </div>
    </div>
  )
}
