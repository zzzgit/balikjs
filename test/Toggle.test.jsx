import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import { Toggle } from '../src/Toggle/Toggle.jsx'

afterEach(cleanup)

describe('Toggle', () => {
  it('renders as button', () => {
    render(() => <Toggle>Click me</Toggle>)
    const button = screen.getByRole('button')
    expect(button).toBeTruthy()
    const text = screen.getByText('Click me')
    expect(text).toBeTruthy()
  })

  it('renders with pressed', () => {
    render(() => <Toggle pressed>Pressed</Toggle>)
    const root = document.querySelector('.balik-toggle')
    expect(root).toBeTruthy()
    expect(root.getAttribute('data-pressed')).toBe('')
  })

  it('renders disabled', () => {
    render(() => <Toggle disabled>Disabled</Toggle>)
    const button = screen.getByRole('button')
    expect(button).toBeTruthy()
    expect(button.disabled).toBe(true)
  })

  it('merges custom className', () => {
    render(() => <Toggle class="extra-class">Toggle</Toggle>)
    const root = document.querySelector('.balik-toggle')
    expect(root).toBeTruthy()
    expect(root.className).toContain('extra-class')
  })
})
