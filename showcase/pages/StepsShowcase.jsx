import { createSignal, For } from 'solid-js'
import {
  Steps,
  StepsList,
  StepsItem,
  StepsTrigger,
  StepsIndicator,
  StepsSeparator,
  StepsContent,
  StepsCompletedContent,
  StepsPrevTrigger,
  StepsNextTrigger,
} from '../../src/Steps/Steps.jsx'
import '../../src/styles/index.css'

export function StepsShowcase() {
  const [step, setStep] = createSignal(0)
  const [basicStep, setBasicStep] = createSignal(0)
  const [verticalStep, setVerticalStep] = createSignal(0)

  return (
    <div>
      <h1>Steps</h1>
      <p>
        Multi-step wizard or onboarding flow. Supports{' '}
        <strong>linear</strong> progression, <strong>completed</strong> state,
        and prev/next navigation.
      </p>

      <h2>Default (3 steps)</h2>
      <p>Basic step indicator with step numbers.</p>
      <div class="showcase-demo-col" style={{ gap: '12px' }}>
        <Steps step={basicStep()} onStepChange={(d) => setBasicStep(d.step)}>
          <StepsList>
            <StepsItem index={0}>
              <StepsTrigger>
                <StepsIndicator />
                <span class="balik-steps-title">Details</span>
              </StepsTrigger>
              <StepsSeparator />
            </StepsItem>
            <StepsItem index={1}>
              <StepsTrigger>
                <StepsIndicator />
                <span class="balik-steps-title">Shipping</span>
              </StepsTrigger>
              <StepsSeparator />
            </StepsItem>
            <StepsItem index={2}>
              <StepsTrigger>
                <StepsIndicator />
                <span class="balik-steps-title">Payment</span>
              </StepsTrigger>
            </StepsItem>
          </StepsList>
          <StepsContent index={0}>Step 1: Enter your personal details.</StepsContent>
          <StepsContent index={1}>Step 2: Enter your shipping address.</StepsContent>
          <StepsContent index={2}>Step 3: Enter payment information.</StepsContent>
          <StepsCompletedContent>All steps completed!</StepsCompletedContent>
          <div class="balik-steps-actions">
            <StepsPrevTrigger />
            <StepsNextTrigger />
          </div>
        </Steps>
      </div>

      <h2>Vertical</h2>
      <p>Vertical layout for sidebars or narrow containers.</p>
      <div class="showcase-demo-col" style={{ gap: '12px' }}>
        <Steps step={verticalStep()} onStepChange={(d) => setVerticalStep(d.step)} vertical>
          <StepsList>
            <StepsItem index={0}>
              <StepsTrigger>
                <StepsIndicator />
                <span class="balik-steps-title">Details</span>
              </StepsTrigger>
              <StepsSeparator />
            </StepsItem>
            <StepsItem index={1}>
              <StepsTrigger>
                <StepsIndicator />
                <span class="balik-steps-title">Shipping</span>
              </StepsTrigger>
              <StepsSeparator />
            </StepsItem>
            <StepsItem index={2}>
              <StepsTrigger>
                <StepsIndicator />
                <span class="balik-steps-title">Payment</span>
              </StepsTrigger>
            </StepsItem>
          </StepsList>
          <StepsContent index={0}>Step 1: Enter your personal details.</StepsContent>
          <StepsContent index={1}>Step 2: Enter your shipping address.</StepsContent>
          <StepsContent index={2}>Step 3: Enter payment information.</StepsContent>
          <StepsCompletedContent>All steps completed!</StepsCompletedContent>
          <div class="balik-steps-actions">
            <StepsPrevTrigger />
            <StepsNextTrigger />
          </div>
        </Steps>
      </div>

      <h2>Controlled</h2>
      <p>Programmatic step navigation.</p>
      <div class="showcase-demo-col" style={{ gap: '12px' }}>
        <Steps step={step()} onStepChange={(d) => setStep(d.step)}>
          <StepsList>
            <For each={['Cart', 'Address', 'Review', 'Confirm']}>
              {(label, i) => (
                <StepsItem index={i()}>
                  <StepsTrigger>
                    <StepsIndicator />
                    <span class="balik-steps-title">{label}</span>
                  </StepsTrigger>
                  {i() < 3 && <StepsSeparator />}
                </StepsItem>
              )}
            </For>
          </StepsList>
          <StepsContent index={0}>Cart content</StepsContent>
          <StepsContent index={1}>Address content</StepsContent>
          <StepsContent index={2}>Review content</StepsContent>
          <StepsContent index={3}>Confirm content</StepsContent>
          <StepsCompletedContent>Order placed!</StepsCompletedContent>
          <div class="balik-steps-actions">
            <StepsPrevTrigger />
            <StepsNextTrigger />
          </div>
        </Steps>
        <p style={{ 'font-size': '13px', color: 'var(--color-neutral-9)' }}>
          Current step: <strong>{step() + 1}</strong>
        </p>
      </div>
    </div>
  )
}
