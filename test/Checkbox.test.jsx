import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import { Checkbox } from '../src/Checkbox/Checkbox.jsx'

afterEach(cleanup)

describe('Checkbox', () => {
  it('renders with default props', () => {
    render(() => <Checkbox>Accept terms</Checkbox>)
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toBeTruthy()
    const label = screen.getByText('Accept terms')
    expect(label).toBeTruthy()
  })

  it('renders as unchecked by default', () => {
    render(() => <Checkbox>Label</Checkbox>)
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox.checked).toBe(false)
  })

  it('renders as checked when checked is true', () => {
    render(() => <Checkbox checked>Label</Checkbox>)
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox.checked).toBe(true)
  })

  it('renders as indeterminate', () => {
    render(() => <Checkbox checked="indeterminate">Label</Checkbox>)
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox.checked).toBe(false)
    const root = checkbox.closest('label')
    expect(root.getAttribute('data-state')).toBe('indeterminate')
  })

  it('renders disabled', () => {
    render(() => <Checkbox disabled>Label</Checkbox>)
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox.disabled).toBe(true)
  })

  it('renders with invalid state', () => {
    render(() => <Checkbox invalid>Label</Checkbox>)
    const checkbox = screen.getByRole('checkbox')
    const root = checkbox.closest('label')
    expect(root.hasAttribute('data-invalid')).toBe(true)
  })

  it('passes through required', () => {
    render(() => <Checkbox required>Label</Checkbox>)
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox.required).toBe(true)
  })

  it('merges custom className', () => {
    render(() => <Checkbox class="extra">Label</Checkbox>)
    const checkbox = screen.getByRole('checkbox')
    const root = checkbox.closest('label')
    expect(root.className).toContain('extra')
    expect(root.className).toContain('balik-checkbox')
  })

  it('renders with name and value', () => {
    render(() => <Checkbox name="agree" value="yes">Label</Checkbox>)
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox.name).toBe('agree')
    expect(checkbox.value).toBe('yes')
  })
})
