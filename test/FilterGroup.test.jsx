import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup, fireEvent } from '@solidjs/testing-library'
import { createSignal } from 'solid-js'
import { FilterGroup } from '../src/FilterGroup/FilterGroup.jsx'

afterEach(cleanup)

const items = [
  { value: 'pending', label: 'Pending' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
]

const click = async (el) => {
  fireEvent.click(el)
  await Promise.resolve()
  await new Promise((r) => setTimeout(r, 0))
}

describe('FilterGroup', () => {
  it('renders All button and items', () => {
    render(() => <FilterGroup items={items} />)
    expect(screen.getByText('All')).toBeTruthy()
    expect(screen.getByText('Pending')).toBeTruthy()
    expect(screen.getByText('Active')).toBeTruthy()
    expect(screen.getByText('Completed')).toBeTruthy()
  })

  it('starts with All active in uncontrolled mode', () => {
    render(() => <FilterGroup items={items} />)
    const all = screen.getByText('All')
    expect(all.getAttribute('data-state')).toBe('on')
  })

  it('toggles items on click in uncontrolled mode', async () => {
    render(() => <FilterGroup items={items} />)
    const pending = screen.getByText('Pending')
    const all = screen.getByText('All')

    await click(pending)
    expect(pending.getAttribute('data-state')).toBe('on')
    expect(all.getAttribute('data-state')).toBe('off')

    await click(pending)
    expect(pending.getAttribute('data-state')).toBe('off')
    expect(all.getAttribute('data-state')).toBe('on')
  })

  it('clears selection and falls back to All when All is clicked', async () => {
    let value
    render(() => (
      <FilterGroup
        items={items}
        onValueChange={(v) => (value = v)}
      />
    ))

    await click(screen.getByText('Pending'))
    await click(screen.getByText('Active'))
    expect(value).toEqual(['pending', 'active'])
    expect(screen.getByText('Pending').getAttribute('data-state')).toBe('on')
    expect(screen.getByText('Active').getAttribute('data-state')).toBe('on')

    await click(screen.getByText('All'))
    expect(value).toEqual([])
    expect(screen.getByText('All').getAttribute('data-state')).toBe('on')
    expect(screen.getByText('Pending').getAttribute('data-state')).toBe('off')
    expect(screen.getByText('Active').getAttribute('data-state')).toBe('off')
  })

  it('supports controlled mode with value prop', async () => {
    const [value, setValue] = createSignal(['active'])
    render(() => (
      <FilterGroup items={items} value={value()} onValueChange={setValue} />
    ))

    expect(screen.getByText('Active').getAttribute('data-state')).toBe('on')
    expect(screen.getByText('All').getAttribute('data-state')).toBe('off')

    await click(screen.getByText('Pending'))
    expect(screen.getByText('Pending').getAttribute('data-state')).toBe('on')
    expect(screen.getByText('Active').getAttribute('data-state')).toBe('on')
  })

  it('supports defaultValue in uncontrolled mode', () => {
    render(() => <FilterGroup items={items} defaultValue={['completed']} />)
    expect(screen.getByText('Completed').getAttribute('data-state')).toBe('on')
    expect(screen.getByText('All').getAttribute('data-state')).toBe('off')
  })

  it('renders custom all label', () => {
    render(() => <FilterGroup items={items} allLabel="All Status" />)
    expect(screen.getByText('All Status')).toBeTruthy()
  })
})
