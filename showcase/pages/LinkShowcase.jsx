import { Link } from '../../src/Link/Link.jsx'
import '../../src/styles/index.css'

export function LinkShowcase() {
  return (
    <div>
      <h1>Link </h1>
      <p>A styled anchor element. All native <code>&lt;a&gt;</code> props pass through.</p>

      <h2>Basic</h2>
      <p style={{ 'font-size': '14px' }}>
        This is a <Link href="#">text link</Link> inside a paragraph.
      </p>

      <h2>External</h2>
      <p style={{ 'font-size': '14px' }}>
        <Link href="https://example.com" target="_blank" rel="noopener noreferrer">
          External link
        </Link>
      </p>
    </div>
  )
}
