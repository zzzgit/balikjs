import { SafeArea } from '../../src/SafeArea/SafeArea.jsx'
import { Button } from '../../src/Button/Button.jsx'
import '../../src/styles/index.css'

export function SafeAreaShowcase() {
  return (
    <div>
      <h1>SafeArea</h1>
      <p>
        Adds padding for device safe areas (notch, status bar, home indicator).
        Uses CSS <code>env(safe-area-inset-*)</code>. Best viewed on a real mobile device.
      </p>

      <h2>Top SafeArea</h2>
      <p>Pushes content below the notch / status bar area.</p>
      <div style="background: var(--color-neutral-2); border: 1px solid var(--color-neutral-6); border-radius: var(--b-radius-l2-md); overflow: hidden;">
        <SafeArea position="top">
          <div style="padding: var(--b-spacing-md) var(--b-spacing-lg); border-bottom: 1px solid var(--color-neutral-6);">
            <strong>SafeArea top</strong> — content starts below the notch
          </div>
        </SafeArea>
        <div style="padding: var(--b-spacing-lg) var(--b-spacing-lg);">Main content area</div>
      </div>

      <h2>Bottom SafeArea</h2>
      <p>Adds space above the home indicator bar.</p>
      <div style="background: var(--color-neutral-2); border: 1px solid var(--color-neutral-6); border-radius: var(--b-radius-l2-md); overflow: hidden;">
        <div style="padding: var(--b-spacing-lg) var(--b-spacing-lg); border-bottom: 1px solid var(--color-neutral-6);">Main content area</div>
        <SafeArea position="bottom">
          <div style="padding: var(--b-spacing-md) var(--b-spacing-lg); display: flex; gap: var(--b-spacing-sm); justify-content: center;">
            <Button size="sm" variant="solid">Primary</Button>
            <Button size="sm" variant="outline">Cancel</Button>
          </div>
        </SafeArea>
      </div>

      <h2>Usage Note</h2>
      <p>
        On desktop browsers, <code>env(safe-area-inset-*)</code> typically resolves to 0,
        so there's no visible change. Test on a physical iPhone or Android device with a notch
        to see the actual padding effect.
      </p>
      <p>
        Wrap <code>&lt;SafeArea position="top"&gt;</code> around your top navigation bar
        to prevent content from being hidden behind the notch. Similarly, use{` `}
        <code>position="bottom"</code> for bottom bars and fixed footers.
      </p>
    </div>
  )
}
