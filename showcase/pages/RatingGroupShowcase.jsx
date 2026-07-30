import { createSignal, For } from 'solid-js'
import { RatingGroup, RatingGroupLabel, RatingGroupControl, RatingGroupItem } from '../../src/RatingGroup/RatingGroup.jsx'
import '../../src/styles/index.css'

export function RatingGroupShowcase() {
  const [value, setValue] = createSignal(3)
  const [basic, setBasic] = createSignal(0)
  const [withValue, setWithValue] = createSignal(4)
  const [half, setHalf] = createSignal(3.5)
  const [custom, setCustom] = createSignal(7)
  const [enabled, setEnabled] = createSignal(4)

  return (
    <div>
      <h1>RatingGroup</h1>
      <p>
        A star rating component. Supports <strong>half stars</strong>,
        <strong>disabled</strong>, <strong>readOnly</strong>, and custom{' '}
        <strong>count</strong>.
      </p>

      <h2>Default (5 stars)</h2>
      <p>Click to select a rating value.</p>
      <div class="showcase-demo-row">
        <RatingGroup value={basic()} onValueChange={(d) => setBasic(d.value)}>
          <RatingGroupLabel>Rating</RatingGroupLabel>
          <RatingGroupControl>
            <For each={[0, 1, 2, 3, 4]}>{(i) => <RatingGroupItem index={i} />}</For>
          </RatingGroupControl>
        </RatingGroup>
      </div>

      <h2>With Value</h2>
      <p>Pre-selected rating value.</p>
      <div class="showcase-demo-row">
        <RatingGroup value={withValue()} onValueChange={(d) => setWithValue(d.value)}>
          <RatingGroupLabel>Rating</RatingGroupLabel>
          <RatingGroupControl>
            <For each={[0, 1, 2, 3, 4]}>{(i) => <RatingGroupItem index={i} />}</For>
          </RatingGroupControl>
        </RatingGroup>
      </div>

      <h2>Half Stars</h2>
      <p>Allow half-star ratings for finer granularity.</p>
      <div class="showcase-demo-row">
        <RatingGroup allowHalf value={half()} onValueChange={(d) => setHalf(d.value)}>
          <RatingGroupLabel>Rating</RatingGroupLabel>
          <RatingGroupControl>
            <For each={[0, 1, 2, 3, 4]}>{(i) => <RatingGroupItem index={i} />}</For>
          </RatingGroupControl>
        </RatingGroup>
      </div>

      <h2>Custom Count (10 stars)</h2>
      <p>More rating steps for detailed feedback.</p>
      <div class="showcase-demo-row">
        <RatingGroup count={10} value={custom()} onValueChange={(d) => setCustom(d.value)}>
          <RatingGroupLabel>Rating</RatingGroupLabel>
          <RatingGroupControl>
            <For each={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]}>
              {(i) => <RatingGroupItem index={i} />}
            </For>
          </RatingGroupControl>
        </RatingGroup>
      </div>

      <h2>Disabled</h2>
      <p>Prevents interaction, commonly used for read-only display.</p>

      <h3 class="showcase-demo-label">Enabled</h3>
      <div class="showcase-demo-row">
        <RatingGroup value={enabled()} onValueChange={(d) => setEnabled(d.value)}>
          <RatingGroupControl>
            <For each={[0, 1, 2, 3, 4]}>{(i) => <RatingGroupItem index={i} />}</For>
          </RatingGroupControl>
        </RatingGroup>
      </div>

      <h3 class="showcase-demo-label">Disabled</h3>
      <div class="showcase-demo-row">
        <RatingGroup disabled value={4}>
          <RatingGroupControl>
            <For each={[0, 1, 2, 3, 4]}>{(i) => <RatingGroupItem index={i} />}</For>
          </RatingGroupControl>
        </RatingGroup>
      </div>

      <h2>Read Only</h2>
      <p>Display-only mode without click interaction.</p>
      <div class="showcase-demo-row">
        <RatingGroup readOnly value={5}>
          <RatingGroupLabel>Rating</RatingGroupLabel>
          <RatingGroupControl>
            <For each={[0, 1, 2, 3, 4]}>{(i) => <RatingGroupItem index={i} />}</For>
          </RatingGroupControl>
        </RatingGroup>
      </div>

      <h2>Controlled</h2>
      <p>Programmatic value management.</p>
      <div class="showcase-demo-col" style={{ gap: '12px' }}>
        <RatingGroup value={value()} onValueChange={(d) => setValue(d.value)}>
          <RatingGroupLabel>Controlled rating</RatingGroupLabel>
          <RatingGroupControl>
            <For each={[0, 1, 2, 3, 4]}>{(i) => <RatingGroupItem index={i} />}</For>
          </RatingGroupControl>
        </RatingGroup>
        <p style={{ 'font-size': '13px', color: 'var(--color-neutral-9)' }}>
          Current value: <strong>{value()}</strong>
        </p>
      </div>
    </div>
  )
}
