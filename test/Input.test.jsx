import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import { Input } from '../src/Input/Input.jsx'
import { Field } from '../src/Field/Field.jsx'
import styles from '../src/Input/Input.module.css'

afterEach(cleanup)

describe('Input', () => {
  it('renders with default props', () => {
    render(() => <Input placeholder="Enter text" />)
    const input = screen.getByPlaceholderText('Enter text')
    expect(input).toBeTruthy()
    expect(input.tagName).toBe('INPUT')

    const wrapper = input.closest('[data-part="root"]')
    expect(wrapper).toBeTruthy()
    expect(wrapper.contains(input)).toBe(true)
  })

  it('passes through native attributes', () => {
    render(() => <Input type="email" disabled placeholder="email" />)
    const input = screen.getByPlaceholderText('email')
    expect(input.type).toBe('email')
    expect(input.disabled).toBe(true)
  })

  it('merges custom className on wrapper', () => {
    render(() => <Input class="extra" placeholder="extra" />)
    const input = screen.getByPlaceholderText('extra')
    const wrapper = input.closest('[data-part="root"]')
    expect(wrapper.className).toContain('extra')
  })

  it('renders prefix', () => {
    render(() => <Input prefix="$" placeholder="amount" />)
    const input = screen.getByPlaceholderText('amount')
    const root = input.closest('[data-part="root"]')
    const affix = root.querySelector('[data-part="affix"]')
    expect(affix).toBeTruthy()
    expect(affix.textContent).toBe('$')
  })

  it('renders suffix', () => {
    render(() => <Input suffix=".00" placeholder="amount" />)
    const input = screen.getByPlaceholderText('amount')
    const root = input.closest('[data-part="root"]')
    const affix = root.querySelector('[data-part="affix"]')
    expect(affix).toBeTruthy()
    expect(affix.textContent).toBe('.00')
  })

  it('renders both prefix and suffix', () => {
    render(() => <Input prefix="$" suffix=".00" placeholder="amount" />)
    const input = screen.getByPlaceholderText('amount')
    const root = input.closest('[data-part="root"]')
    const affixes = root.querySelectorAll('[data-part="affix"]')
    expect(affixes.length).toBe(2)
    expect(affixes[0].textContent).toBe('$')
    expect(affixes[1].textContent).toBe('.00')
  })

  it('renders password toggle when type is password', () => {
    render(() => <Input type="password" placeholder="password" />)
    const input = screen.getByPlaceholderText('password')
    const root = input.closest('[data-part="root"]')
    const toggle = root.querySelector('[data-part="password-toggle"]')
    expect(toggle).toBeTruthy()
    expect(toggle.tagName).toBe('BUTTON')
  })

  it('toggles password visibility', () => {
    render(() => <Input type="password" value="secret" />)
    const input = screen.getByDisplayValue('secret')
    expect(input.type).toBe('password')

    const root = input.closest('[data-part="root"]')
    const toggle = root.querySelector('[data-part="password-toggle"]')
    toggle.click()
    expect(input.type).toBe('text')

    toggle.click()
    expect(input.type).toBe('password')
  })

  it('suffix overrides password toggle', () => {
    render(() => <Input type="password" suffix="LOCKED" placeholder="pw" />)
    const input = screen.getByPlaceholderText('pw')
    const root = input.closest('[data-part="root"]')
    expect(root.querySelector('[data-part="password-toggle"]')).toBeNull()
    expect(root.querySelector('[data-part="affix"]').textContent).toBe('LOCKED')
  })

  it('applies inputClassName to inner input', () => {
    render(() => <Input inputClassName="custom-input" placeholder="text" />)
    const input = screen.getByPlaceholderText('text')
    expect(input.className).toContain('custom-input')
  })

  it('applies invalid state from invalid prop', () => {
    render(() => <Input invalid placeholder="email" />)
    const input = screen.getByPlaceholderText('email')
    expect(input.getAttribute('aria-invalid')).toBe('true')
    expect(input.getAttribute('data-invalid')).toBe('')
    const wrapper = input.closest('[data-part="root"]')
    expect(wrapper.classList.contains(styles.invalid)).toBe(true)
  })

  it('applies default intent class (accent) by default', () => {
    render(() => <Input placeholder="email" />)
    const input = screen.getByPlaceholderText('email')
    const wrapper = input.closest('[data-part="root"]')
    expect(wrapper.classList.contains(styles.intentDefault)).toBe(true)
  })

  it('applies neutral intent class', () => {
    render(() => <Input intent="neutral" placeholder="email" />)
    const input = screen.getByPlaceholderText('email')
    const wrapper = input.closest('[data-part="root"]')
    expect(wrapper.classList.contains(styles.intentNeutral)).toBe(true)
    expect(wrapper.classList.contains(styles.intentDefault)).toBe(false)
  })

  it('coerces neutral + solid to default intent', () => {
    render(() => <Input intent="neutral" variant="solid" placeholder="email" />)
    const input = screen.getByPlaceholderText('email')
    const wrapper = input.closest('[data-part="root"]')
    expect(wrapper.classList.contains(styles.intentDefault)).toBe(true)
    expect(wrapper.classList.contains(styles.intentNeutral)).toBe(false)
  })

  it('applies invalid state from Field context', () => {
    render(() => (
      <Field label="Email" error="Invalid email">
        <Input placeholder="email" />
      </Field>
    ))
    const input = screen.getByPlaceholderText('email')
    expect(input.getAttribute('aria-invalid')).toBe('true')
    const wrapper = input.closest('[data-part="root"]')
    expect(wrapper.classList.contains(styles.invalid)).toBe(true)
  })

  it('applies disabled state from Field context', () => {
    render(() => (
      <Field label="Email" disabled>
        <Input placeholder="email" />
      </Field>
    ))
    const input = screen.getByPlaceholderText('email')
    expect(input.disabled).toBe(true)
  })
})
