import '../../src/styles/index.css'

export function Home() {
  return (
    <div>
      <h1>Balik UI</h1>
      <p>
        A mobile-first UI component library built on top of Ark UI for Solid.js.
        Algorithmic, minimalist color system derived from OKLCH color space with
        orthogonal Role × Intent × State dimensioning.
      </p>

      <h2>Getting Started</h2>
      <p>
        Select a component from the sidebar to see interactive demos and
        inspect the full API.
      </p>

      <h2>Color System v2</h2>
      <p>
        Per-hue coefficient table for contrast guarantees. Outline/Primary role
        model. Focus is a first-class, Role-independent state. Active/pressed
        color shift built in.
      </p>
    </div>
  )
}
