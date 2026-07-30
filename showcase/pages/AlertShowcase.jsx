import { createSignal, Show } from 'solid-js'
import { Alert } from '../../src/Alert/Alert.jsx'
import { Button } from '../../src/Button/Button.jsx'
import '../../src/styles/index.css'

export function AlertShowcase() {
  const [dismissed, setDismissed] = createSignal(false)

  return (
    <div>
      <h1>Alert </h1>
      <p>
        An inline alert banner. Four intents map to <code>--color-*</code> tokens. Supports <code>closeable</code> with <code>onClose</code>.
      </p>

      <h2>Intents</h2>

      <h3 class="showcase-demo-label">Info</h3>
      <Alert title="Info" description="This is an informational message." intent="info" />

      <h3 class="showcase-demo-label">Success</h3>
      <Alert title="Success" description="Operation completed successfully." intent="success" />

      <h3 class="showcase-demo-label">Warning</h3>
      <Alert title="Warning" description="Your storage is almost full." intent="warning" />

      <h3 class="showcase-demo-label">Danger</h3>
      <Alert title="Error" description="Something went wrong. Please try again." intent="danger" />

      <h2>Title Only</h2>
      <p>Without description.</p>
      <div style="display: flex; flex-direction: column; gap: 8px">
        <Alert title="Note: this is a brief info message." intent="info" />
        <Alert title="Changes saved." intent="success" />
        <Alert title="Proceed with caution." intent="warning" />
        <Alert title="Invalid credentials." intent="danger" />
      </div>

      <h2>Closeable</h2>
      <p>With dismiss button and <code>onClose</code> callback.</p>
      <Show when={!dismissed()}>
        <Alert
          title="Dismiss me"
          description="Click the × button to dismiss this alert."
          intent="warning"
          closeable
          onClose={() => setDismissed(true)}
        />
      </Show>
      <Show when={dismissed()}>
        <Button onClick={() => setDismissed(false)}>Reset
        </Button>
      </Show>
    </div>
  )
}
