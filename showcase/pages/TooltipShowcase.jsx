import { Tooltip } from '../../src/Tooltip/Tooltip.jsx'
import { Button } from '../../src/Button/Button.jsx'
import { Info } from 'lucide-solid'
import '../../src/styles/index.css'

export function TooltipShowcase() {
  return (
    <div>
      <h1>Tooltip </h1>
      <p>
        A small popup that appears on hover or long-press. Built on Ark UI{' '}
        <code>Tooltip</code>. Access <strong>Tooltip.Original</strong> for full
        Ark UI part composition.
      </p>

      <h2>Basic</h2>
      <div style={{ display: 'flex', gap: '12px', 'align-items': 'center', padding: '40px 0' }}>
        <Tooltip content="Hello world">
          <Button size="sm">Hover me</Button>
        </Tooltip>
        <Tooltip content="This is a tooltip">
          <span style={{ cursor: 'pointer', display: 'inline-flex' }}>
            <Info size={20} />
          </span>
        </Tooltip>
      </div>

      <h2>Placement</h2>
      <div style={{ display: 'flex', gap: '12px', 'align-items': 'center', padding: '40px 0' }}>
        <Tooltip content="Top" positioning={{ placement: 'top' }}>
          <Button size="sm" outline>Top</Button>
        </Tooltip>
        <Tooltip content="Right" positioning={{ placement: 'right' }}>
          <Button size="sm" outline>Right</Button>
        </Tooltip>
        <Tooltip content="Bottom" positioning={{ placement: 'bottom' }}>
          <Button size="sm" outline>Bottom</Button>
        </Tooltip>
        <Tooltip content="Left" positioning={{ placement: 'left' }}>
          <Button size="sm" outline>Left</Button>
        </Tooltip>
      </div>
    </div>
  )
}
