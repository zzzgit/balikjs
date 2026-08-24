import { For } from 'solid-js'
import { Badge } from '../../src/Badge/Badge.jsx'
import '../../src/styles/index.css'

const VARIANTS = ['solid', 'surface', 'subtle', 'outline']
const INTENTS = ['neutral', 'accent', 'danger', 'success', 'warning']

export function BadgeShowcase() {
  return (
    <div>
      <h1>Badge </h1>
      <p>
        Inline status indicator. Supports solid / surface / subtle / outline
        variants, five intents, six sizes, and an optional leading dot.
      </p>

      <h2>Variant</h2>

      <For each={VARIANTS}>
        {(variant) => (
          <>
            <h3 class="showcase-demo-label">
              {variant[0].toUpperCase() + variant.slice(1)}
              {variant === 'subtle' ? ' (default)' : ''}
            </h3>
            <div style="display: flex; gap: 6px; flex-wrap: wrap">
              <For each={INTENTS}>
                {(intent) => <Badge variant={variant} intent={intent}>{intent}</Badge>}
              </For>
            </div>
          </>
        )}
      </For>

      <h2>Size</h2>
      <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center">
        <Badge size="xs">xs</Badge>
        <Badge size="sm">sm</Badge>
        <Badge size="md">md</Badge>
        <Badge size="lg">lg</Badge>
        <Badge size="xl">xl</Badge>
        <Badge size="2xl">2xl</Badge>
      </div>

      <h2>With Dot</h2>
      <div style="display: flex; gap: 8px; align-items: center">
        <Badge dot>Online</Badge>
        <Badge dot intent="danger">Error</Badge>
        <Badge dot variant="solid" intent="success">Active</Badge>
      </div>

      <h2>Inline Context</h2>
      <p>Badges work inline in text and cards.</p>
      <div style="padding: 16px; border-radius: var(--b-radius-l3-md); background: var(--b-bg); box-shadow: var(--b-shadow-sm); max-width: 320px">
        <p style="margin: 0 0 8px; display: flex; align-items: center; gap: 8px">
          <strong>Deployment v2.4.1</strong>
          <Badge size="sm" intent="success">Live</Badge>
        </p>
        <p style="margin: 0; color: var(--b-text-secondary); font-size: 13px">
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
