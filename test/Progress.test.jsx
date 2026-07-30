import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import {
  Progress,
  ProgressValueText,
  ProgressLabel,
  ProgressTrack,
  ProgressRange,
} from '../src/Progress/Progress.jsx'

afterEach(cleanup)

describe('Progress', () => {
  it('renders with value', () => {
    render(() => (
      <Progress value={60}>
        <ProgressValueText />
      </Progress>
    ))
    const root = document.querySelector('.balik-progress')
    expect(root).toBeTruthy()
  })

  it('renders with label', () => {
    render(() => (
      <Progress value={30}>
        <ProgressLabel>Loading</ProgressLabel>
      </Progress>
    ))
    const label = screen.getByText('Loading')
    expect(label).toBeTruthy()
  })

  it('renders linear (Track+Range)', () => {
    render(() => (
      <Progress value={75}>
        <ProgressTrack>
          <ProgressRange />
        </ProgressTrack>
      </Progress>
    ))
    const track = document.querySelector('[data-part="track"]')
    const range = document.querySelector('[data-part="range"]')
    expect(track).toBeTruthy()
    expect(range).toBeTruthy()
  })

  it('renders with striped prop', () => {
    render(() => (
      <Progress value={50} striped>
        <ProgressTrack>
          <ProgressRange />
        </ProgressTrack>
      </Progress>
    ))
    const range = document.querySelector('[data-part="range"]')
    expect(range.className).toContain('striped')
  })

  it('renders with size prop', () => {
    render(() => (
      <Progress value={40} size="lg">
        <ProgressTrack>
          <ProgressRange />
        </ProgressTrack>
      </Progress>
    ))
    const root = document.querySelector('.balik-progress')
    expect(root.className).toContain('sizeLg')
  })

  it('merges custom className', () => {
    render(() => (
      <Progress value={40} class="extra-class">
        <ProgressValueText />
      </Progress>
    ))
    const root = document.querySelector('.balik-progress')
    expect(root.className).toContain('extra-class')
  })
})
