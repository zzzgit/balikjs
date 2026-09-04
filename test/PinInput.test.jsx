import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import { PinInput, PinInputLabel, PinInputControl, PinInputInput, PinInputHiddenInput } from '../src/PinInput/PinInput.jsx'

if (typeof CSS === 'undefined' || !CSS.escape) {
  globalThis.CSS = {
    ...(globalThis.CSS || {}),
    escape: (/** @type {string} */ s) => s.replace(/[^\w-]/g, (c) => '\\' + c.charCodeAt(0).toString(16).padStart(4, '0') + ' '),
  }
}

afterEach(cleanup)

describe('PinInput', () => {
  it('renders with default props', () => {
    render(() => (
      <PinInput>
        <PinInputLabel>OTP Code</PinInputLabel>
        <PinInputControl>
          <PinInputInput index={0} />
          <PinInputInput index={1} />
          <PinInputInput index={2} />
          <PinInputInput index={3} />
        </PinInputControl>
      </PinInput>
    ))
    const inputs = screen.getAllByRole('textbox')
    expect(inputs).toHaveLength(4)
    expect(inputs[0]).toBeTruthy()
    expect(screen.getByText('OTP Code')).toBeTruthy()
  })

  it('renders with value', () => {
    render(() => (
      <PinInput value={['1', '2', '3', '4']}>
        <PinInputControl>
          <PinInputInput index={0} />
          <PinInputInput index={1} />
          <PinInputInput index={2} />
          <PinInputInput index={3} />
        </PinInputControl>
      </PinInput>
    ))
    const inputs = screen.getAllByRole('textbox')
    expect(inputs).toHaveLength(4)
    expect(/** @type {HTMLInputElement} */ (inputs[0]).value).toBe('1')
    expect(/** @type {HTMLInputElement} */ (inputs[1]).value).toBe('2')
  })

  it('renders disabled', () => {
    render(() => (
      <PinInput disabled>
        <PinInputControl>
          <PinInputInput index={0} />
        </PinInputControl>
      </PinInput>
    ))
    const input = screen.getByRole('textbox')
    expect(/** @type {HTMLInputElement} */ (input).disabled).toBe(true)
  })

  it('renders with placeholder', () => {
    render(() => (
      <PinInput placeholder="*">
        <PinInputControl>
          <PinInputInput index={0} />
        </PinInputControl>
      </PinInput>
    ))
    const input = screen.getByRole('textbox')
    expect(input.getAttribute('placeholder')).toBe('*')
  })

  it('merges custom className', () => {
    render(() => (
      <PinInput class="custom-root">
        <PinInputControl class="custom-control">
          <PinInputInput index={0} class="custom-input" />
        </PinInputControl>
      </PinInput>
    ))
    const input = screen.getByRole('textbox')
    expect(input.className).toContain('custom-input')
  })

  it('auto-renders the hidden input for form submission', () => {
    render(() => (
      <PinInput name="otp">
        <PinInputControl>
          <PinInputInput index={0} />
        </PinInputControl>
      </PinInput>
    ))
    const hidden = document.querySelector('input[aria-hidden="true"]')
    expect(hidden).toBeTruthy()
    expect(/** @type {HTMLInputElement} */ (hidden).name).toBe('otp')
  })

  it('exposes PinInputHiddenInput as a no-op placeholder', () => {
    render(() => (
      <PinInput>
        <PinInputControl>
          <PinInputInput index={0} />
        </PinInputControl>
        <PinInputHiddenInput />
      </PinInput>
    ))
    expect(document.querySelectorAll('input[aria-hidden="true"]')).toHaveLength(1)
  })
})
