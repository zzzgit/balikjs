import { createSignal, For } from 'solid-js'
import { Toast, toast } from '../../src/Toast/Toast.jsx'
import { Button } from '../../src/Button/Button.jsx'
import '../../src/styles/index.css'

const INTENTS = ['info', 'success', 'warning', 'danger']
const POSITIONS = ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right']

export function ToastShowcase() {
  const [position, setPosition] = createSignal('top-right')

  return (
    <div>
      <Toast position={position()} />

      <h1>Toast </h1>
      <p>
        A non-intrusive notification that appears at a corner of the screen.
        Call the imperative <code>toast()</code> function from anywhere.
      </p>

      <h2>Intents</h2>
      <p>Each intent has a unique icon color mapped to the semantic design tokens.</p>

      <h3 class="showcase-demo-label">Info</h3>
      <div class="showcase-demo-row">
        <ToastButton
          label="Info Toast"
          onClick={() => toast({ title: 'Info', description: 'This is an informational message.', intent: 'info' })}
        />
        <ToastButton
          label="Info (title only)"
          onClick={() => toast({ title: 'A brief info message', intent: 'info' })}
        />
      </div>

      <h3 class="showcase-demo-label">Success</h3>
      <div class="showcase-demo-row">
        <ToastButton
          label="Success Toast"
          onClick={() => toast({ title: 'Success', description: 'Operation completed successfully.', intent: 'success' })}
        />
        <ToastButton
          label="String shorthand"
          onClick={() => toast('Quick success message')}
        />
      </div>

      <h3 class="showcase-demo-label">Warning</h3>
      <div class="showcase-demo-row">
        <ToastButton
          label="Warning Toast"
          onClick={() => toast({ title: 'Warning', description: 'Your storage is almost full.', intent: 'warning' })}
        />
      </div>

      <h3 class="showcase-demo-label">Danger</h3>
      <div class="showcase-demo-row">
        <ToastButton
          label="Danger Toast"
          onClick={() => toast({ title: 'Error', description: 'Something went wrong. Please try again.', intent: 'danger' })}
        />
      </div>

      <h2>Duration</h2>
      <p>Use <code>duration</code> in milliseconds. Set to <strong>0</strong> to disable auto-dismiss.</p>
      <div class="showcase-demo-row">
        <ToastButton
          label="1 second"
          onClick={() => toast({ title: 'Quick toast', description: 'Auto-dismisses in 1s.', duration: 1000 })}
        />
        <ToastButton
          label="10 seconds"
          onClick={() => toast({ title: 'Slow toast', description: 'Auto-dismisses in 10s.', duration: 10000 })}
        />
        <ToastButton
          label="Persistent"
          onClick={() => toast({ title: 'Sticky toast', description: 'Click × to dismiss. No auto-dismiss.', intent: 'warning', duration: 0 })}
        />
      </div>

      <h2>Position</h2>
      <p>Change the region position. Current: <strong>{position()}</strong></p>
      <div class="showcase-demo-row">
        <For each={POSITIONS}>
          {(pos) => (
            <Button
              size="sm"
              solid={position() === pos}
              onClick={() => setPosition(pos)}
            >
              {pos}
            </Button>
          )}
        </For>
      </div>
      <div class="showcase-demo-row" style={{ 'margin-top': '8px' }}>
        <ToastButton
          label="Test at {position()}"
          onClick={() => toast({ title: 'Position: ' + position(), description: 'This toast appears at ' + position() + '.', intent: 'success' })}
        />
      </div>

      <h2>Live Demo</h2>
      <p>Fire all four intents at once to see how they stack.</p>
      <div class="showcase-demo-row">
        <For each={INTENTS}>
          {(intent) => (
            <ToastButton
              label={intent}
              onClick={() => toast({ title: intent.charAt(0).toUpperCase() + intent.slice(1), description: 'Toast with intent: ' + intent, intent })}
            />
          )}
        </For>
      </div>
    </div>
  )
}

function ToastButton(props) {
  return (
    <Button size="sm" onClick={props.onClick}>
      {props.label}
    </Button>
  )
}
