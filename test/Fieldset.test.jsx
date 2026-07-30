import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import { Fieldset } from '../src/Fieldset/Fieldset.jsx'

afterEach(cleanup)

describe('Fieldset', () => {
  it('renders children', () => {
    render(() => (
      <Fieldset>
        <div>Content</div>
      </Fieldset>
    ))
    const root = document.querySelector('.balik-fieldset')
    expect(root).toBeTruthy()
    expect(root.textContent).toContain('Content')
  })

  it('renders helper text', () => {
    render(() => (
      <Fieldset helper="Configure your preferences">
        <div>Content</div>
      </Fieldset>
    ))
    const helperText = screen.getByText('Configure your preferences')
    expect(helperText).toBeTruthy()
  })

  it('merges custom class', () => {
    render(() => (
      <Fieldset class="extra-class">
        <div>Content</div>
      </Fieldset>
    ))
    const root = document.querySelector('.balik-fieldset')
    expect(root).toBeTruthy()
    expect(root.className).toContain('extra-class')
  })

  it('wraps Ark UI Fieldset root', () => {
    render(() => (
      <Fieldset>
        <div>Content</div>
      </Fieldset>
    ))
    const root = document.querySelector('.balik-fieldset')
    expect(root.getAttribute('data-scope')).toBe('fieldset')
  })

  it('exposes Ark Fieldset as Original', () => {
    expect(Fieldset.Original).toBeTruthy()
  })
})
