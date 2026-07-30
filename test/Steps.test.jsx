import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup, fireEvent } from '@solidjs/testing-library'
import { Steps, StepsList, StepsItem, StepsTrigger, StepsSeparator, StepsContent, StepsNextTrigger } from '../src/Steps/Steps.jsx'

afterEach(cleanup)

describe('Steps', () => {
  it('renders steps list', () => {
    render(() => (
      <Steps count={3}>
        <StepsList>
          <StepsItem index={0}>
            <StepsTrigger>Step 1</StepsTrigger>
          </StepsItem>
          <StepsItem index={1}>
            <StepsTrigger>Step 2</StepsTrigger>
          </StepsItem>
          <StepsItem index={2}>
            <StepsTrigger>Step 3</StepsTrigger>
          </StepsItem>
        </StepsList>
      </Steps>
    ))
    const list = document.querySelector('[data-part="list"]')
    expect(list).toBeTruthy()
    const root = document.querySelector('.balik-steps')
    expect(root).toBeTruthy()
  })

  it('renders step items', () => {
    render(() => (
      <Steps count={2}>
        <StepsList>
          <StepsItem index={0}>
            <StepsTrigger>First</StepsTrigger>
          </StepsItem>
          <StepsItem index={1}>
            <StepsTrigger>Second</StepsTrigger>
          </StepsItem>
        </StepsList>
      </Steps>
    ))
    const items = document.querySelectorAll('[data-part="item"]')
    expect(items.length).toBe(2)
  })

  it('renders triggers', () => {
    render(() => (
      <Steps count={2}>
        <StepsList>
          <StepsItem index={0}>
            <StepsTrigger>First</StepsTrigger>
          </StepsItem>
          <StepsItem index={1}>
            <StepsTrigger>Second</StepsTrigger>
          </StepsItem>
        </StepsList>
      </Steps>
    ))
    const triggers = document.querySelectorAll('[data-part="trigger"]')
    expect(triggers.length).toBe(2)
    const firstTrigger = screen.getByText('First')
    expect(firstTrigger).toBeTruthy()
  })

  it('renders content', () => {
    render(() => (
      <Steps count={1} step={0}>
        <StepsList>
          <StepsItem index={0}>
            <StepsTrigger>Step 1</StepsTrigger>
          </StepsItem>
        </StepsList>
        <StepsContent index={0}>Content for step 1</StepsContent>
      </Steps>
    ))
    const content = screen.getByText('Content for step 1')
    expect(content).toBeTruthy()
    const root = document.querySelector('.balik-steps')
    expect(root).toBeTruthy()
  })

  it('merges custom className', () => {
    render(() => (
      <Steps count={1} class="extra-class">
        <StepsList>
          <StepsItem index={0}>
            <StepsTrigger>Step</StepsTrigger>
          </StepsItem>
        </StepsList>
      </Steps>
    ))
    const root = document.querySelector('.balik-steps')
    expect(root).toBeTruthy()
    expect(root.className).toContain('extra-class')
  })

  it('renders vertical layout', () => {
    render(() => (
      <Steps count={2} vertical>
        <StepsList>
          <StepsItem index={0}>
            <StepsTrigger>Step 1</StepsTrigger>
            <StepsSeparator />
          </StepsItem>
          <StepsItem index={1}>
            <StepsTrigger>Step 2</StepsTrigger>
          </StepsItem>
        </StepsList>
      </Steps>
    ))
    const root = document.querySelector('.balik-steps')
    expect(root.className).toContain('vertical')
  })

  it('infers count from steps items (no count prop)', async () => {
    render(() => (
      <Steps>
        <StepsList>
          <StepsItem index={0}>
            <StepsTrigger>Step 1</StepsTrigger>
          </StepsItem>
          <StepsItem index={1}>
            <StepsTrigger>Step 2</StepsTrigger>
          </StepsItem>
          <StepsItem index={2}>
            <StepsTrigger>Step 3</StepsTrigger>
          </StepsItem>
        </StepsList>
        <StepsContent index={0}>Content 0</StepsContent>
        <StepsContent index={1}>Content 1</StepsContent>
        <StepsContent index={2}>Content 2</StepsContent>
        <StepsNextTrigger>Next</StepsNextTrigger>
      </Steps>
    ))

    fireEvent.click(screen.getByText('Next'))
    await Promise.resolve()
    expect(screen.getByText('Content 1')).toBeTruthy()
  })
})
