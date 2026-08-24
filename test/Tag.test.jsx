import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup, fireEvent } from '@solidjs/testing-library'
import { Tag } from '../src/Tag/Tag.jsx'
import styles from '../src/Tag/Tag.module.css'

afterEach(cleanup)

describe('Tag', () => {
  it('renders with default props (subtle / neutral / sm)', () => {
    render(() => <Tag>React</Tag>)
    const tag = screen.getByText('React')
    expect(tag.className).toContain('balik-tag')
    expect(tag.className).toContain('balik-tag--subtle')
    expect(tag.className).toContain('balik-tag--neutral')
    expect(tag.classList.contains(styles.subtle)).toBe(true)
  })

  it('applies variant classes', () => {
    render(() => <Tag variant="outline">A</Tag>)
    expect(screen.getByText('A').classList.contains(styles.outline)).toBe(true)
  })

  it('maps legacy info intent to accent', () => {
    render(() => <Tag intent="info">A</Tag>)
    expect(screen.getByText('A').classList.contains(styles.intentAccent)).toBe(true)
  })

  it('renders a close button when closable and fires onClose', async () => {
    let closed = false
    render(() => <Tag closable onClose={() => (closed = true)}>Vue</Tag>)
    const tag = screen.getByText('Vue')
    const close = tag.querySelector('button')
    expect(close).toBeTruthy()
    fireEvent.click(close)
    await Promise.resolve()
    expect(closed).toBe(true)
  })
})
