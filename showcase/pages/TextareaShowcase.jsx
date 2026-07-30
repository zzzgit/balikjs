import { For } from 'solid-js'
import { Textarea } from '../../src/Textarea/Textarea.jsx'
import '../../src/styles/index.css'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl']


function SizeRow(props) {
  return (
    <div class="showcase-demo-col">
      <For each={SIZES}>
        {(size) => (
          <Textarea size={size} {...props} placeholder={size} />
        )}
      </For>
    </div>
  )
}

export function TextareaShowcase() {
  return (
    <>
      <h1>Textarea </h1>
      <p>
        Multi-line text input. Supports <strong>Solid</strong> and{' '}
        <strong>Outline</strong> variants. Size steps control font, padding, and
        min-height. Resizable vertically.
      </p>

      <h2>Variant</h2>

      <h3 class="showcase-demo-label">Solid</h3>
      <div class="showcase-demo-row">
        <Textarea variant="solid" placeholder="Placeholder" />
      </div>

      <h3 class="showcase-demo-label">Outline</h3>
      <div class="showcase-demo-row">
        <Textarea variant="outline" placeholder="Placeholder" />
      </div>

      <h2>Size</h2>
      <p>Five size steps from xs to xl. Min-height scales proportionally.</p>

      <h3 class="showcase-demo-label">Solid</h3>
      <SizeRow variant="solid" />

      <h3 class="showcase-demo-label">Outline</h3>
      <SizeRow variant="outline" />

      <h2>Disabled</h2>
      <p>Neutral anchor tokens applied across all variants.</p>

      <h3 class="showcase-demo-label">Enabled</h3>
      <div class="showcase-demo-row">
        <Textarea variant="outline" placeholder="Outline" />
        <Textarea variant="solid" placeholder="Solid" />
      </div>

      <h3 class="showcase-demo-label">Disabled</h3>
      <div class="showcase-demo-row">
        <Textarea variant="outline" disabled placeholder="Outline" />
        <Textarea variant="solid" disabled placeholder="Solid" />
      </div>
    </>
  )
}
