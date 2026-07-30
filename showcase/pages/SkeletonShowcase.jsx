import { Skeleton } from '../../src/Skeleton/Skeleton.jsx'
import '../../src/styles/index.css'

export function SkeletonShowcase() {
  return (
    <div>
      <h1>Skeleton </h1>
      <p>
        Placeholder loading states with shimmer animation. Supports text lines,
        circular avatars, and rectangular blocks.
      </p>

      <h2>Basic Text</h2>
      <p>Default renders a single text line.</p>
      <div style="max-width: 400px">
        <Skeleton />
        <br />
        <Skeleton width="60%" />
      </div>

      <h2>Multiple Lines</h2>
      <p>Use <code>count</code> for paragraph-like loading states.</p>
      <div style="max-width: 400px">
        <Skeleton count={3} />
      </div>

      <h2>Diff Line Widths</h2>
      <p>Simulate realistic text shapes with varying widths.</p>
      <div style="max-width: 400px; display: flex; flex-direction: column; gap: 8px">
        <Skeleton width="70%" />
        <Skeleton width="100%" />
        <Skeleton width="80%" />
        <Skeleton width="45%" />
      </div>

      <h2>Circle Avatar</h2>
      <p>Circular placeholder with <code>circle</code> prop.</p>
      <div style="display: flex; gap: 12px; align-items: center">
        <Skeleton width="48px" height="48px" circle />
        <div style="flex: 1; max-width: 300px">
          <Skeleton width="60%" />
          <br />
          <Skeleton width="40%" />
        </div>
      </div>

      <h2>Rectangular Block</h2>
      <p>Image or card placeholder with custom height.</p>
      <Skeleton width="100%" height="200px" />

      <h2>Composite Card Skeleton</h2>
      <p>Putting it together to simulate a card loading state.</p>
      <div style="padding: 16px; border-radius: var(--b-radius-l3-md); background: var(--b-bg); box-shadow: var(--b-shadow-sm); max-width: 360px">
        <Skeleton width="100%" height="160px" />
        <div style="padding: 12px 0 0; display: flex; flex-direction: column; gap: 8px">
          <Skeleton width="75%" />
          <Skeleton width="100%" />
          <Skeleton width="55%" />
        </div>
      </div>
    </div>
  )
}
