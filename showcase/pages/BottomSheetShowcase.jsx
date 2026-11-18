import { createSignal } from 'solid-js'
import { BottomSheet } from '../../src/BottomSheet/BottomSheet.jsx'
import { Button } from '../../src/Button/Button.jsx'
import '../../src/styles/index.css'

const bodyStyle = {
  padding: '16px 24px',
}

export function BottomSheetShowcase() {
  const [openBasic, setOpenBasic] = createSignal(false)
  const [openActions, setOpenActions] = createSignal(false)
  const [openScroll, setOpenScroll] = createSignal(false)
  const [openNoDrag, setOpenNoDrag] = createSignal(false)

  return (
    <div>
      <h1>BottomSheet </h1>
      <p>
        A free-form presentation layer: backdrop + optional header (grabber and/or title) +
        content. The title lives in the header, so dragging it moves the sheet. The content
        has no padding and does not scroll — the consumer owns spacing and scrolling.
      </p>

      <h2>Basic</h2>
      <p>Pass <code>title</code> to put a draggable title in the header.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenBasic(true)}>Open BottomSheet</Button>
      </div>
      <BottomSheet open={openBasic()} onOpenChange={(d) => setOpenBasic(d.open)} title="Title">
        <div style={bodyStyle}>
          <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px', 'line-height': '1.6' }}>
            BottomSheet body content. Tap the backdrop or drag the header down to dismiss.
          </p>
        </div>
      </BottomSheet>

      <h2>With Actions</h2>
      <p>Buttons are just regular consumer content.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenActions(true)}>Open with Actions</Button>
      </div>
      <BottomSheet open={openActions()} onOpenChange={(d) => setOpenActions(d.open)} title="Confirm">
        <div style={bodyStyle}>
          <p style={{ margin: '0 0 16px', color: 'var(--color-neutral-11)', 'font-size': '14px', 'line-height': '1.6' }}>
            Are you sure you want to proceed?
          </p>
          <div style={{ display: 'flex', gap: '8px', 'justify-content': 'flex-end' }}>
            <Button size="sm" onClick={() => setOpenActions(false)}>Cancel</Button>
            <Button size="sm" variant="solid" onClick={() => setOpenActions(false)}>Confirm</Button>
          </div>
        </div>
      </BottomSheet>

      <h2>Scrollable Content</h2>
      <p>
        A scrollable section is a <code>flex: 1; min-height: 0; overflow-y: auto</code> child.
        Keep padding on an inner wrapper so the scrollbar stays at the sheet edge.
      </p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenScroll(true)}>Open Scrollable</Button>
      </div>
      <BottomSheet open={openScroll()} onOpenChange={(d) => setOpenScroll(d.open)} title="Long Content">
        <div
          style={{
            display: 'flex',
            'flex-direction': 'column',
            'flex': '1',
            'min-height': '0',
            'overflow-y': 'auto',
            '-webkit-overflow-scrolling': 'touch',
          }}
        >
          <div style={{ display: 'flex', 'flex-direction': 'column', gap: '12px', padding: '16px 24px' }}>
            {Array.from({ length: 20 }, (_, i) => (
              <div
                style={{
                  background: 'var(--color-neutral-3)',
                  padding: '12px',
                  'border-radius': '8px',
                  'font-size': '14px',
                  color: 'var(--b-fg)',
                  'flex-shrink': '0',
                }}
              >
                Item {i + 1}
              </div>
            ))}
          </div>
        </div>
      </BottomSheet>

      <h2>Without Grabber</h2>
      <p>Set <code>draggable=&#123;false&#125;</code> to hide the grabber and disable drag-to-dismiss.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenNoDrag(true)}>Open (draggable=false)</Button>
      </div>
      <BottomSheet open={openNoDrag()} onOpenChange={(d) => setOpenNoDrag(d.open)} draggable={false}>
        <div style={bodyStyle}>
          <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px', 'line-height': '1.6' }}>
            This sheet has no grabber. Dismiss via the backdrop only.
          </p>
        </div>
      </BottomSheet>
    </div>
  )
}
