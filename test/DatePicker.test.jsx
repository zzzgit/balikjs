import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import { DatePicker } from '../src/DatePicker/DatePicker.jsx'
import styles from '../src/DatePicker/DatePicker.module.css'

afterEach(cleanup)

describe('DatePicker', () => {
  it('renders trigger with default placeholder', () => {
    render(() => <DatePicker placeholder="Pick a date" />)
    const trigger = screen.getByText('Pick a date')
    expect(trigger.closest('button')).toBeTruthy()
  })

  it('applies invalid class', () => {
    render(() => <DatePicker invalid placeholder="Pick a date" />)
    const trigger = screen.getByText('Pick a date').closest('button')
    expect(trigger.classList.contains(styles.invalid)).toBe(true)
  })

  it('disables the trigger button', () => {
    render(() => <DatePicker disabled placeholder="Pick a date" />)
    const trigger = screen.getByText('Pick a date').closest('button')
    expect(trigger.disabled).toBe(true)
  })
})
