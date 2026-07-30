import { createSignal } from 'solid-js'
import {
  Progress,
  ProgressLabel,
  ProgressTrack,
  ProgressRange,
  ProgressValueText,
} from '../../src/Progress/Progress.jsx'
import { Button } from '../../src/Button/Button.jsx'
import '../../src/styles/index.css'

export function ProgressShowcase() {
  const [value, setValue] = createSignal(30)

  return (
    <div>
      <h1>Progress</h1>
      <p>
        Indicates task completion, loading, or upload progress. Supports{' '}
        <strong>size</strong> variants, <strong>striped</strong> animation, and
        controlled value.
      </p>

      <h2>Default</h2>
      <p>Basic linear progress bar at 60%.</p>
      <div class="showcase-demo-col" style={{ gap: '12px' }}>
        <Progress value={60}>
          <ProgressLabel>Uploading files</ProgressLabel>
          <ProgressTrack>
            <ProgressRange />
          </ProgressTrack>
          <ProgressValueText />
        </Progress>
      </div>

      <h2>Striped</h2>
      <p>Animated stripe pattern for indeterminate progress.</p>
      <div class="showcase-demo-col" style={{ gap: '12px' }}>
        <Progress value={45} striped>
          <ProgressLabel>Processing</ProgressLabel>
          <ProgressTrack>
            <ProgressRange />
          </ProgressTrack>
        </Progress>
        <Progress value={75} striped>
          <ProgressLabel>Downloading</ProgressLabel>
          <ProgressTrack>
            <ProgressRange />
          </ProgressTrack>
        </Progress>
      </div>

      <h2>Sizes</h2>
      <p>Track height variants from extra-small to extra-large.</p>

      <h3 class="showcase-demo-label">xs (4px)</h3>
      <div class="showcase-demo-row">
        <Progress value={50} size="xs">
          <ProgressTrack>
            <ProgressRange />
          </ProgressTrack>
        </Progress>
      </div>

      <h3 class="showcase-demo-label">sm (6px)</h3>
      <div class="showcase-demo-row">
        <Progress value={50} size="sm">
          <ProgressTrack>
            <ProgressRange />
          </ProgressTrack>
        </Progress>
      </div>

      <h3 class="showcase-demo-label">md (8px, default)</h3>
      <div class="showcase-demo-row">
        <Progress value={50} size="md">
          <ProgressTrack>
            <ProgressRange />
          </ProgressTrack>
        </Progress>
      </div>

      <h3 class="showcase-demo-label">lg (12px)</h3>
      <div class="showcase-demo-row">
        <Progress value={50} size="lg">
          <ProgressTrack>
            <ProgressRange />
          </ProgressTrack>
        </Progress>
      </div>

      <h3 class="showcase-demo-label">xl (16px)</h3>
      <div class="showcase-demo-row">
        <Progress value={50} size="xl">
          <ProgressTrack>
            <ProgressRange />
          </ProgressTrack>
        </Progress>
      </div>

      <h2>Controlled</h2>
      <p>Programmatic value management with buttons.</p>
      <div class="showcase-demo-col" style={{ gap: '12px' }}>
        <Progress value={value()}>
          <ProgressLabel>Controlled progress</ProgressLabel>
          <ProgressTrack>
            <ProgressRange />
          </ProgressTrack>
          <ProgressValueText />
        </Progress>
        <div style={{ display: 'flex', gap: '8px', 'flex-wrap': 'wrap' }}>
          <Button size="sm" onClick={() => setValue((v) => Math.max(0, v - 10))}>
            -10%
          </Button>
          <Button size="sm" onClick={() => setValue((v) => Math.min(100, v + 10))}>
            +10%
          </Button>
          <Button size="sm" onClick={() => setValue(0)}>
            Reset
          </Button>
          <Button size="sm" onClick={() => setValue(100)}>
            Complete
          </Button>
        </div>
        <Progress value={value()} striped>
          <ProgressTrack>
            <ProgressRange />
          </ProgressTrack>
        </Progress>
      </div>
    </div>
  )
}
