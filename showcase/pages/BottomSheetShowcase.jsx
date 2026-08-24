import { createSignal } from 'solid-js'
import { BottomSheet } from '../../src/BottomSheet/BottomSheet.jsx'
import { Button } from '../../src/Button/Button.jsx'
import '../../src/styles/index.css'

const sheetTitleStyle = {
  'font-size': 'var(--b-text-title-size)',
  'font-weight': 'var(--b-text-title-weight)',
  'line-height': 'var(--b-text-title-line-height)',
  color: 'var(--b-fg)',
  margin: '0',
  'text-align': 'center',
}

const sheetHeaderStyle = {
  display: 'flex',
  'align-items': 'center',
  'justify-content': 'center',
  padding: '16px 0',
  'border-bottom': '1px solid var(--color-neutral-6)',
  'flex-shrink': '0',
}

const bodyStyle = {
  padding: '16px 0',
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
        A free-form presentation layer: backdrop + optional grabber + content. The content
        has no vertical padding and does not scroll — the consumer owns spacing and scrolling.
      </p>

      <h2>Basic</h2>
      <p>Consumer-owned header and body spacing.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenBasic(true)}>Open BottomSheet</Button>
      </div>
      <BottomSheet open={openBasic()} onOpenChange={(d) => setOpenBasic(d.open)}>
        <div style={sheetHeaderStyle}>
          <h2 style={sheetTitleStyle}>Title</h2>
        </div>
        <div style={bodyStyle}>
          <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px', 'line-height': '1.6' }}>
            BottomSheet body content. Tap the backdrop or drag the grabber down to dismiss.
          </p>
        </div>
      </BottomSheet>

      <h2>With Actions</h2>
      <p>Buttons are just regular consumer content.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenActions(true)}>Open with Actions</Button>
      </div>
      <BottomSheet open={openActions()} onOpenChange={(d) => setOpenActions(d.open)}>
        <div style={sheetHeaderStyle}>
          <h2 style={sheetTitleStyle}>Confirm</h2>
        </div>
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
      </p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenScroll(true)}>Open Scrollable</Button>
      </div>
      <BottomSheet open={openScroll()} onOpenChange={(d) => setOpenScroll(d.open)}>
        <div style={sheetHeaderStyle}>
          <h2 style={sheetTitleStyle}>Long Content</h2>
        </div>
        <div
          style={{
            display: 'flex',
            'flex-direction': 'column',
            'flex': '1',
            'min-height': '0',
            'overflow-y': 'auto',
            gap: '12px',
            padding: '16px 0',
            '-webkit-overflow-scrolling': 'touch',
          }}
        >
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
