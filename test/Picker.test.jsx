import { describe, it, expect, afterEach } from 'vitest'
import { render, cleanup } from '@solidjs/testing-library'
import { Picker } from '../src/Picker/Picker.jsx'

afterEach(cleanup)

const columns = [{
  items: [
    { label: 'A', value: 'a' },
    { label: 'B', value: 'b' },
    { label: 'C', value: 'c' },
  ],
}]

describe('Picker', () => {
  it('confirms the dragged row when Confirm is pressed mid-drag', async () => {
    let confirmed
    render(() => (
      <Picker
        open
        columns={columns}
        value={['a']}
        onConfirm={(values) => { confirmed = values }}
      />
    ))
    await Promise.resolve()

    const list = document.querySelector('[data-part="column-list"]')
    const pointer = (type, clientY) => new MouseEvent(type, {
      bubbles: true, cancelable: true, clientX: 10, clientY,
    })
    list.dispatchEvent(pointer('pointerdown', 200))
    list.dispatchEvent(pointer('pointermove', 160))

    // No pointerup: the wheel is still being dragged and has not reported a
    // new value yet.
    document.querySelector('[data-part="confirm"]').click()
    await Promise.resolve()

    expect(confirmed).toEqual(['b'])
  })
})
