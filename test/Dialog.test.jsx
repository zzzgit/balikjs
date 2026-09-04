import { describe, it, expect, afterEach, vi } from 'vitest'
import { render, screen, cleanup, fireEvent } from '@solidjs/testing-library'
import { createSignal } from 'solid-js'
import { Dialog } from '../src/Dialog/Dialog.jsx'
import dialogStyles from '../src/Dialog/Dialog.module.css'

afterEach(cleanup)

// Solid flushes effects in a microtask; portal mount + the mount-then-open
// presence two-step also use a macrotask, so give the DOM a beat to settle.
const tick = () => new Promise((r) => setTimeout(r, 0))

function SheetHarness(props = {}) {
  const [open, setOpen] = createSignal(false)
  const calls = props.calls || []
  return (
    <>
      <button type="button" data-testid="opener" onClick={() => setOpen(true)}>Open</button>
      <Dialog
        mode="sheet"
        open={open()}
        title="Sheet Title"
        backdropDismissible
        onOpen={() => calls.push('onOpen')}
        onClose={() => calls.push('onClose')}
        onCancel={() => calls.push('onCancel')}
        onConfirm={() => { calls.push('onConfirm'); if (props.confirmCloses) setOpen(false) }}
        onOpenChange={(d) => { calls.push(`onOpenChange:${d.open}`); setOpen(d.open) }}
        {...props.dialog}
      >
        <p>Sheet Body</p>
      </Dialog>
    </>
  )
}

async function openSheet(calls, opts = {}) {
  const { dialog = {}, confirmCloses = false } = opts
  render(() => <SheetHarness calls={calls} confirmCloses={confirmCloses} dialog={dialog} />)
  expect(screen.queryByRole('dialog')).toBeNull()
  fireEvent.click(screen.getByTestId('opener'))
  await tick()
}

describe('Dialog sheet mode', () => {
  it('mounts lazily and renders nothing until opened', () => {
    render(() => <SheetHarness />)
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.querySelector('[data-part="backdrop"]')).toBeNull()
  })

  it('renders sheet chrome on open and fires onOpen', async () => {
    const calls = []
    await openSheet(calls)
    const dialog = screen.getByRole('dialog')
    expect(dialog.classList.contains(dialogStyles.contentSheet)).toBe(true)
    expect(dialog.getAttribute('aria-modal')).toBe('true')
    expect(dialog.getAttribute('aria-labelledby')).toBeTruthy()
    screen.getByText('Sheet Title')
    screen.getByText('Sheet Body')
    screen.getByText('Cancel')
    screen.getByText('Confirm')
    expect(document.querySelector('[data-part="backdrop"]')).toBeTruthy()
    expect(calls).toContain('onOpen')
  })

  it('does not use the ark modal scroll-lock path (no data-state wiring from ark)', async () => {
    const calls = []
    await openSheet(calls)
    const dialog = screen.getByRole('dialog')
    expect(dialog.dataset.part).toBe('content')
    expect(dialog.getAttribute('data-state')).toBe('open')
  })

  it('Cancel fires onCancel and closes through onOpenChange', async () => {
    const calls = []
    await openSheet(calls)
    fireEvent.click(screen.getByText('Cancel'))
    await tick()
    expect(calls).toContain('onCancel')
    expect(calls).toContain('onOpenChange:false')
    expect(screen.getByRole('dialog').getAttribute('data-state')).toBe('closed')
  })

  it('Confirm fires onConfirm and does not auto-close', async () => {
    const calls = []
    await openSheet(calls)
    fireEvent.click(screen.getByText('Confirm'))
    await tick()
    expect(calls).toContain('onConfirm')
    expect(calls).not.toContain('onOpenChange:false')
    expect(screen.getByRole('dialog').getAttribute('data-state')).toBe('open')
  })

  it('a programmatic close fires onClose (not onCancel)', async () => {
    const calls = []
    await openSheet(calls, { confirmCloses: true })
    fireEvent.click(screen.getByText('Confirm'))
    await tick()
    expect(calls).toContain('onConfirm')
    expect(calls).toContain('onClose')
    expect(calls).not.toContain('onCancel')
  })

  it('backdrop tap fires an explicit cancel', async () => {
    const calls = []
    await openSheet(calls)
    fireEvent.click(document.querySelector('[data-part="backdrop"]'))
    await tick()
    expect(calls).toContain('onCancel')
    expect(calls).toContain('onOpenChange:false')
  })

  it('Escape fires an explicit cancel', async () => {
    const calls = []
    await openSheet(calls)
    fireEvent.keyDown(document, { key: 'Escape' })
    await tick()
    expect(calls).toContain('onCancel')
    expect(calls).toContain('onOpenChange:false')
  })

  it('while loading, backdrop and Escape cannot dismiss', async () => {
    const calls = []
    await openSheet(calls, { dialog: { loading: true } })
    fireEvent.click(document.querySelector('[data-part="backdrop"]'))
    fireEvent.keyDown(document, { key: 'Escape' })
    await tick()
    expect(calls).not.toContain('onCancel')
    expect(calls).not.toContain('onOpenChange:false')
    expect(screen.getByText('Cancel').disabled).toBe(true)
  })

  it('unmounts after the exit transition when unmountOnExit is set', async () => {
    const calls = []
    await openSheet(calls)
    vi.useFakeTimers()
    fireEvent.click(screen.getByText('Cancel'))
    await vi.advanceTimersByTimeAsync(0)
    expect(screen.getByRole('dialog').getAttribute('data-state')).toBe('closed')
    await vi.advanceTimersByTimeAsync(250)
    expect(screen.queryByRole('dialog')).toBeNull()
    vi.useRealTimers()
  })
})

describe('Dialog modal mode', () => {
  it('renders through the ark dialog with the centered chrome', async () => {
    const calls = []
    render(() => (
      <SheetHarness calls={calls} dialog={{ mode: 'modal' }} />
    ))
    fireEvent.click(screen.getByTestId('opener'))
    await tick()
    const dialog = screen.getByRole('dialog')
    expect(dialog.classList.contains(dialogStyles.contentModal)).toBe(true)
    expect(dialog.classList.contains(dialogStyles.contentSheet)).toBe(false)
    screen.getByText('Sheet Title')
    screen.getByText('Sheet Body')
    screen.getByText('Confirm')
    expect(calls).toContain('onOpen')
  })
})
