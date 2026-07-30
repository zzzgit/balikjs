import { createSignal } from 'solid-js'
import { Drawer } from '../../src/Drawer/Drawer.jsx'
import { Button } from '../../src/Button/Button.jsx'
import '../../src/styles/index.css'

export function DrawerShowcase() {
  const [openRight, setOpenRight] = createSignal(false)
  const [openLeft, setOpenLeft] = createSignal(false)

  return (
    <div>
      <h1>Drawer </h1>
      <p>
        A panel that slides in from the left or right edge.
        Backdrop tap to dismiss. Full height.
      </p>

      <h2>Right (default)</h2>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenRight(true)}>Open Right Drawer
        </Button>
      </div>
      <Drawer open={openRight()} onOpenChange={setOpenRight} title="Menu">
        <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
          Right side drawer content.
        </p>
      </Drawer>

      <h2>Left</h2>
      <div class="showcase-demo-row">
        <Button onClick={() => setOpenLeft(true)}>Open Left Drawer
        </Button>
      </div>
      <Drawer open={openLeft()} onOpenChange={setOpenLeft} side="left" title="Filters">
        <p style={{ margin: 0, color: 'var(--color-neutral-11)', 'font-size': '14px' }}>
          Left side drawer content.
        </p>
      </Drawer>
    </div>
  )
}
