import { Divider } from '../../src/Divider/Divider.jsx'
import '../../src/styles/index.css'

export function DividerShowcase() {
  return (
    <div>
      <h1>Divider </h1>
      <p>
        Horizontal or vertical separator. Uses subtle neutral border steps
        for consistent theming.
      </p>

      <h2>Horizontal (default)</h2>
      <div style="padding: 16px 0">
        <p style="margin: 0 0 12px">Content above</p>
        <Divider />
        <p style="margin: 12px 0 0">Content below</p>
      </div>

      <h2>Vertical</h2>
      <div style="display: flex; align-items: center; gap: 12px; height: 40px">
        <span>Left</span>
        <Divider orientation="vertical" />
        <span>Right</span>
      </div>

      <h2>In Card</h2>
      <div style="padding: 16px; border-radius: var(--b-radius-l3-md); background: var(--b-bg); box-shadow: var(--b-shadow-sm); max-width: 320px">
        <p style="margin: 0 0 12px">Header section</p>
        <Divider />
        <p style="margin: 12px 0 0">Footer section</p>
      </div>

      <h2>With Spacing</h2>
      <div style="padding: 16px 0">
        <p style="margin: 0">Auto spacing via <code>margin</code></p>
        <div style="margin: 12px 0">
          <Divider />
        </div>
        <p style="margin: 0">Content below with gap</p>
      </div>
    </div>
  )
}
