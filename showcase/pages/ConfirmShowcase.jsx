import { createSignal } from 'solid-js'
import { Confirm, confirm } from '../../src/Confirm/Confirm.jsx'
import { Button } from '../../src/Button/Button.jsx'
import { toast } from '../../src/Toast/Toast.jsx'
import '../../src/styles/index.css'

export function ConfirmShowcase() {
  const [openBasic, setOpenBasic] = createSignal(false)
  const [openDanger, setOpenDanger] = createSignal(false)
  const [openCustom, setOpenCustom] = createSignal(false)
  const [openLoading, setOpenLoading] = createSignal(false)
  const [openChain1, setOpenChain1] = createSignal(false)
  const [openChain2, setOpenChain2] = createSignal(false)
  const [openModal, setOpenModal] = createSignal(false)

  const [loading, setLoading] = createSignal(false)

  return (
    <div>
      <h1>Confirm</h1>
      <p>
        A simplified <code>Dialog</code> with Cancel + Confirm action buttons.
        Sheet mode is the default. Use <code>danger</code> for destructive actions.
        Confirm shows a default <strong>Confirm</strong> title in the header —
        override it via the <code>title</code> prop, put the message in <code>children</code>.
      </p>

      <h2>Basic</h2>
      <p>Minimal usage with default button labels.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenBasic(true)}>Open Confirm</Button>
      </div>
      <Confirm
        open={openBasic()}
        onOpenChange={(d) => setOpenBasic(d.open)}
        onConfirm={() => setOpenBasic(false)}
      >
        <p style={{ margin: '0 0 8px', color: 'var(--color-neutral-11)', 'font-size': '13px' }}>
          Do you want to save the changes you made?
        </p>
        <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '13px' }}>
          Your changes include 3 modified files and 2 new items.
        </p>
      </Confirm>

      <h2>Danger</h2>
      <p>Destructive actions with red confirm button.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenDanger(true)}>Delete Item</Button>
      </div>
      <Confirm
        open={openDanger()}
        onOpenChange={(d) => setOpenDanger(d.open)}
        danger
        confirmLabel="Delete"
        onConfirm={() => setOpenDanger(false)}
      >
        <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
          Are you sure you want to delete this item? This action cannot be undone.
        </p>
      </Confirm>

      <h2>Custom Labels</h2>
      <p>Override the title and button text via <code>title</code>, <code>confirmLabel</code>, and <code>cancelLabel</code>.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenCustom(true)}>Discard Draft</Button>
      </div>
      <Confirm
        open={openCustom()}
        onOpenChange={(d) => setOpenCustom(d.open)}
        title="Discard Draft?"
        confirmLabel="Discard"
        cancelLabel="Keep Editing"
        onConfirm={() => setOpenCustom(false)}
      >
        <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
          You have unsaved changes. Do you want to discard this draft?
        </p>
      </Confirm>

      <h2>Loading</h2>
      <p>Show loading spinner on confirm button, simulating an async operation.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenLoading(true)}>Submit with Loading</Button>
      </div>
      <Confirm
        open={openLoading()}
        onOpenChange={(d) => setOpenLoading(d.open)}
        confirmLabel="Publish"
        loading={loading()}
        onConfirm={() => {
          setLoading(true)
          setTimeout(() => {
            setLoading(false)
            setOpenLoading(false)
          }, 1500)
        }}
      >
        <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
          Are you ready to publish this post?
        </p>
      </Confirm>

      <h2>Chain Confirm</h2>
      <p>Double confirmation flow — first confirm triggers a second confirm before executing the action.</p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenChain1(true)}>Delete All Data</Button>
      </div>
      <Confirm
        open={openChain1()}
        onOpenChange={(d) => setOpenChain1(d.open)}
        danger
        confirmLabel="Continue"
        onConfirm={() => {
          setOpenChain1(false)
          setTimeout(() => setOpenChain2(true), 300)
        }}
      >
        <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
          Are you sure you want to permanently delete all data? This will remove every record.
        </p>
      </Confirm>
      <Confirm
        open={openChain2()}
        onOpenChange={(d) => setOpenChain2(d.open)}
        danger
        confirmLabel="Delete Everything"
        onConfirm={() => setOpenChain2(false)}
      >
        <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
          This action cannot be undone. All your data will be permanently deleted.
        </p>
      </Confirm>

      <h2>Modal Mode</h2>
      <p>
        Set <code>mode="modal"</code> for a centered confirmation dialog.
      </p>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenModal(true)}>Modal Confirm</Button>
      </div>
      <Confirm
        mode="modal"
        open={openModal()}
        onOpenChange={(d) => setOpenModal(d.open)}
        danger
        confirmLabel="Delete"
        onConfirm={() => setOpenModal(false)}
      >
        <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
          This item will be permanently deleted.
        </p>
      </Confirm>

      <h2>Imperative</h2>
      <p>
        Call <code>confirm(options)</code> from anywhere — no signal wiring needed.
        Returns a promise that <strong>resolves</strong> on confirm and <strong>rejects</strong> on cancel.
      </p>

      <h3 class="showcase-demo-label">Simple Confirm / Cancel</h3>
      <div class="showcase-demo-row">
        <Button
          onClick={async () => {
            try {
              await confirm({
                children: (
                  <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
                    Are you sure you want to log out?
                  </p>
                ),
              })
              toast({ intent: 'success', title: 'You confirmed log out.' })
            } catch (err) {
              if (err.code === 'CANCEL') toast({ intent: 'info', title: 'You cancelled log out.' })
            }
          }}
        >
          Log Out
        </Button>
      </div>

      <h3 class="showcase-demo-label">Danger + Custom Text</h3>
      <div class="showcase-demo-row">
        <Button
          onClick={async () => {
            try {
              await confirm({
                confirmLabel: 'Delete',
                danger: true,
                children: (
                  <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
                    Are you sure you want to delete this account? This action cannot be undone.
                  </p>
                ),
              })
              toast({ intent: 'success', title: 'Account deleted.' })
            } catch (err) {
              if (err.code === 'CANCEL') toast({ intent: 'info', title: 'Deletion cancelled.' })
            }
          }}
        >
          Delete Account
        </Button>
      </div>

      <h3 class="showcase-demo-label">Single Button (no cancel)</h3>
      <div class="showcase-demo-row">
        <Button
          onClick={async () => {
            try {
              await confirm({
                confirmLabel: 'Got It',
                noCancel: true,
                children: (
                  <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
                    Your changes have been saved successfully.
                  </p>
                ),
              })
              toast({ intent: 'success', title: 'Acknowledged.' })
            } catch (err) {
              if (err.code === 'CANCEL') toast({ intent: 'info', title: 'Dismissed.' })
            }
          }}
        >
          Show Notice
        </Button>
      </div>

      <h3 class="showcase-demo-label">Modal Mode</h3>
      <div class="showcase-demo-row">
        <Button
          onClick={async () => {
            try {
              await confirm({
                mode: 'modal',
                confirmLabel: 'Delete',
                danger: true,
                children: (
                  <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
                    This item will be permanently deleted.
                  </p>
                ),
              })
              toast({ intent: 'success', title: 'Item deleted.' })
            } catch (err) {
              if (err.code === 'CANCEL') toast({ intent: 'info', title: 'Deletion cancelled.' })
            }
          }}
        >
          Delete (Modal)
        </Button>
      </div>
    </div>
  )
}
