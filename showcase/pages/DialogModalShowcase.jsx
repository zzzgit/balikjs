import { createSignal } from 'solid-js'
import { Dialog } from '../../src/Dialog/Dialog.jsx'
import { Button } from '../../src/Button/Button.jsx'
import '../../src/styles/index.css'

export function DialogModalShowcase() {
  const [openBasic, setOpenBasic] = createSignal(false)
  const [openCloseable, setOpenCloseable] = createSignal(false)
  const [openAlert, setOpenAlert] = createSignal(false)
  const [openConfirm, setOpenConfirm] = createSignal(false)
  const [openDanger, setOpenDanger] = createSignal(false)
  const [openLoading, setOpenLoading] = createSignal(false)
  const [openForm, setOpenForm] = createSignal(false)
  const [openNoButtons, setOpenNoButtons] = createSignal(false)

  return (
    <div>
      <h1>Dialog (Modal)</h1>
      <p>
        Modal-mode dialogs appear as a centered overlay with backdrop blur and a close × button.
        Use <code>mode="modal"</code>. Supports focus trap, Escape-to-close, and backdrop dismiss.
      </p>

      <h2>Basic</h2>
      <p>Default modal with title, body, and close × button.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenBasic(true)}>Open Modal</Button>
      </div>
      <Dialog
        mode="modal"
        open={openBasic()}
        onOpenChange={(d) => setOpenBasic(d.open)}
        title="Modal Dialog"
        showCancel={false}
        showConfirm={false}
      >
        <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
          A centered modal dialog with backdrop blur. Press Escape, click the × button,
          or tap the backdrop to dismiss.
        </p>
      </Dialog>

      <h2>Closeable Control</h2>
      <p>Set <code>closeable={"{false}"}</code> to hide the × button. Still dismissible via Escape and backdrop.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenCloseable(true)}>Non-closeable Modal</Button>
      </div>
      <Dialog
        mode="modal"
        open={openCloseable()}
        onOpenChange={(d) => setOpenCloseable(d.open)}
        title="No × Button"
        closeable={false}
        showCancel={false}
        showConfirm={false}
      >
        <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
          The × button is hidden. Press Escape or click the backdrop to close.
        </p>
      </Dialog>

      <h2>Alert (Single Button)</h2>
      <p>Single centered Confirm button when <code>showCancel="false"</code>.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenAlert(true)}>Show Alert</Button>
      </div>
      <Dialog
        mode="modal"
        open={openAlert()}
        onOpenChange={(d) => setOpenAlert(d.open)}
        title="Account Created"
        showCancel={false}
        confirmLabel="Got It"
        onConfirm={() => setOpenAlert(false)}
      >
        <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
          Your account has been created successfully. You can now sign in.
        </p>
      </Dialog>

      <h2>Confirmation</h2>
      <p>Two buttons: Cancel (left) + Confirm (right), with <code>description</code>.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenConfirm(true)}>Delete Item</Button>
      </div>
      <Dialog
        mode="modal"
        open={openConfirm()}
        onOpenChange={(d) => setOpenConfirm(d.open)}
        title="Delete Item"
        description="This action cannot be undone. The item will be permanently removed."
        confirmLabel="Delete"
        onConfirm={() => setOpenConfirm(false)}
      >
      </Dialog>

      <h2>Danger</h2>
      <p>Set <code>danger</code> to style the Confirm button red.</p>
      <div class="showcase-demo-row">
        <Button intent="danger" onClick={() => setOpenDanger(true)}>Danger Modal</Button>
      </div>
      <Dialog
        mode="modal"
        open={openDanger()}
        onOpenChange={(d) => setOpenDanger(d.open)}
        title="Delete All Data"
        description="This is irreversible. All data will be permanently deleted."
        danger
        confirmLabel="Delete Forever"
        onConfirm={() => setOpenDanger(false)}
      >
      </Dialog>

      <h2>Loading</h2>
      <p><code>loading</code> disables buttons and prevents dismiss. The × button also hides.</p>
      <div class="showcase-demo-row">
        <Button
          onClick={() => {
            setOpenLoading(true)
            setTimeout(() => setOpenLoading(false), 2000)
          }}
        >
          Simulate Async (2s)
        </Button>
      </div>
      <Dialog
        mode="modal"
        open={openLoading()}
        onOpenChange={(d) => setOpenLoading(d.open)}
        title="Processing"
        description="Please wait while we process your request."
        loading={true}
        confirmLabel="Processing…"
      >
      </Dialog>

      <h2>Form</h2>
      <p>Modal with form fields. Body scrolls if content exceeds max-height.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenForm(true)}>Open Form Modal</Button>
      </div>
      <Dialog
        mode="modal"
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
            Role
            <select style={{ ...inputStyle, height: '32px' }}>
              <option>Developer</option>
              <option>Designer</option>
              <option>Manager</option>
            </select>
          </label>
        </div>
      </Dialog>

      <h2>No Buttons (Escape Hatch)</h2>
      <p>Hide all buttons. Only ×, Escape, and backdrop close the dialog. Add your own button in <code>children</code>.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenNoButtons(true)}>Open Bare Modal</Button>
      </div>
      <Dialog
        mode="modal"
        open={openNoButtons()}
        onOpenChange={(d) => setOpenNoButtons(d.open)}
        title="Custom Actions"
        showCancel={false}
        showConfirm={false}
      >
        <p style={{ margin: '0 0 12px', color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
          Add your own buttons in the modal body. Use <code>Dialog.Original</code> for full Ark UI
          part composition when you need complete control.
        </p>
        <div style={{ display: 'flex', gap: '8px', 'justify-content': 'flex-end' }}>
          <Button size="sm" onClick={() => setOpenNoButtons(false)}>Maybe Later</Button>
          <Button size="sm" variant="solid" onClick={() => setOpenNoButtons(false)}>Continue</Button>
        </div>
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
