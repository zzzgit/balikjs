import { Badge } from '../../src/Badge/Badge.jsx'
import '../../src/styles/index.css'

export function BadgeShowcase() {
  return (
    <div>
      <h1>Badge </h1>
      <p>
        Inline status indicator. Supports solid/outline variants, six intents,
        three sizes, and an optional leading dot.
      </p>

      <h2>Solid</h2>

      <h3 class="showcase-demo-label">sm</h3>
      <div style="display: flex; gap: 6px; flex-wrap: wrap">
        <Badge size="sm">Default</Badge>
        <Badge size="sm" intent="danger">Danger</Badge>
        <Badge size="sm" intent="success">Success</Badge>
        <Badge size="sm" intent="warning">Warning</Badge>
        <Badge size="sm" intent="info">Info</Badge>
        <Badge size="sm" intent="intent">Intent</Badge>
      </div>

      <h3 class="showcase-demo-label">md (default)</h3>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <Badge>Default</Badge>
        <Badge intent="danger">Danger</Badge>
        <Badge intent="success">Success</Badge>
        <Badge intent="warning">Warning</Badge>
        <Badge intent="info">Info</Badge>
        <Badge intent="intent">Intent</Badge>
      </div>

      <h3 class="showcase-demo-label">lg</h3>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <Badge size="lg">Default</Badge>
        <Badge size="lg" intent="danger">Danger</Badge>
        <Badge size="lg" intent="success">Success</Badge>
        <Badge size="lg" intent="warning">Warning</Badge>
        <Badge size="lg" intent="info">Info</Badge>
        <Badge size="lg" intent="intent">Intent</Badge>
      </div>

      <h2>Outline</h2>

      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <Badge solid={false}>Default</Badge>
        <Badge solid={false} intent="danger">Danger</Badge>
        <Badge solid={false} intent="success">Success</Badge>
        <Badge solid={false} intent="warning">Warning</Badge>
        <Badge solid={false} intent="info">Info</Badge>
        <Badge solid={false} intent="intent">Intent</Badge>
      </div>

      <h2>With Dot</h2>
      <div style="display: flex; gap: 8px; align-items: center">
        <Badge dot>Online</Badge>
        <Badge dot intent="danger" solid={false}>Error</Badge>
        <Badge dot intent="success">Active</Badge>
      </div>

      <h2>Inline Context</h2>
      <p>Badges work inline in text and cards.</p>
      <div style="padding: 16px; border-radius: var(--b-radius-l3-md); background: var(--b-bg); box-shadow: var(--b-shadow-sm); max-width: 320px">
        <p style="margin: 0 0 8px; display: flex; align-items: center; gap: 8px">
          <strong>Deployment v2.4.1</strong>
          <Badge size="sm" intent="success">Live</Badge>
        </p>
        <p style="margin: 0; color: var(--color-neutral-11); font-size: 13px">
          Last deployed 3 minutes ago on us-east-1.
        </p>
      </div>

      <br />
      <div style="padding: 16px; border-radius: var(--b-radius-l3-md); background: var(--b-bg); box-shadow: var(--b-shadow-sm); max-width: 320px">
        <p style="margin: 0 0 4px">Notifications <Badge intent="danger" size="sm">3</Badge></p>
      </div>
    </div>
  )
}
