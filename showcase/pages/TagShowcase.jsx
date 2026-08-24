import { For, createSignal } from 'solid-js'
import { Tag } from '../../src/Tag/Tag.jsx'
import '../../src/styles/index.css'

const VARIANTS = ['solid', 'surface', 'subtle', 'outline']
const INTENTS = ['neutral', 'accent', 'success', 'warning', 'danger']

export function TagShowcase() {
  const [tags, setTags] = createSignal(['React', 'Vue', 'Solid', 'Svelte'])

  const removeTag = (label) => {
    setTags((prev) => prev.filter((t) => t !== label))
  }

  return (
    <div>
      <h1>Tag </h1>
      <p>Small labels for categorization, filtering, or metadata.</p>

      <h2>Variant</h2>

      <For each={VARIANTS}>
        {(variant) => (
          <>
            <h3 class="showcase-demo-label">
              {variant[0].toUpperCase() + variant.slice(1)}
              {variant === 'subtle' ? ' (default)' : ''}
            </h3>
            <div class="showcase-demo-row" style="gap:8px;align-items:center;flex-wrap:wrap">
              <For each={INTENTS}>
                {(intent) => <Tag variant={variant} intent={intent}>{intent}</Tag>}
              </For>
            </div>
          </>
        )}
      </For>

      <h2>Size</h2>

      <h3 class="showcase-demo-label">Subtle — neutral intent</h3>
      <div class="showcase-demo-row" style="gap:8px;align-items:center;flex-wrap:wrap">
        <Tag size="xs">xs</Tag>
        <Tag size="sm">sm</Tag>
        <Tag size="md">md</Tag>
        <Tag size="lg">lg</Tag>
      </div>

      <h3 class="showcase-demo-label">Outline — danger intent</h3>
      <div class="showcase-demo-row" style="gap:8px;align-items:center;flex-wrap:wrap">
        <Tag size="xs" variant="outline" intent="danger">xs</Tag>
        <Tag size="sm" variant="outline" intent="danger">sm</Tag>
        <Tag size="md" variant="outline" intent="danger">md</Tag>
        <Tag size="lg" variant="outline" intent="danger">lg</Tag>
      </div>

      <h2>Closable</h2>
      <p>Tags with a close button. Click X to remove.</p>

      <div class="showcase-demo-row" style="gap:8px;align-items:center;flex-wrap:wrap">
        <For each={tags()}>
          {(label) => (
            <Tag closable onClose={() => removeTag(label)}>{label}</Tag>
          )}
        </For>
      </div>
    </div>
  )
}
