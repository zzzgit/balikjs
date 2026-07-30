import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import { Field } from '../src/Field/Field.jsx'

afterEach(cleanup)

describe('Field', () => {
  it('renders with label', () => {
    render(() => (
      <Field label="Username">
        <input />
      </Field>
    ))
    const label = screen.getByText('Username')
    expect(label).toBeTruthy()
    const root = document.querySelector('.balik-field')
    expect(root).toBeTruthy()
  })

  it('renders error text and marks root invalid', () => {
    render(() => (
      <Field label="Email" error="Invalid email">
        <input />
      </Field>
    ))
    const errorText = screen.getByText('Invalid email')
    expect(errorText).toBeTruthy()
    const root = document.querySelector('.balik-field')
    expect(root).toBeTruthy()
    expect(root.getAttribute('data-invalid')).toBe('')
  })

  it('renders helper text', () => {
    render(() => (
      <Field label="Password" helper="Min 8 characters">
        <input />
      </Field>
    ))
    const helperText = screen.getByText('Min 8 characters')
    expect(helperText).toBeTruthy()
  })

  it('renders required indicator', () => {
    render(() => (
      <Field label="Name" required>
        <input />
      </Field>
    ))
    const indicator = screen.getByText('*')
    expect(indicator).toBeTruthy()
  })

  it('renders compact layout', () => {
    render(() => (
      <Field label="Email" compact>
        <input />
      </Field>
    ))
    const root = document.querySelector('.balik-field')
    expect(root).toBeTruthy()
    expect(root.classList.contains('balik-field--compact')).toBe(true)
  })

  it('wraps Ark UI Field root', () => {
    render(() => (
      <Field label="Name">
        <input />
      </Field>
    ))
    const root = document.querySelector('.balik-field')
    expect(root.getAttribute('data-scope')).toBe('field')
  })

  it('exposes Ark Field as Original', () => {
    expect(Field.Original).toBeTruthy()
  })

  it('merges custom class', () => {
    render(() => (
      <Field label="Field" class="extra-class">
        <input />
      </Field>
    ))
    const root = document.querySelector('.balik-field')
    expect(root).toBeTruthy()
    expect(root.className).toContain('extra-class')
  })
})
