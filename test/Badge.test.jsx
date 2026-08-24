import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import { Badge } from '../src/Badge/Badge.jsx'
import styles from '../src/Badge/Badge.module.css'

afterEach(cleanup)

describe('Badge', () => {
  it('renders with default props (subtle / neutral)', () => {
    render(() => <Badge>New</Badge>)
    const badge = screen.getByText('New')
    expect(badge.className).toContain('balik-badge')
    expect(badge.className).toContain('balik-badge--subtle')
    expect(badge.className).toContain('balik-badge--neutral')
    expect(badge.classList.contains(styles.subtle)).toBe(true)
    expect(badge.classList.contains(styles.intentNeutral)).toBe(true)
  })

  it('applies variant classes', () => {
    render(() => <Badge variant="solid">A</Badge>)
    expect(screen.getByText('A').classList.contains(styles.solid)).toBe(true)
  })

  it('applies intent classes', () => {
    render(() => <Badge intent="danger">A</Badge>)
    const badge = screen.getByText('A')
    expect(badge.classList.contains(styles.intentDanger)).toBe(true)
  })

  it('maps legacy intents (default/info/intent)', () => {
    render(() => <Badge intent="default">A</Badge>)
    expect(screen.getByText('A').classList.contains(styles.intentNeutral)).toBe(true)
  })

  it('renders a leading dot', () => {
    render(() => <Badge dot>Online</Badge>)
    const badge = screen.getByText('Online')
    expect(badge.querySelector('[data-part="dot"]')).toBeTruthy()
  })
})
