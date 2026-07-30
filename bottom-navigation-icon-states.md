# BottomNavigation: icon active / inactive states

**Status:** Proposal — awaiting design decision before implementation
**Component:** `src/BottomNavigation/BottomNavigation.jsx`

---

## Problem

`BottomNavigationItem` accepts a single `icon` prop, which is a Solid JSX element
rendered verbatim:

```jsx
export function BottomNavigationItem(props) {
  const [local] = splitProps(props, ['icon', 'label', 'active', 'href', 'onClick'])
  // ...
  <span class={styles.icon}>{local.icon}</span>
}
```

The component already tracks an `active` state (exposed as `data-active` for
styling), but it has **no mechanism to switch the icon itself** based on that
state.

### Limitations

1. **No filled / outline switch.** A common mobile tab pattern is:
   - inactive tab → outline (stroke) icon
   - active tab → filled (solid) icon

   With the current API the consumer cannot express this. `active` only affects
   the icon *color* via CSS; the icon *rendering* (stroke vs. fill) is fixed at
   call time.

2. **No icon stroke width control.** Icons such as `lucide-solid` default to a
   `stroke-width` of `2`. There is no way for the component (or its consumers
   through a stable API) to thin the lines. Consumers are forced to hard-code a
   `strokeWidth` on every icon they pass in, which is repetitive and not
   discoverable.

### Consumer workarounds today (all unsatisfactory)

- Render two different `icon` values by tracking the route in the consumer:
  works, but duplicates routing knowledge already held by `active` and gives
  every app its own bespoke pattern.
- Wrap the icon in a container and drive `fill` / `stroke-width` via CSS
  `[data-active]` descendant selectors: brittle, leaks into component internals,
  and relies on the consumer styling the library's DOM.

---

## Goals

- Let the component render one icon when `active` and (optionally) another when
  inactive, with minimal API surface.
- Let consumers thin the icon stroke lines without per-icon props.
- Keep backward compatibility: existing `<BottomNavigationItem icon={...} />`
  usage must keep working.

---

## Proposed API

### Option A — `activeIcon` prop (recommended)

```jsx
<BottomNavigationItem
  icon={<Home />}
  activeIcon={<HomeFilled />}
  label="Home"
  active={isActive()}
/>
```

Rendering rule: `const shown = local.active && local.activeIcon ? local.activeIcon : local.icon`

- Backward compatible: `activeIcon` is optional.
- Explicit, declarative, easy to read.
- Consumer still chooses the icon sets (filled variants come from the icon lib).

### Option B — function form for `icon`

```jsx
<BottomNavigationItem
  icon={(active) => active ? <HomeFilled /> : <Home />}
  label="Home"
  active={isActive()}
/>
```

- Backward compatible: if `icon` is not a function, render it as-is.
- More flexible than A (can vary stroke width, size, rotation, etc. by state).
- Slightly less discoverable; requires a runtime `typeof` check.

### Stroke width

Provide a CSS custom property on the icon wrapper so consumers can thin lines
without touching the icon element:

```css
.icon svg {
  stroke-width: var(--balik-nav-icon-stroke-width, 2);
}
```

Consumers then set `--balik-nav-icon-stroke-width: 1.5` once. This keeps the
default (`2`) intact and needs no JS API change.

---

## Implementation notes

- Update `BottomNavigationItem` to select the icon by `active` (Option A, or a
  `typeof` branch for Option B). `active` is already split out locally.
- Add the `stroke-width` CSS custom property to `.icon svg` in
  `BottomNavigation.module.css`.
- Update `showcase/pages/BottomNavigationShowcase.jsx` to demonstrate both the
  active icon switch and the stroke-width token.
- Add a short JSDoc section documenting the new props.

---

## Open questions

1. Option A, B, or both?
2. Should the stroke-width token live on the root (`--balik-nav-icon-stroke-width`)
   or be per-item? (Root is simpler and matches "thin all nav icons" intent.)
3. Do we also want to expose `activeColor`/`inactiveColor` props, or is CSS
   `[data-active]` coloring sufficient? (Current `[data-active]` color rule
   already covers the common case.)
