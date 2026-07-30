import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import { Button } from '../src/Button/Button.jsx'

afterEach(cleanup)

describe('Button', () => {
  it('renders with default props', () => {
    render(() => <Button>Hello</Button>)
    const button = screen.getByRole('button')
    expect(button).toBeTruthy()
    expect(button.textContent).toBe('Hello')
    expect(button.className).toContain('balik-button')
    expect(button.className).toContain('balik-button--outline')
    expect(button.className).toContain('balik-button--default')
    expect(button.className).toContain('balik-button--md')
  })

  it('solid=true renders solid', () => {
    render(() => <Button solid>Click</Button>)
    const button = screen.getByRole('button')
    expect(button.className).toContain('balik-button--solid')
    expect(button.className).not.toContain('balik-button--outline')
  })

  it('danger=true renders danger intent', () => {
    render(() => <Button danger>Delete</Button>)
    const button = screen.getByRole('button')
    expect(button.className).toContain('balik-button--danger')
  })

  it('composes solid and danger independently', () => {
    render(() => (
      <Button solid danger>
        Delete Forever
      </Button>
    ))
    const button = screen.getByRole('button')
    expect(button.className).toContain('balik-button--solid')
    expect(button.className).toContain('balik-button--danger')
  })

  it('applies size class', () => {
    render(() => <Button size="lg">Large</Button>)
    const button = screen.getByRole('button')
    expect(button.className).toContain('balik-button--lg')
  })

  it('passes through native attributes', () => {
    render(() => <Button type="submit" disabled>Submit</Button>)
    const button = screen.getByRole('button')
    expect(button.type).toBe('submit')
    expect(button.disabled).toBe(true)
  })

  it('merges custom className', () => {
    render(() => <Button class="extra">Extra</Button>)
    const button = screen.getByRole('button')
    expect(button.className).toContain('extra')
  })
})
