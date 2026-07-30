import { Avatar } from '../../src/Avatar/Avatar.jsx'
import '../../src/styles/index.css'

export function AvatarShowcase() {
  return (
    <div>
      <h1>Avatar </h1>
      <p>
        Circular avatar with image or initials fallback. Extracts initials from
        the <code>name</code> prop.
      </p>

      <h2>Sizes</h2>
      <div style="display: flex; align-items: center; gap: 12px">
        <Avatar size="sm" name="Chao Luo" />
        <Avatar name="Chao Luo" />
        <Avatar size="lg" name="Chao Luo" />
      </div>

      <h2>Image</h2>
      <p>With <code>src</code> prop.</p>
      <div style="display: flex; align-items: center; gap: 12px">
        <Avatar
          size="sm"
          src="https://i.pravatar.cc/48?img=1"
          alt="User 1"
        />
        <Avatar
          src="https://i.pravatar.cc/64?img=2"
          alt="User 2"
        />
        <Avatar
          size="lg"
          src="https://i.pravatar.cc/80?img=3"
          alt="User 3"
        />
      </div>

      <h2>Initials Fallback</h2>
      <p>Auto-extracted from <code>name</code>. No image needed.</p>
      <div style="display: flex; align-items: center; gap: 12px">
        <Avatar name="Chao Luo" />
        <Avatar name="Jane Doe" />
        <Avatar name="John" />
        <Avatar name="" />
      </div>

      <h2>Gender</h2>
      <p>
        <code>gender</code> prop: <code>male</code> (default), <code>female</code>.
      </p>
      <div style="display: flex; align-items: center; gap: 12px">
        <Avatar name="Chao Luo" gender="male" />
        <Avatar name="Jane Doe" gender="female" />
        <Avatar name="John" gender="male" />
        <Avatar name="Anna" gender="female" />
      </div>

      <h2>In Context</h2>
      <div style="display: flex; align-items: center; gap: 10px">
        <Avatar name="Chao Luo" />
        <div>
          <p style="margin: 0; font-weight: 600; font-size: 14px">Chao Luo</p>
          <p style="margin: 0; font-size: 12px; color: var(--color-neutral-11)">
            Frontend Engineer
          </p>
        </div>
      </div>
    </div>
  )
}
