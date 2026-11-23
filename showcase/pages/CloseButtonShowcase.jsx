import { CloseButton } from '../../src/CloseButton/CloseButton.jsx'
import '../../src/styles/index.css'

export function CloseButtonShowcase() {
  return (
    <div>
      <h1>CloseButton </h1>
      <p>
        A close button with <code>X</code> icon. Five size levels available.
      </p>

      <h2>Sizes</h2>
      <div style="display: flex; align-items: center; gap: 12px">
        <CloseButton size="xs" />
        <CloseButton size="sm" />
        <CloseButton size="md" />
        <CloseButton size="lg" />
        <CloseButton size="xl" />
      </div>

      <h2>Variants</h2>
      <p>
        <code>plain</code> is the default, matching Park UI's close button.
        Every button variant is available.
      </p>
      <div style="display: flex; align-items: center; gap: 12px">
        <CloseButton variant="plain" />
        <CloseButton variant="solid" />
        <CloseButton variant="surface" />
        <CloseButton variant="subtle" />
        <CloseButton variant="outline" />
      </div>

      <h2>Intents</h2>
      <div style="display: flex; align-items: center; gap: 12px">
        <CloseButton intent="default" />
        <CloseButton intent="neutral" />
        <CloseButton intent="danger" />
      </div>

      <h2>Rounded</h2>
      <p>
        <code>rounded</code> prop makes the button fully circular.
      </p>
      <div style="display: flex; align-items: center; gap: 12px">
        <CloseButton size="xs" rounded />
        <CloseButton size="sm" rounded />
        <CloseButton size="md" rounded />
        <CloseButton size="lg" rounded />
        <CloseButton size="xl" rounded />
      </div>

      <h2>In Context</h2>
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          padding: '16px',
          border: '1px solid var(--color-neutral-6)',
          borderRadius: 'var(--b-radius-l2-md)',
          maxWidth: '360px',
        }}
      >
        <div style="display: flex; align-items: center; justify-content: space-between">
          <span style="font-weight: 600; font-size: 14px">Modal Title</span>
          <CloseButton size="sm" />
        </div>
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            padding: '24px',
            border: '1px solid var(--color-neutral-6)',
            borderRadius: 'var(--b-radius-l3-md)',
            background: 'var(--b-bg)',
            maxWidth: '400px',
            boxShadow: 'var(--b-shadow-lg)',
          }}
        >
          <div style="display: flex; align-items: center; justify-content: space-between">
            <span style="font-weight: 600; font-size: 16px">Dialog</span>
            <CloseButton size="md" />
          </div>
          <p style="margin: 0; color: var(--color-neutral-11); font-size: 14px">
            This is a dialog body with a close button in the top-right corner.
          </p>
        </div>
      </div>
    </div>
  )
}
