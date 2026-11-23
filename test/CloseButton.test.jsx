import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import { CloseButton } from '../src/CloseButton/CloseButton.jsx'

afterEach(cleanup)

describe('CloseButton', () => {
  it('renders plain/neutral by default', () => {
    render(() => <CloseButton />)
    const button = screen.getByRole('button', { name: 'Close' })
    expect(button.type).toBe('button')
    expect(button.className).toContain('balik-close-button')
    expect(button.className).toContain('balik-close-button--plain')
    expect(button.className).toContain('balik-close-button--neutral')
    expect(button.className).toContain('balik-close-button--md')
  })

  it('applies variant and intent', () => {
    render(() => <CloseButton variant="solid" intent="danger" />)
    const button = screen.getByRole('button', { name: 'Close' })
    expect(button.className).toContain('balik-close-button--solid')
    expect(button.className).toContain('balik-close-button--danger')
    expect(button.className).not.toContain('balik-close-button--plain')
  })

  it('applies size and rounded', () => {
    render(() => <CloseButton size="lg" rounded />)
    const button = screen.getByRole('button', { name: 'Close' })
    expect(button.className).toContain('balik-close-button--lg')
    expect(button.className.split(' ').some((c) => c.includes('rounded'))).toBe(true)
  })
})
