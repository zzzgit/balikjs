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

  it('renders a date string value as a label', () => {
    render(() => <DatePicker value="2020-06-15" />)
    expect(screen.getByText('Jun 15, 2020')).toBeTruthy()
  })

  it('renders a Date value as a label', () => {
    render(() => <DatePicker value={new Date(2020, 5, 15)} />)
    expect(screen.getByText('Jun 15, 2020')).toBeTruthy()
  })

  it('confirms with a YYYY-MM-DD string', async () => {
    let confirmed
    render(() => (
      <DatePicker
        onConfirm={(d) => { confirmed = d }}
      />
    ))
    document.querySelector('[data-part="trigger"]').click()
    await Promise.resolve()
    screen.getByText('Confirm').click()
    await Promise.resolve()
    expect(confirmed).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })
})
