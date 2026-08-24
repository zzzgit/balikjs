import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import { ToggleGroup, ToggleGroupItem } from '../src/ToggleGroup/ToggleGroup.jsx'
import styles from '../src/ToggleGroup/ToggleGroup.module.css'

afterEach(cleanup)

describe('ToggleGroup', () => {
  it('renders root and items', () => {
    render(() => (
      <ToggleGroup>
        <ToggleGroupItem value="a">A</ToggleGroupItem>
        <ToggleGroupItem value="b">B</ToggleGroupItem>
      </ToggleGroup>
    ))
    expect(screen.getByText('A')).toBeTruthy()
    expect(screen.getByText('B')).toBeTruthy()
  })

  it('applies intent class', () => {
    render(() => (
      <ToggleGroup intent="neutral">
        <ToggleGroupItem value="a">A</ToggleGroupItem>
      </ToggleGroup>
    ))
    const root = screen.getByText('A').parentElement
    expect(root.classList.contains(styles.intentNeutral)).toBe(true)
  })

  it('default intent maps to accent', () => {
    render(() => (
      <ToggleGroup>
        <ToggleGroupItem value="a">A</ToggleGroupItem>
      </ToggleGroup>
    ))
    const root = screen.getByText('A').parentElement
    expect(root.classList.contains(styles.intentAccent)).toBe(true)
  })

  it('applies invalid state', () => {
    render(() => (
      <ToggleGroup invalid>
        <ToggleGroupItem value="a">A</ToggleGroupItem>
      </ToggleGroup>
    ))
    const root = screen.getByText('A').parentElement
    expect(root.classList.contains(styles.invalid)).toBe(true)
    expect(root.getAttribute('aria-invalid')).toBe('true')
  })
})
