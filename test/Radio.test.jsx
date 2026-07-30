import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import { RadioGroup, Radio } from '../src/RadioGroup/index.js'

afterEach(cleanup)

describe('RadioGroup + Radio', () => {
  it('renders with default props', () => {
    render(() => (
      <RadioGroup label="Choose">
        <Radio value="a">Option A</Radio>
        <Radio value="b">Option B</Radio>
      </RadioGroup>
    ))
    const group = screen.getByRole('radiogroup')
    expect(group).toBeTruthy()
    const radios = screen.getAllByRole('radio')
    expect(radios).toHaveLength(2)
    expect(radios[0].value).toBe('a')
    expect(radios[1].value).toBe('b')
    expect(radios[0].checked).toBe(false)
    expect(radios[1].checked).toBe(false)
  })

  it('renders with value', () => {
    render(() => (
      <RadioGroup value="b">
        <Radio value="a">A</Radio>
        <Radio value="b">B</Radio>
      </RadioGroup>
    ))
    const radios = screen.getAllByRole('radio')
    expect(radios[0].checked).toBe(false)
    expect(radios[1].checked).toBe(true)
  })

  it('renders group disabled', () => {
    render(() => (
      <RadioGroup disabled>
        <Radio value="a">A</Radio>
        <Radio value="b">B</Radio>
      </RadioGroup>
    ))
    const radios = screen.getAllByRole('radio')
    expect(radios[0].disabled).toBe(true)
    expect(radios[1].disabled).toBe(true)
  })

  it('renders single item disabled', () => {
    render(() => (
      <RadioGroup>
        <Radio value="a">A</Radio>
        <Radio value="b" disabled>B</Radio>
      </RadioGroup>
    ))
    const radios = screen.getAllByRole('radio')
    expect(radios[0].disabled).toBe(false)
    expect(radios[1].disabled).toBe(true)
  })

  it('renders with label', () => {
    render(() => (
      <RadioGroup label="Select option">
        <Radio value="a">A</Radio>
      </RadioGroup>
    ))
    expect(screen.getByText('Select option')).toBeTruthy()
  })

  it('renders group without label', () => {
    render(() => (
      <RadioGroup>
        <Radio value="a">A</Radio>
      </RadioGroup>
    ))
    const group = screen.getByRole('radiogroup')
    expect(group).toBeTruthy()
    expect(screen.queryByText('Select option')).toBeNull()
  })

  it('renders horizontal orientation', () => {
    render(() => (
      <RadioGroup orientation="horizontal">
        <Radio value="a">A</Radio>
        <Radio value="b">B</Radio>
      </RadioGroup>
    ))
    const group = screen.getByRole('radiogroup')
    expect(group.getAttribute('data-orientation')).toBe('horizontal')
  })

  it('merges custom className', () => {
    render(() => (
      <RadioGroup class="group-extra">
        <Radio value="a" class="item-extra">A</Radio>
      </RadioGroup>
    ))
    const group = screen.getByRole('radiogroup')
    expect(group.className).toContain('group-extra')
    expect(group.className).toContain('balik-radio-group')
    const radio = screen.getByRole('radio')
    const item = radio.closest('label')
    expect(item.className).toContain('item-extra')
    expect(item.className).toContain('balik-radio')
  })

  it('renders with name attribute', () => {
    render(() => (
      <RadioGroup name="fruit">
        <Radio value="apple">Apple</Radio>
      </RadioGroup>
    ))
    const radio = screen.getByRole('radio')
    expect(radio.name).toBe('fruit')
  })
})
