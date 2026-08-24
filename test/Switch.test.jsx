import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import { Switch } from '../src/Switch/Switch.jsx'
import styles from '../src/Switch/Switch.module.css'

afterEach(cleanup)

describe('Switch', () => {
  it('renders with default props', () => {
    render(() => <Switch>Enable</Switch>)
    const root = screen.getByText('Enable').closest('label')
    expect(root).toBeTruthy()
    const input = root.querySelector('input[type="checkbox"]')
    expect(input.checked).toBe(false)
  })

  it('renders checked with checked', () => {
    render(() => <Switch checked>Enabled</Switch>)
    const input = screen.getByRole('checkbox')
    expect(input.checked).toBe(true)
  })

  it('renders disabled', () => {
    render(() => <Switch disabled>Label</Switch>)
    const input = screen.getByRole('checkbox')
    expect(input.disabled).toBe(true)
  })

  it('renders with invalid state', () => {
    render(() => <Switch invalid>Label</Switch>)
    const input = screen.getByRole('checkbox')
    const root = input.closest('label')
    expect(root.hasAttribute('data-invalid')).toBe(true)
  })

  it('applies default intent by default', () => {
    render(() => <Switch>Label</Switch>)
    const root = screen.getByRole('checkbox').closest('label')
    expect(root.className).toContain('balik-switch--default')
  })

  it('applies danger intent', () => {
    render(() => <Switch intent="danger">Label</Switch>)
    const root = screen.getByRole('checkbox').closest('label')
    expect(root.classList.contains(styles.intentDanger)).toBe(true)
  })

  it('rejects neutral intent (removed — track is on/off)', () => {
    render(() => <Switch intent="neutral">Label</Switch>)
    const root = screen.getByRole('checkbox').closest('label')
    expect(root.classList.contains(styles.intentDanger)).toBe(false)
  })

  it('renders without label', () => {
    render(() => <Switch />)
    const input = screen.getByRole('checkbox')
    expect(input).toBeTruthy()
  })

  it('merges custom className', () => {
    render(() => <Switch class="extra">Label</Switch>)
    const input = screen.getByRole('checkbox')
    const root = input.closest('label')
    expect(root.className).toContain('extra')
    expect(root.className).toContain('balik-switch')
  })

  it('renders with name attribute', () => {
    render(() => <Switch name="notifications">Label</Switch>)
    const input = screen.getByRole('checkbox')
    expect(input.name).toBe('notifications')
  })

  it('passes through required', () => {
    render(() => <Switch required>Label</Switch>)
    const input = screen.getByRole('checkbox')
    expect(input.required).toBe(true)
  })

  it('exposes Ark UI under Switch.Original', () => {
    expect(Switch.Original).toBeTruthy()
    expect(Switch.Original.Root).toBeTruthy()
    expect(Switch.Original.Control).toBeTruthy()
    expect(Switch.Original.Thumb).toBeTruthy()
    expect(Switch.Original.Label).toBeTruthy()
  })
})
