import { Empty } from '../../src/Empty/Empty.jsx'
import { SearchX } from 'lucide-solid'
import '../../src/styles/index.css'

export function EmptyShowcase() {
  return (
    <div>
      <h1>Empty </h1>
      <p>Placeholder displayed when there is no data to show.</p>

      <h2>Basic</h2>
      <div style="border:1px solid var(--color-disabled-border);border-radius:8px">
        <Empty />
      </div>

      <h2>Custom Icon</h2>
      <div style="border:1px solid var(--color-disabled-border);border-radius:8px">
        <Empty
          title="No search results"
          icon={<SearchX size={48} aria-hidden="true" />}
        />
      </div>
    </div>
  )
}
