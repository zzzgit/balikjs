import { BackToTop } from '../../src/BackToTop/BackToTop.jsx'
import '../../src/styles/index.css'

export function BackToTopShowcase() {
  return (
    <div>
      <h1>BackToTop</h1>
      <p>
        A fixed button that appears after scrolling past a threshold.
        Click to smoothly scroll back to the top.
      </p>

      <h2>Demo</h2>
      <p>Scroll down this page to trigger the button (threshold = 200px).</p>
      <div style={{ 'max-height': '360px', 'overflow-y': 'auto', border: '1px solid var(--color-neutral-6)', 'border-radius': 'var(--b-radius-l2-md)', position: 'relative' }}>
        <div style={{ padding: 'var(--b-spacing-md) var(--b-spacing-lg)', 'border-bottom': '1px solid var(--color-neutral-3)', background: 'var(--color-neutral-2)' }}>
          <strong>Scrollable Container</strong>
        </div>
        <div style={{ padding: 'var(--b-spacing-md) var(--b-spacing-lg)' }}>
          <BackToTop
            target={() => {
              const el = document.querySelector('.showcase-content')
              return el
            }}
          />
          {Array.from({ length: 25 }, (_, i) => (
            <p style={{ padding: '8px 0', 'border-bottom': '1px solid var(--color-neutral-3)', color: 'var(--color-neutral-11)' }}>
              List item {i + 1} — keep scrolling down
            </p>
          ))}
        </div>
      </div>

      <h2>Custom Threshold</h2>
      <p>Show after scrolling 500px instead of the default 200px.</p>
      <div style={{ 'max-height': '280px', 'overflow-y': 'auto', border: '1px solid var(--color-neutral-6)', 'border-radius': 'var(--b-radius-l2-md)', position: 'relative' }}>
        <BackToTop threshold={500} />
        <div style={{ padding: 'var(--b-spacing-md) var(--b-spacing-lg)' }}>
          {Array.from({ length: 18 }, (_, i) => (
            <p style={{ padding: '8px 0', 'border-bottom': '1px solid var(--color-neutral-3)', color: 'var(--color-neutral-11)' }}>
              Scroll item {i + 1}
            </p>
          ))}
        </div>
      </div>

      <h2>Props</h2>
      <table class="showcase-props-table">
        <thead>
          <tr>
            <th>Prop</th>
            <th>Type</th>
            <th>Default</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>threshold</code></td>
            <td><code>number</code></td>
            <td><code>200</code></td>
            <td>Scroll distance in px before the button appears</td>
          </tr>
          <tr>
            <td><code>target</code></td>
            <td><code>() =&gt; HTMLElement</code></td>
            <td>window</td>
            <td>Custom scroll container (getter function returning the element)</td>
          </tr>
          <tr>
            <td><code>icon</code></td>
            <td><code>JSX.Element</code></td>
            <td>Chevron up SVG</td>
            <td>Custom icon</td>
          </tr>
          <tr>
            <td><code>aria-label</code></td>
            <td><code>string</code></td>
            <td>'Back to top'</td>
            <td>Accessible label</td>
          </tr>
        </tbody>
      </table>

      <h2>Usage</h2>
      <pre><code>{`import { BackToTop } from '@balik/mobile'

// Default — watches window scroll
<BackToTop />

// Custom threshold
<BackToTop threshold={400} />

// Scroll inside a container
const ref = () => document.querySelector('.my-panel')
<BackToTop target={ref} />

// Custom icon
import { ChevronUp } from 'lucide-solid'
<BackToTop icon={<ChevronUp size={22} />} />
`}</code></pre>
    </div>
  )
}
