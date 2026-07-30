import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import { Textarea } from '../src/Textarea/Textarea.jsx'

afterEach(cleanup)

describe('Textarea', () => {
  it('renders with default props', () => {
    render(() => <Textarea placeholder="Enter text" />)
    const textarea = screen.getByPlaceholderText('Enter text')
    expect(textarea).toBeTruthy()
    expect(textarea.tagName).toBe('TEXTAREA')
    expect(textarea.className).toContain('balik-textarea')
    expect(textarea.className).toContain('balik-textarea--outline')
    expect(textarea.className).toContain('balik-textarea--md')
  })

  it('applies variant class', () => {
    render(() => <Textarea variant="solid" placeholder="solid" />)
    const textarea = screen.getByPlaceholderText('solid')
    expect(textarea.className).toContain('balik-textarea--solid')
  })

  it('applies size class', () => {
    render(() => <Textarea size="lg" placeholder="lg" />)
    const textarea = screen.getByPlaceholderText('lg')
    expect(textarea.className).toContain('balik-textarea--lg')
  })

  it('passes through native attributes', () => {
    render(() => <Textarea disabled rows={4} placeholder="disabled" />)
    const textarea = screen.getByPlaceholderText('disabled')
    expect(textarea.disabled).toBe(true)
    expect(textarea.rows).toBe(4)
  })

  it('merges custom className', () => {
    render(() => <Textarea class="extra" placeholder="extra" />)
    const textarea = screen.getByPlaceholderText('extra')
    expect(textarea.className).toContain('extra')
  })
})
