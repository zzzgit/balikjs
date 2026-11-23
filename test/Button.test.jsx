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

  it('variant=solid renders solid', () => {
    render(() => <Button variant="solid">Click</Button>)
    const button = screen.getByRole('button')
    expect(button.className).toContain('balik-button--solid')
    expect(button.className).not.toContain('balik-button--outline')
  })

  it('variant=plain renders plain', () => {
    render(() => <Button variant="plain">Click</Button>)
    const button = screen.getByRole('button')
    expect(button.className).toContain('balik-button--plain')
    expect(button.className).not.toContain('balik-button--outline')
    expect(button.className).not.toContain('balik-button--solid')
  })

  it('keeps neutral intent on plain', () => {
    render(() => <Button variant="plain" intent="neutral">Quiet</Button>)
    const button = screen.getByRole('button')
    expect(button.className).toContain('balik-button--plain')
    expect(button.className).toContain('balik-button--neutral')
  })

  it('intent=danger renders danger intent', () => {
    render(() => <Button intent="danger">Delete</Button>)
    const button = screen.getByRole('button')
    expect(button.className).toContain('balik-button--danger')
  })

  it('intent=neutral renders neutral intent', () => {
    render(() => <Button intent="neutral">Neutral</Button>)
    const button = screen.getByRole('button')
    expect(button.className).toContain('balik-button--neutral')
  })

  it('composes variant and intent independently', () => {
    render(() => (
      <Button variant="solid" intent="danger">
        Delete Forever
      </Button>
    ))
    const button = screen.getByRole('button')
    expect(button.className).toContain('balik-button--solid')
    expect(button.className).toContain('balik-button--danger')
  })

  it('coerces solid neutral to default', () => {
    render(() => <Button variant="solid" intent="neutral">Neutral Solid</Button>)
    const button = screen.getByRole('button')
    expect(button.className).toContain('balik-button--solid')
    expect(button.className).toContain('balik-button--default')
    expect(button.className).not.toContain('balik-button--neutral')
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
