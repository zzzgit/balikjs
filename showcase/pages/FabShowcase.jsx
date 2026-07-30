import { Fab, FabGroup, FabItem } from '../../src/Fab/Fab.jsx'
import { Plus, Pencil, Share2, Trash2 } from 'lucide-solid'
import '../../src/styles/index.css'

export function FabShowcase() {
  return (
    <div>
      <h1>Fab </h1>
      <p>Floating action button. Position with CSS.</p>

      <h2>Basic</h2>
      <div style={{ display: 'flex', gap: '16px', 'align-items': 'center' }}>
        <Fab icon={<Plus />} aria-label="Add" />
        <Fab icon={<Trash2 />} aria-label="Delete" />
      </div>

      <h2>Fab Group (Speed Dial)</h2>
      <div style={{ position: 'relative', height: '280px', border: '1px solid var(--color-disabled-border)', 'border-radius': '8px', overflow: 'hidden' }}>
        <p style={{ padding: '16px', margin: 0, 'font-size': '13px', color: 'var(--color-neutral-11)' }}>
          Tap + to reveal actions.
        </p>
        <div style={{ position: 'absolute', bottom: '16px', right: '16px' }}>
          <FabGroup icon={<Plus />} aria-label="Add">
            <FabItem icon={<Pencil />} label="Edit" />
            <FabItem icon={<Share2 />} label="Share" />
            <FabItem icon={<Trash2 />} label="Delete" />
          </FabGroup>
        </div>
      </div>
    </div>
  )
}
