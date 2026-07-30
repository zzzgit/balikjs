import { StickyHeader } from '../../src/StickyHeader/StickyHeader.jsx'
import { Button } from '../../src/Button/Button.jsx'
import '../../src/styles/index.css'

export function StickyHeaderShowcase() {
  return (
    <div>
      <h1>StickyHeader</h1>
      <p>
        A header bar that sticks to the top of the viewport when scrolling.
        Supports configurable <code>offsetTop</code> and optional <code>shadow</code>.
      </p>

      <h2>Basic</h2>
      <p>Header sticks to the top of the viewport (offsetTop = 0).</p>
      <div style="max-height: 320px; overflow-y: auto; border: 1px solid var(--color-neutral-6); border-radius: var(--b-radius-l2-md);">
        <StickyHeader shadow>
          <div style="padding: var(--b-spacing-md) var(--b-spacing-lg); display: flex; align-items: center; gap: var(--b-spacing-md);">
            <strong>Section Title</strong>
            <Button size="xs" outlined>Action</Button>
          </div>
        </StickyHeader>
        <div style="padding: var(--b-spacing-md) var(--b-spacing-lg);">
          {Array.from({ length: 12 }, (_, i) => (
            <p style="padding: 8px 0; border-bottom: 1px solid var(--color-neutral-3); color: var(--color-neutral-11);">
              List item {i + 1} — scroll to see the header stick
            </p>
          ))}
        </div>
      </div>

      <h2>With Offset</h2>
      <p>Use <code>offsetTop</code> when there's an existing fixed bar above (e.g., 48px).</p>
      <div style="max-height: 280px; overflow-y: auto; border: 1px solid var(--color-neutral-6); border-radius: var(--b-radius-l2-md); position: relative;">
        <div style="position: sticky; top: 0; z-index: calc(var(--b-z-index-dropdown) + 1); background: var(--color-accent-9); color: white; padding: 8px var(--b-spacing-lg); font-size: var(--b-font-size-sm);">
          Fixed Navigation Bar (48px)
        </div>
        <StickyHeader offsetTop={48} shadow>
          <div style="padding: var(--b-spacing-md) var(--b-spacing-lg);">
            <strong>Filter Bar (offsetTop=48)</strong>
          </div>
        </StickyHeader>
        <div style="padding: var(--b-spacing-md) var(--b-spacing-lg);">
          {Array.from({ length: 10 }, (_, i) => (
            <p style="padding: 8px 0; border-bottom: 1px solid var(--color-neutral-3); color: var(--color-neutral-11);">
              Scroll content {i + 1}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}
