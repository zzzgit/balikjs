import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import {
  RatingGroup,
  RatingGroupLabel,
  RatingGroupControl,
  RatingGroupItem,
  RatingGroupHiddenInput,
} from '../src/RatingGroup/RatingGroup.jsx'

afterEach(cleanup)

describe('RatingGroup', () => {
  it('renders with default count (5 stars)', () => {
    render(() => (
      <RatingGroup>
        <RatingGroupLabel>Rating</RatingGroupLabel>
        <RatingGroupControl>
          <RatingGroupItem index={0} />
          <RatingGroupItem index={1} />
          <RatingGroupItem index={2} />
          <RatingGroupItem index={3} />
          <RatingGroupItem index={4} />
        </RatingGroupControl>
      </RatingGroup>
    ))
    expect(screen.getByText('Rating')).toBeTruthy()
    const svgs = document.querySelectorAll('svg')
    expect(svgs.length).toBeGreaterThanOrEqual(5)
  })

  it('renders with value', () => {
    render(() => (
      <RatingGroup value={3}>
        <RatingGroupControl>
          <RatingGroupItem index={0} />
          <RatingGroupItem index={1} />
          <RatingGroupItem index={2} />
          <RatingGroupItem index={3} />
          <RatingGroupItem index={4} />
        </RatingGroupControl>
      </RatingGroup>
    ))
    const items = document.querySelectorAll('[data-checked]')
    expect(items.length).toBeGreaterThanOrEqual(1)
  })

  it('renders disabled', () => {
    render(() => (
      <RatingGroup disabled>
        <RatingGroupControl>
          <RatingGroupItem index={0} />
        </RatingGroupControl>
      </RatingGroup>
    ))
    const item = document.querySelector('[data-disabled]')
    expect(item).toBeTruthy()
  })

  it('merges custom className', () => {
    render(() => (
      <RatingGroup class="custom-root">
        <RatingGroupControl class="custom-control">
          <RatingGroupItem index={0} class="custom-item" />
        </RatingGroupControl>
      </RatingGroup>
    ))
    const item = document.querySelector('.custom-item')
    expect(item).toBeTruthy()
  })

  it('renders with custom count', () => {
    render(() => (
      <RatingGroup count={10}>
        <RatingGroupControl>
          <RatingGroupItem index={0} />
          <RatingGroupItem index={1} />
        </RatingGroupControl>
      </RatingGroup>
    ))
    const svgs = document.querySelectorAll('svg')
    expect(svgs.length).toBeGreaterThanOrEqual(2)
  })

  it('renders with hidden input for forms', () => {
    render(() => (
      <RatingGroup name="rating" value={4}>
        <RatingGroupControl>
          <RatingGroupItem index={0} />
        </RatingGroupControl>
        <RatingGroupHiddenInput />
      </RatingGroup>
    ))
    const inputs = document.querySelectorAll('input')
    const hiddenInput = Array.from(inputs).find(
      (el) => el.name === 'rating' || el.getAttribute('aria-hidden') === 'true',
    )
    expect(hiddenInput).toBeTruthy()
  })
})
