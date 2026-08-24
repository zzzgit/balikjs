import { createSignal } from 'solid-js'
import { Dialog } from '../../src/Dialog/Dialog.jsx'
import { Button } from '../../src/Button/Button.jsx'
import '../../src/styles/index.css'

export function DialogSheetShowcase() {
  const [openBasic, setOpenBasic] = createSignal(false)
  const [openAlert, setOpenAlert] = createSignal(false)
  const [openConfirm, setOpenConfirm] = createSignal(false)
  const [openDanger, setOpenDanger] = createSignal(false)
  const [openLoading, setOpenLoading] = createSignal(false)
  const [openForm, setOpenForm] = createSignal(false)
  const [openScroll, setOpenScroll] = createSignal(false)
  const [openNoButtons, setOpenNoButtons] = createSignal(false)

  return (
    <div>
      <h1>Dialog (Sheet)</h1>
      <p>
        Sheet-mode dialogs slide up from the bottom edge. Full-width, top-rounded corners,
        built-in Cancel / Confirm buttons. Default mode for <code>Dialog</code>.
      </p>

      <h2>Basic</h2>
      <p>Simplest usage: title + body text. Dismiss via backdrop tap or Cancel.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenBasic(true)}>Open Sheet</Button>
      </div>
      <Dialog
        open={openBasic()}
        onOpenChange={(d) => setOpenBasic(d.open)}
        title="Basic Sheet"
      >
        <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
          Sheet dialog body. Two buttons appear by default: Cancel and Confirm.
        </p>
      </Dialog>

      <h2>Alert (Single Button)</h2>
      <p>When <code>showCancel="false"</code>, the single Confirm button is centered.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenAlert(true)}>Show Alert</Button>
      </div>
      <Dialog
        open={openAlert()}
        onOpenChange={(d) => setOpenAlert(d.open)}
        title="Success"
        showCancel={false}
        confirmLabel="Got It"
        onConfirm={() => setOpenAlert(false)}
      >
        <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
          Your data has been saved successfully.
        </p>
      </Dialog>

      <h2>Confirmation</h2>
      <p>Standard two-button layout: Cancel on the left, Confirm on the right.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenConfirm(true)}>Delete Item</Button>
      </div>
      <Dialog
        open={openConfirm()}
        onOpenChange={(d) => setOpenConfirm(d.open)}
        title="Delete Item"
        confirmLabel="Delete"
        onConfirm={() => setOpenConfirm(false)}
      >
        <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
          Are you sure you want to delete this item? This action cannot be undone.
        </p>
      </Dialog>

      <h2>Danger</h2>
      <p>Set <code>danger</code> on the confirm button to indicate destructive actions.</p>
      <div class="showcase-demo-row">
        <Button intent="danger" onClick={() => setOpenDanger(true)}>Danger Action</Button>
      </div>
      <Dialog
        open={openDanger()}
        onOpenChange={(d) => setOpenDanger(d.open)}
        title="Irreversible Action"
        danger
        confirmLabel="Delete Forever"
        onConfirm={() => setOpenDanger(false)}
      >
        <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
          This will permanently delete all records. You will not be able to recover them.
        </p>
      </Dialog>

      <h2>Loading</h2>
      <p>Set <code>loading</code> to disable buttons and prevent dismiss during async operations.</p>
      <div class="showcase-demo-row">
        <Button
          onClick={() => {
            setOpenLoading(true)
            setTimeout(() => setOpenLoading(false), 2000)
          }}
        >
          Simulate Async
        </Button>
      </div>
      <Dialog
        open={openLoading()}
        onOpenChange={(d) => setOpenLoading(d.open)}
        title="Processing"
        loading={true}
        confirmLabel="Please wait"
      >
        <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
          An async operation is in progress. The buttons and backdrop are disabled.
        </p>
      </Dialog>

      <h2>Form</h2>
      <p>Sheet with form fields. Scroll naturally on mobile.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenForm(true)}>Open Form</Button>
      </div>
      <Dialog
        open={openForm()}
        onOpenChange={(d) => setOpenForm(d.open)}
        title="Edit Profile"
        confirmLabel="Save"
        onConfirm={() => setOpenForm(false)}
      >
        <div style={{ display: 'flex', 'flex-direction': 'column', gap: '12px' }}>
          <label style={{ display: 'flex', 'flex-direction': 'column', gap: '4px', 'font-size': '13px', color: 'var(--color-neutral-11)' }}>
            Name
            <input type="text" placeholder="Enter your name" style={inputStyle} />
          </label>
          <label style={{ display: 'flex', 'flex-direction': 'column', gap: '4px', 'font-size': '13px', color: 'var(--color-neutral-11)' }}>
            Email
            <input type="email" placeholder="Enter your email" style={inputStyle} />
          </label>
          <label style={{ display: 'flex', 'flex-direction': 'column', gap: '4px', 'font-size': '13px', color: 'var(--color-neutral-11)' }}>
            Bio
            <textarea placeholder="Tell us about yourself" rows="3" style={{ ...inputStyle, resize: 'vertical', padding: '6px 8px' }} />
          </label>
        </div>
      </Dialog>

      <h2>Scrollable Long Content</h2>
      <p>Sheet body scrolls independently when content exceeds <code>max-height: 70vh</code>.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenScroll(true)}>Long Content</Button>
      </div>
      <Dialog
        open={openScroll()}
        onOpenChange={(d) => setOpenScroll(d.open)}
        title="Scrollable Sheet"
        confirmLabel="Done"
        onConfirm={() => setOpenScroll(false)}
      >
        <div style={{ 'font-size': '14px', color: 'var(--color-neutral-11)', 'line-height': '1.6' }}>
          {Array.from({ length: 20 }, (_, i) => (
            <p style={{ margin: i === 0 ? 0 : '12px 0 0' }}>
              Item {i + 1}: This is a long paragraph to demonstrate scrolling behavior inside a sheet
              dialog. The sheet body scrolls while the header and footer remain fixed. This works
              great on mobile devices where the on-screen keyboard might be visible.
            </p>
          ))}
        </div>
      </Dialog>

      <h2>No Buttons</h2>
      <p>Hide both buttons with <code>showCancel={"{false}"} showConfirm={"{false}"}</code>. Dismiss via backdrop tap only.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenNoButtons(true)}>Open Bare Sheet</Button>
      </div>
      <Dialog
        open={openNoButtons()}
        onOpenChange={(d) => setOpenNoButtons(d.open)}
        title="Information"
        showCancel={false}
        showConfirm={false}
      >
        <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
          No action buttons. Tap the backdrop to dismiss. The sheet slides up from the bottom
          and is full-width with rounded top corners.
        </p>
      </Dialog>
    </div>
  )
}

const inputStyle = {
  height: '32px',
  padding: '0 8px',
  border: '1px solid var(--color-neutral-7)',
  'border-radius': '6px',
  'font-size': '14px',
  'font-family': 'inherit',
  background: 'var(--b-bg)',
  color: 'var(--b-fg)',
}
