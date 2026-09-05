import { describe, it, expect, afterEach } from 'vitest'
import { createSignal } from 'solid-js'
import { render, screen, cleanup, fireEvent } from '@solidjs/testing-library'
import { PhoneInput } from '../src/PhoneInput/PhoneInput.jsx'

afterEach(cleanup)

function rootOf(input) {
  return input.closest('[data-part="root"]')
}

describe('PhoneInput', () => {
  it('renders with default +63 country code prefix', () => {
    render(() => <PhoneInput />)
    const input = screen.getByRole('textbox')
    const root = rootOf(input)
    const affix = root.querySelector('[data-part="affix"]')
    expect(affix).toBeTruthy()
    expect(affix.textContent).toBe('+63')
  })

  it('falls back to the preset placeholder', () => {
    render(() => <PhoneInput />)
    expect(screen.getByPlaceholderText('9XX-XXX-XXXX')).toBeTruthy()
  })

  it('honors an explicit placeholder', () => {
    render(() => <PhoneInput placeholder="Mobile number" />)
    expect(screen.getByPlaceholderText('Mobile number')).toBeTruthy()
  })

  it('formats an initial raw value per the preset mask', () => {
    render(() => <PhoneInput value="0917123456" />)
    expect(screen.getByRole('textbox').value).toBe('091-712-3456')
  })

  it('formats +86 values with the 11-digit mask', () => {
    render(() => <PhoneInput countryCode="+86" value="13912345678" />)
    expect(screen.getByRole('textbox').value).toBe('139-1234-5678')
  })

  it('emits raw digits on input', () => {
    let emitted
    render(() => (
      <PhoneInput
        onValueChange={(v) => {
          emitted = v
        }}
      />
    ))
    const input = screen.getByRole('textbox')
    fireEvent.input(input, { target: { value: '0917-123' } })
    expect(emitted).toBe('0917123')
  })

  it('caps digits at the preset length and forwards value to the parent', () => {
    const [value, setValue] = createSignal('')
    render(() => (
      <PhoneInput
        countryCode="+63"
        value={value()}
        onValueChange={setValue}
      />
    ))
    const input = screen.getByRole('textbox')
    fireEvent.input(input, { target: { value: '091-712-3456' } })
    expect(value()).toBe('0917123456')
    fireEvent.input(input, { target: { value: '091-712-34567' } })
    expect(value()).toBe('0917123456')
  })

  it('passes through disabled', () => {
    render(() => <PhoneInput disabled />)
    expect(screen.getByRole('textbox').disabled).toBe(true)
  })
})
