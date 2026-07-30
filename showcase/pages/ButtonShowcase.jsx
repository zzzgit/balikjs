import { For, createSignal } from 'solid-js'
import { Button } from '../../src/Button/Button.jsx'
import '../../src/styles/index.css'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl']

function SizeRow(props) {
  return (
    <div class="showcase-demo-row">
      <For each={SIZES}>
        {(size) => <Button size={size} {...props}>{size}</Button>}
      </For>
    </div>
  )
}

export function ButtonShowcase() {
  return (
    <>
      <h1>Button </h1>
      <p>
        A trigger for user actions. Supports <strong>Outline</strong> (default)
        and <strong>Solid</strong> roles, with <strong>Default</strong> and{' '}
        <strong>Danger</strong> intents. Height-anchored sizing via five size
        steps aligned to a 4px grid.
      </p>

      <h2>Role</h2>

      <h3 class="showcase-demo-label">Outline (Default)</h3>
      <div class="showcase-demo-row">
        <Button>Default</Button>
        <Button danger>Danger</Button>
      </div>

      <h3 class="showcase-demo-label">Solid</h3>
      <div class="showcase-demo-row">
        <Button solid>Default</Button>
        <Button solid danger>Danger</Button>
      </div>

      <h2>Size</h2>
      <p>Five size steps from xs (32px) to xl (48px), height-anchored.</p>

      <h3 class="showcase-demo-label">Outline</h3>
      <SizeRow />

      <h3 class="showcase-demo-label">Solid</h3>
      <SizeRow solid />

      <h3 class="showcase-demo-label">Solid + Danger</h3>
      <SizeRow solid danger />

      <h2>Disabled</h2>
      <p>Algorithmic derivation — tinted from intent color, not gray.</p>

      <h3 class="showcase-demo-label">Enabled</h3>
      <div class="showcase-demo-row">
        <Button>Outline Default</Button>
        <Button danger>Outline Danger</Button>
        <Button solid>Solid Default</Button>
        <Button solid danger>Solid Danger</Button>
      </div>

      <h3 class="showcase-demo-label">Disabled</h3>
      <div class="showcase-demo-row">
        <Button disabled>Outline Default</Button>
        <Button disabled danger>Outline Danger</Button>
        <Button solid disabled>Solid Default</Button>
        <Button solid disabled danger>Solid Danger</Button>
      </div>

      <h2>Loading</h2>
      <p>Spinner overlay. Underlying element is disabled while loading.</p>

      <h3 class="showcase-demo-label">Outline</h3>
      <div class="showcase-demo-row">
        <Button loading>Default</Button>
        <Button loading danger>Danger</Button>
      </div>

      <h3 class="showcase-demo-label">Solid</h3>
      <div class="showcase-demo-row">
        <Button solid loading>Default</Button>
        <Button solid loading danger>Danger</Button>
      </div>

      <h3 class="showcase-demo-label">All Sizes (Solid)</h3>
      <SizeRow solid loading />
    </>
  )
}
