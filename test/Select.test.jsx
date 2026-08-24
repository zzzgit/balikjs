import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import { createListCollection } from '@ark-ui/solid'
import { SelectPc } from '../src/SelectPc/Select.jsx'
import { Select } from '../src/Select/Select.jsx'
import pcStyles from '../src/SelectPc/SelectPc.module.css'
import mobileStyles from '../src/Select/Select.module.css'

afterEach(cleanup)

const collection = createListCollection({
  items: [
    { label: 'Option 1', value: '1' },
    { label: 'Option 2', value: '2' },
    { label: 'Option 3', value: '3' },
  ],
})

describe('SelectPc', () => {
  it('renders with default props', () => {
    render(() => <SelectPc collection={collection} placeholder="Choose" />)
    const trigger = screen.getByText('Choose')
    const button = trigger.closest('button')
    expect(button).toBeTruthy()
    expect(button.className).toContain('balik-select')
    expect(button.className).toContain('balik-select--outline')
    expect(button.className).toContain('balik-select--md')
  })

  it('applies variant class', () => {
    render(() => <SelectPc collection={collection} variant="outline" placeholder="outline" />)
    const trigger = screen.getByText('outline')
    const button = trigger.closest('button')
    expect(button.className).toContain('balik-select--outline')
  })

  it('applies size class', () => {
    render(() => <SelectPc collection={collection} size="lg" placeholder="lg" />)
    const trigger = screen.getByText('lg')
    const button = trigger.closest('button')
    expect(button.className).toContain('balik-select--lg')
  })

  it('merges custom className', () => {
    render(() => <SelectPc collection={collection} class="extra" placeholder="extra" />)
    const trigger = screen.getByText('extra')
    const button = trigger.closest('button')
    expect(button.className).toContain('extra')
  })

  it('passes through disabled', () => {
    render(() => <SelectPc collection={collection} disabled placeholder="disabled" />)
    const trigger = screen.getByText('disabled')
    const button = trigger.closest('button')
    expect(button.disabled).toBe(true)
  })

  it('applies invalid class', () => {
    render(() => <SelectPc collection={collection} invalid placeholder="invalid" />)
    const trigger = screen.getByText('invalid')
    const button = trigger.closest('button')
    expect(button.classList.contains(pcStyles.invalid)).toBe(true)
  })

  it('applies intent class', () => {
    render(() => <SelectPc collection={collection} intent="neutral" placeholder="neutral" />)
    const trigger = screen.getByText('neutral')
    const button = trigger.closest('button')
    expect(button.classList.contains(pcStyles.triggerIntentNeutral)).toBe(true)
  })

  it('default intent maps to accent', () => {
    render(() => <SelectPc collection={collection} placeholder="default" />)
    const trigger = screen.getByText('default')
    const button = trigger.closest('button')
    expect(button.classList.contains(pcStyles.triggerIntentAccent)).toBe(true)
  })
})

describe('Select', () => {
  it('renders trigger and applies invalid class', () => {
    render(() => <Select collection={collection} invalid placeholder="Choose" />)
    const trigger = screen.getByText('Choose')
    const button = trigger.closest('button')
    expect(button).toBeTruthy()
    expect(button.classList.contains(mobileStyles.invalid)).toBe(true)
  })
})
