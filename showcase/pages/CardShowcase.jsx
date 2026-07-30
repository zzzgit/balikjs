import { Card } from '../../src/Card/Card.jsx'
import '../../src/styles/index.css'

export function CardShowcase() {
  return (
    <div>
      <h1>Card </h1>
      <p>A simple container with border-radius for grouping content.</p>

      <h2>Basic</h2>
      <Card style={{ padding: '16px', color: 'var(--b-fg)', 'font-size': '14px' }}>
        This is a card with some content.
      </Card>

      <h2>With Shadow</h2>
      <Card style={{ padding: '16px', 'box-shadow': 'var(--b-shadow-lg)', color: 'var(--b-fg)', 'font-size': '14px' }}>
        Card with a shadow applied via style prop.
      </Card>

      <h2>Border</h2>
      <Card style={{ padding: '16px', border: '1px solid var(--color-disabled-border)', color: 'var(--b-fg)', 'font-size': '14px' }}>
        Card with an outline border.
      </Card>
    </div>
  )
}
