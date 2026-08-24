import { For, createSignal } from 'solid-js'
import { Input } from '../../src/Input/Input.jsx'
import '../../src/styles/index.css'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl']


function SizeRow(props) {
  return (
    <div class="showcase-demo-col">
      <For each={SIZES}>
        {(size) => (
          <Input size={size} {...props} placeholder={size} />
        )}
      </For>
    </div>
  )
}

export function InputShowcase() {
  const [password, setPassword] = createSignal('secret123')

  return (
    <>
      <h1>Input</h1>
      <p>
        Text input field. Supports <strong>Solid</strong>, <strong>Outline</strong>,
        and <strong>Singleline</strong> variants. Height-anchored sizing via five
        size steps aligned to a 4px grid.
      </p>

      <h2>Variant</h2>

      <h3 class="showcase-demo-label">Solid</h3>
      <div class="showcase-demo-row">
        <Input variant="solid" placeholder="Placeholder" />
      </div>

      <h3 class="showcase-demo-label">Outline</h3>
      <div class="showcase-demo-row">
        <Input variant="outline" placeholder="Placeholder" />
      </div>

      <h3 class="showcase-demo-label">Singleline</h3>
      <div class="showcase-demo-row">
        <Input variant="singleline" placeholder="Placeholder" />
      </div>

      <h2>Intent</h2>
      <p>Border color — <code>default</code> (accent) vs <code>neutral</code> (quiet gray). Ignored on solid.</p>

      <h3 class="showcase-demo-label">Default (accent)</h3>
      <div class="showcase-demo-col">
        <Input intent="default" placeholder="Placeholder" />
        <Input variant="singleline" intent="default" placeholder="Placeholder" />
      </div>

      <h3 class="showcase-demo-label">Neutral</h3>
      <div class="showcase-demo-col">
        <Input intent="neutral" placeholder="Placeholder" />
        <Input variant="singleline" intent="neutral" placeholder="Placeholder" />
      </div>

      <h2>Size</h2>
      <p>Five size steps from xs (32px) to xl (48px), height-anchored.</p>

      <h3 class="showcase-demo-label">Solid</h3>
      <SizeRow variant="solid" />

      <h3 class="showcase-demo-label">Outline</h3>
      <SizeRow variant="outline" />

      <h3 class="showcase-demo-label">Singleline</h3>
      <SizeRow variant="singleline" />

      <h2>Prefix / Suffix</h2>
      <p>Input fields with text or icon content before or after the input area.</p>

      <h3 class="showcase-demo-label">Text Affixes</h3>
      <div class="showcase-demo-col">
        <Input prefix="$" suffix=".00" placeholder="Amount" />
        <Input prefix="https://" placeholder="Website" />
        <Input suffix="@example.com" placeholder="Username" />
      </div>

      <h3 class="showcase-demo-label">Prefix + Suffix (Disabled)</h3>
      <div class="showcase-demo-col">
        <Input prefix="$" suffix=".00" disabled value="99.99" />
      </div>

      <h2>Password</h2>
      <p>When <code>type="password"</code>, a built-in show/hide toggle is shown in the suffix slot.</p>

      <h3 class="showcase-demo-label">Password with toggle</h3>
      <div class="showcase-demo-row">
        <Input type="password" placeholder="Enter password" />
        <Input
          type="password"
          value={password()}
          onInput={(e) => setPassword(e.currentTarget.value)}
        />
      </div>

      <h3 class="showcase-demo-label">Password with custom suffix (no toggle)</h3>
      <div class="showcase-demo-row">
        <Input type="password" suffix="🔒" placeholder="Enter password" />
      </div>

      <h2>Disabled</h2>
      <p>Neutral anchor tokens applied across all variants.</p>

      <h3 class="showcase-demo-label">Enabled</h3>
      <div class="showcase-demo-row">
        <Input variant="outline" placeholder="Outline" />
        <Input variant="solid" placeholder="Solid" />
        <Input variant="singleline" placeholder="Singleline" />
      </div>

      <h3 class="showcase-demo-label">Disabled</h3>
      <div class="showcase-demo-row">
        <Input variant="outline" disabled placeholder="Outline" />
        <Input variant="solid" disabled placeholder="Solid" />
        <Input variant="singleline" disabled placeholder="Singleline" />
      </div>
    </>
  )
}
