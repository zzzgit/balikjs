import { describe, it, expect, afterEach } from 'vitest'
import { render, cleanup } from '@solidjs/testing-library'
import {
  SignaturePad,
  SignaturePadClearTrigger,
  SignaturePadGuide,
} from '../src/SignaturePad/SignaturePad.jsx'

afterEach(cleanup)

const getLabel = () => document.querySelector('[data-part="label"]')
const getControl = () => document.querySelector('[data-part="control"]')
const getRoot = () => document.querySelector('[data-part="root"]')

describe('SignaturePad', () => {
  it('renders the default label', () => {
    render(() => <SignaturePad />)
    expect(getLabel().textContent).toBe('Signature')
  })

  it('renders a custom label', () => {
    render(() => <SignaturePad label="Please sign" />)
    expect(getLabel().textContent).toBe('Please sign')
  })

  it('renders the drawing control', () => {
    render(() => <SignaturePad />)
    const control = getControl()
    expect(control).toBeTruthy()
    expect(getRoot().style.getPropertyValue('--_sp-height')).toBe('160px')
  })

  it('applies a custom height', () => {
    render(() => <SignaturePad height={200} />)
    expect(getRoot().style.getPropertyValue('--_sp-height')).toBe('200px')
  })

  it('renders the hidden input for form submission', () => {
    render(() => <SignaturePad name="sig" />)
    const input = document.querySelector('input[type="text"]')
    expect(input).toBeTruthy()
    expect(input.getAttribute('name')).toBe('sig')
    expect(input.getAttribute('readonly')).not.toBeNull()
  })

  it('renders a clear trigger', () => {
    render(() => <SignaturePad />)
    expect(document.querySelector('[data-part="clear-trigger"]')).toBeTruthy()
  })

  it('renders the clear trigger with a custom label', () => {
    render(() => <SignaturePad clearLabel="Reset" />)
    const trigger = document.querySelector('[data-part="clear-trigger"]')
    expect(trigger.textContent).toBe('Reset')
  })

  it('lets children replace the default clear trigger', () => {
    render(() => (
      <SignaturePad>
        <SignaturePadClearTrigger>Erase</SignaturePadClearTrigger>
      </SignaturePad>
    ))
    const trigger = document.querySelector('[data-part="clear-trigger"]')
    expect(trigger.textContent).toBe('Erase')
  })

  it('renders a guide line', () => {
    render(() => (
      <SignaturePad>
        <SignaturePadGuide />
      </SignaturePad>
    ))
    expect(document.querySelector('[data-part="guide"]')).toBeTruthy()
  })

  it('merges a custom class', () => {
    render(() => <SignaturePad class="custom-root" />)
    expect(getRoot().className).toContain('custom-root')
  })
})
