# Design Document — @balikjs/mobile

## Overview

`@balikjs/mobile` is a mobile-first UI component library for Solid.js, built on top of Ark UI primitives. Styling is authored with CSS Modules and backed by a Radix Colors 12-step theming system.

---

## Technology Stack

| Area | Choice | Rationale |
|---|---|---|
| Framework | Solid.js ^1.9 | Fine-grained reactivity, small bundle |
| Headless primitives | Ark UI ^4 (`@ark-ui/solid`) | Accessible, composable, battle-tested |
| Styling engine | CSS Modules via Vite | Zero-runtime, scoped class names, native `composes:` support |
| Color system | Radix Colors 12-step scales (`@radix-ui/colors`) | Pre-validated perceptually-even scales, built-in dark mode |
| Design tokens | CSS custom properties | Framework-agnostic, zero-runtime theming |
| Build tool | Vite ^6 | Fast ESM builds, native CSS Modules handling |
| Test framework | Vitest + `@solidjs/testing-library` + jsdom | Idiomatic Solid testing |
| Language | JavaScript (ES2020+) with JSDoc | No TypeScript compilation overhead |
| Package manager | npm | Explicit decision (not pnpm) |

---

## Component Architecture

### Three-Layer Model

```
┌─────────────────────────────────────────────┐
│  Confirm    semantic simplification          │  ← thinnest API
├─────────────────────────────────────────────┤
│  Dialog     Ark UI Dialog wrapper + buttons  │  ← modal/sheet modes, built-in actions
├─────────────────────────────────────────────┤
│  BottomSheet (standalone)                    │  ← pure visual (slide-up sheet)
└─────────────────────────────────────────────┘
```

| Component | Layer | Responsibility |
|-----------|-------|---------------|
| **BottomSheet** | View | Pure visual — slides up from bottom. No business logic. Also used by Select and DatePicker. |
| **Dialog** | Hybrid | `mode="modal"` = Ark UI Dialog wrapper (centered); `mode="sheet"` = standalone non-modal `DialogSheet` overlay. Built-in Cancel/Confirm buttons. |
| **Confirm** | Semantic | Simplified wrapper around Dialog. Message in `children`. |

The former `Modal` component has been removed — its functionality is merged into `Dialog` via `mode="modal"`. BottomSheet is a pure leaf component — it never references Dialog or Confirm.

> **Sheet ≠ ark modal (why):** `mode="sheet"` is rendered by the standalone non-modal `DialogSheet` (`src/Dialog/DialogSheet.jsx`), not by the Ark UI dialog. The ark modal's scroll-lock (`@zag-js/remove-scroll`) pins `<body>` with `position: fixed` on iOS, which shrinks the layout viewport of an installed standalone PWA (~47px) so a bottom-anchored sheet ends above the real screen bottom. `DialogSheet` uses `BottomSheet`'s non-pinning mechanics (plain `overflow: hidden` scroll lock + the shared `@zag-js/focus-trap` stack), keeping sheet dialogs flush to the true screen bottom. `mode="modal"` stays on the full ark modal (a centered dialog is unaffected by the shrink). Both modes share the chrome in `src/Dialog/Dialog.module.css`.

### Dependency Chain

```
Confirm ──> Dialog ──> Ark UI Dialog (mode="modal")
                 └──> DialogSheet (mode="sheet"; non-ark overlay)

Select ──> BottomSheet

Picker ──> BottomSheet + PickerView

DatePicker ──> BottomSheet + PickerView

PickerView ──> (leaf — wheel physics in src/PickerView/wheel.js)
```

Select and DatePicker use BottomSheet directly with custom headers (buttons inline with title), not through the Dialog layer.

### PickerView / Picker

| Component | Layer | Responsibility |
|-----------|-------|---------------|
| **PickerView** | View | Inline multi-column wheel. `columns: { items: { label, value, disabled? }[], circular?, flex? }[]`, controlled `value: any[]`, `onValueChange(values, columnIndex)`. |
| **Picker** | Wrapper | PickerView inside BottomSheet with Cancel / title / Confirm header. Selection is buffered — `onConfirm(values)` fires only on confirm; any other dismissal discards the draft. |

Wheel animation model (Vant-style): the release position + momentum determine a final resting offset up-front, which is animated with a single GPU-composited CSS transition (`cubic-bezier(0.23, 1, 0.68, 1)`, 1000ms glide / 200ms snap). Flick detection uses a rolling ~300ms velocity window. Circular columns render three copies of the list and re-normalize to the middle copy at gesture boundaries. Disabled rows are skipped when snapping, preferring the direction of travel. Tapping a visible row selects it. DatePicker delegates its wheels to PickerView.

### Key Design Decisions

| # | Decision | Detail |
|---|----------|--------|
| 1 | Buttons live in Dialog | Cancel & Confirm in footer for both modes. Confirm further simplifies props. **Exceptions**: Select and DatePicker have buttons inline in the header row (iOS-style), not in the Dialog footer. |
| 2 | `description` discarded | Removed from all components. |
| 3 | `onOpenChange` unified | Both views use `(detail: { open: boolean }) => void`. |
| 4 | backdropBlur | Default `true` on both BottomSheet and Dialog. |
| 4a | draggable | BottomSheet only. Default `true` — renders a grabber; the whole header (grabber and optional `title`) is the drag surface, so dragging it down past 30% of the sheet height (or a fast downward flick) closes the sheet. Upward drag rubber-bands. `draggable={false}` hides the grabber and disables the gesture but still renders `title` if provided. When `dismissible={false}`, the header still tracks the finger but never closes. |
| 5 | BEM class names | Controlled by compile-time flag `BALIK_BEM=false`. |
| 6 | `data-part` attributes | All custom components expose `data-part` for CSS hooks. |
| 7 | Border-radius & animation | Dialog's sheet mode shares token values with BottomSheet for visual consistency. |

### Dialog

| Prop | Type | Required | Notes |
|------|------|----------|-------|
| `mode` | `'sheet'` \| `'modal'` | No | Default `'sheet'` |
| `open` | `boolean` | Yes | |
| `title` | `string` | Convention-yes | Should always be provided per usage convention |
| `showCancel` | `boolean` | No | Default `true` |
| `showConfirm` | `boolean` | No | Default `true` |
| `cancelLabel` | `string` | No | Default `"Cancel"` |
| `confirmLabel` | `string` | No | Default `"Confirm"` |
| `onCancel` | `() => void` | No | Fires, then auto-closes |
| `onConfirm` | `() => void` | No | Fires, does NOT auto-close |
| `loading` | `boolean` | No | Default `false`; disables Cancel + backrop + close × |
| `danger` | `boolean` | No | Default `false`; affects Confirm button only |
| `backdropDismissible` | `boolean` | No | Default `true`; both modes |
| `backdropBlur` | `boolean` | No | Default `true`; backrop blur effect |
| `closeable` | `boolean` | No | Default `true`; modal mode only |

Button layout: `[Cancel] [Confirm]` in footer, right-aligned (`flex-end`) with inset padding. Cancel = `outline`, Confirm = `solid`. Danger only affects Confirm. Single-button mode auto-centers.

### Callback contract (Dialog / Confirm)

The callbacks form an **increasingly high-level** ladder, each a refinement of the previous:

| Callback | Level | Fires |
|---|---|---|
| `onOpenChange({ open })` | raw state sync | Every interaction-initiated open/close (backdrop, Escape, buttons via Ark). |
| `onClose()` | close cleanup | Every open → closed transition, including confirm-triggered programmatic closes (in controlled mode, observed via the `open` signal). |
| `onCancel()` | cancel intent | Only an **explicit cancel**: Cancel button, × trigger, Escape, backdrop dismissal. Confirm-triggered closes never report a cancel. |
| `onConfirm()` | confirm intent | Confirm button only. Pure external callback — it does **not** auto-close. |
| `onOpen()` | open intent | Every closed → open transition. |

**General rule:** always reach for the highest-level callback you need —
- `onCancel` / `onConfirm` first (business intent);
- fall back to `onClose` for close cleanup (analytics, state reset);
- use `onOpenChange` only for raw open/close control (e.g. syncing a signal).

`Confirm` inherits the contract and adds nothing — `onConfirm`/`onCancel` pass straight through; backdrop/Escape dismissal also surfaces as `onCancel`. `BottomSheet` exposes only the raw tier (`onOpen`/`onClose`/`onOpenChange`) — it has no cancel concept.

### Confirm

Wraps **Dialog**. Sheet mode is default. Default `title: "Confirm"` (override via `title` prop) — message goes in `children`. `closeable` always `false`.

| Prop | Type | Required | Notes |
|------|------|----------|-------|
| `mode` | `'sheet'` \| `'modal'` | No | Default `'sheet'` |
| `open` | `boolean` | Yes | |
| `title` | `string` | No | Default `"Confirm"` |
| `confirmLabel` | `string` | No | Default `"Confirm"` |
| `cancelLabel` | `string` | No | Default `"Cancel"` |
| `danger` | `boolean` | No | Default `false` |
| `loading` | `boolean` | No | Default `false` |
| `onConfirm` | `() => void` | No | |
| `onCancel` | `() => void` | No | Presence determines 1-button vs 2-button |
| `onOpenChange` | `({ open: boolean }) => void` | No | |

1-button variant: if `onCancel` is not set, single centered Confirm button via `footerClass`.

---

## CLI

`@balikjs/mobile` ships with a minimal CLI for project scaffolding tasks.

### `npx balik theme init`

Interactive theme generator. Picks an accent color and gray base from Radix Colors, then writes `theme.css` to the current directory.

```
npx balik theme init
```

The generated `theme.css` maps `--color-accent-*` and `--color-neutral-*` CSS custom properties to the chosen Radix Colors scales. Import it before your balik components:

```css
@import './theme.css';
@import '@balikjs/mobile/styles.css';
```

---

## Imperative Confirm

`confirm(options)` opens a confirmation dialog programmatically and returns a promise. No JSX markup or signal wiring needed — call it from any event handler, async function, or middleware. Confirm has **no title** — the context is communicated through the dialog's content area.

```js
import { confirm } from '@balikjs/mobile'

async function handleDelete() {
  try {
    await confirm({
      danger: true,
      confirmLabel: 'Delete',
    })
    // user confirmed — perform the deletion
  } catch (err) {
    if (err.code === 'CANCEL') {
      // user cancelled
    }
  }
}
```

| Option | Type | Default | Notes |
|--------|------|---------|-------|
| `confirmLabel` | `string` | `"Confirm"` | |
| `cancelLabel` | `string` | `"Cancel"` | |
| `danger` | `boolean` | `false` | Red confirm button |
| `noCancel` | `boolean` | `false` | Single centered confirm button |
| `children` | `JSX.Element` | — | Body content |
| `mode` | `'sheet'` \| `'modal'` | `'sheet'` | |

The promise **resolves** when the user taps Confirm and **rejects** (with `err.code === 'CANCEL'`) when the user taps Cancel or the backdrop.

---

## Styling Architecture

### CSS Modules

Components use CSS Modules (`.module.css` files). Vite processes these at build time, scoping class names and extracting static stylesheets — no runtime injection. Components import styles as objects:

```jsx
import styles from './Button.module.css'

function Button(props) {
  return (
    <ark.button class={cn(styles.base, roles[variant], intents[intent], sizes[size])}>
      {props.children}
    </ark.button>
  )
}
```

Variant classes are static CSS classes within the module. The `cn()` utility merges module classes with BEM classes (for debugging / external overrides):

```
class="balik-button balik-button--solid balik-button--md <css-module-hash> <css-module-hash> custom-class"
```

### Shared Sizing via `composes:`

CSS Modules' `composes:` feature is used in `src/styles/sizing.module.css` to share the primary component sizing pattern across Input, Button, Select, SelectPc, and Textarea:

```css
/* sizing.module.css */
.b-sz-primary-md {
  height: var(--b-comp-height-md);
  line-height: var(--b-comp-line-height-md);
  padding: var(--b-comp-padding-y-md) var(--b-comp-padding-x-md);
  font-size: var(--b-comp-font-size-md);
}

/* Button.module.css */
.sizeMd {
  composes: b-sz-primary-md from '../styles/sizing.module.css';
  border-radius: var(--b-radius-l1-md);
}
```

### Design Tokens

All design tokens are defined as CSS custom properties. The system uses a layered file architecture with a clear import chain:

```
index.css → tokens.css → color.css → theme.css
              ├── semantic.css
              ├── radius.css
              ├── sizing.css
              ├── typography.css
              ├── spacing.css
              ├── transition.css
              └── shadow.css
```

Each layer depends only on the one below it:

- **`theme.css`** (base palette) — Imports Radix Colors for accent and neutral gray. Defines `--color-accent-{1-12}` and `--color-neutral-{1-12}`. The only file modified when switching themes. Generated interactively via `npm run theme`.
- **`color.css`** (semantic colors) — Imports `theme.css` + Radix Colors for red/green/amber. Defines `--color-info/danger/success/warning-{1-12}`, `--color-neutral-alpha-{1-12}` (alpha overlay tokens for shadows/elevation), global inheritable tokens `--b-bg`/`--b-fg`, the disabled/focus tokens, and the overlay scrims.
- **`semantic.css`** (semantic layer) — Sits between the raw palette steps and the components. Defines the container-aware background hierarchy (`--b-bg-page/panel/control`), text hierarchy (`--b-text-primary/secondary/subtle`), border hierarchy (`--b-border`/`--b-border-strong`), and the **palette variant matrix** — each palette (accent/neutral/danger/success/warning) exposes `solid`/`surface`/`subtle`/`outline` variants with alpha hover/active states.
- **`tokens.css`** (aggregator) — Imports `color.css`, `semantic.css`, `radius.css`, `sizing.css`, `typography.css`, `spacing.css`, `transition.css`, `shadow.css`. Defines remaining tokens: container padding, z-index, font family, line height.
- **`radius.css`** — Border radius tokens (`--b-radius-l{1/2/3}-{size}`, `--b-radius-round`). Theme presets are in the standalone `radius-presets.css` (not imported by default).
- **`sizing.css`** — Abstract size levels (`--b-level-*`) and component sizing tokens (`--b-comp-*`).
- **`typography.css`** — Font size scale (`--b-font-size-{xs~xxl}`).
- **`spacing.css`** — Spacing scale (`--b-spacing-{xxs~xxl}`).
- **`transition.css`** — Transition timing tokens (`--b-transition-fast/normal/overlay`).
- **`shadow.css`** — Shadow/elevation tokens (`--b-shadow-{sm,md,lg}`). Values reference `--color-neutral-alpha-*` which automatically invert between light and dark mode.
- **`index.css`** (entry) — Imports `tokens.css` + modern CSS reset.

- **Radix Colors** (Layer 0) — imported from `@radix-ui/colors` package. Each scale provides 12 pre-validated CSS variables (`--amber-1` through `--amber-12`, etc.).
- **Component-Level Tokens** — `--_*` prefix for scoped component variables (e.g., `--_color-solid`, `--_border-radius`).

### Modern CSS Reset

A modern, zero-specificity CSS reset is included in `src/styles/index.css`. Key principles:

- **`:where()`** — Wraps resets that consumers may want to override, keeping specificity at 0.
- **No vendor prefixes** — Targets modern mobile browsers exclusively.
- **Modern properties** — `text-wrap: pretty/balance`, `overflow-wrap: break-word`, `max-inline-size`, `appearance: none`.
- **No legacy support** — No `-ms-`, no float clears, no IE hacks.

### Modern CSS Only

All CSS authored in this project uses modern syntax:

- **Layout**: Flexbox. No floats.
- **Spacing**: `gap`, `margin-inline`, `padding-block` where appropriate.
- **Typographic**: `text-wrap`, `overflow-wrap`, `hyphens`.
- **Interactive**: `:active` as the primary touch feedback. `touch-action: manipulation` for tap delay elimination.
- **Custom properties**: All design tokens. No Sass/Less/variables.
- **Selectors**: `:where()`, `:is()`, `:has()` where expressiveness matters.

No autoprefixer, no PostCSS. Vite runs basic minification only.

### Overscroll utility: `.scroller`

A scroll region that should feel like a native iOS list (iOS 16+) bounces at
its top/bottom edges, but the gesture is contained: it never chains past the
region to the locked page. Regions opt in with the global `.scroller` class
(`overscroll-behavior: contain`), defined once in `src/styles/index.css` and
shipped in `dist/styles.css`:

```jsx
<div class={`${myScrollClass} scroller`}>
```

Two knobs, and only one of them is this library's:

- **Library-provided — `.scroller` class (`overscroll-behavior: contain`).**
  Add it to a scroll region that should keep native rubber-band overscroll.
  The class out-ranks any element-level default by specificity (class >
  element), so it wins deterministically.
- **App-owned — hard-edge default (`overscroll-behavior: none`).** The
  companion "every container is a hard edge" rule is an app-shell decision
  and intentionally NOT part of the library reset. Apps that lock the document
  (e.g. `html, body { overflow: hidden }`) usually add
  `div { overscroll-behavior: none }` so no rubber banding or scroll chaining
  happens anywhere; `.scroller` then restores it exactly where a native-feel
  list is wanted. Because `.scroller` beats the element rule by specificity,
  the two rules compose without an app overriding the library.

Conventions:

- `.scroller` is a **plain global class** (not a CSS-module class), so any
  scroll region — library- or app-owned — can opt in by adding `scroller`
  next to its own class. There is exactly one definition, and many consumers.
- Do **not** set `overscroll-behavior` in a region's own class when it also
  uses `.scroller` — a CSS-module class and `.scroller` would tie on
  specificity (both single-class) and fall back to stylesheet order.
- Library-owned scroll surfaces that need contained bounce but do not want
  the list semantics may set `overscroll-behavior: contain` internally
  (e.g. the Dialog body).
- The library's own Select list is tagged `.scroller` internally.

Why `overscroll-behavior` (not inherited) + `contain` (not `auto`): a single
element-level rule covers every scroll container, and bounce stays inside the
list without shoving the surrounding page or adjacent regions.

### CSS Distribution

- All static styles (tokens + modern reset + global utilities such as
  `.scroller`) live in `src/styles/index.css`
- Vite bundles this into `dist/styles.css` during build
- Consumers import once: `import '@balikjs/mobile/styles.css'`
- The `package.json` exports field maps `./styles.css` → `./dist/styles.css`
- `sideEffects: ["./dist/styles.css"]` prevents bundlers from tree-shaking the CSS import

### Component-Specific Styles

CSS Modules are bundled by Vite at build time. All class names are resolved and CSS extracted during the build phase — no runtime style injection. The static `styles.css` file is for design tokens, global resets, and global utilities only.

---

## Project Structure

```
src/
├── index.js                    # Library entry: re-exports components + imports styles
├── styles/
│   ├── index.css               # Main CSS entry: @import tokens + global resets
│   ├── tokens.css               # Aggregator: @import color + semantic + radius + sizing + typography + spacing + transition + shadow
│   ├── color.css                # @import theme.css + semantic colors + --b-bg/--b-fg + disabled/scrim/focus tokens
│   ├── semantic.css             # Semantic layer: bg/text/border hierarchy + palette variant matrix
│   ├── radius.css               # Border radius tokens (L1/L2/L3)
│   ├── radius-presets.css       # Optional theme presets (sharp, compact, pill) — not imported by default
│   ├── shadow.css               # Shadow/elevation tokens (--b-shadow-{sm,md,lg})
│   ├── sizing.css               # Abstract size levels + component sizing tokens
│   ├── typography.css           # Font-size scale tokens
│   ├── spacing.css              # Spacing scale tokens
│   ├── transition.css           # Transition timing tokens
│   ├── theme.css                # Base palette: accent + neutral (generated by npm run theme)
│   └── sizing.module.css        # Shared primary component size classes
├── Button/
│   ├── Button.jsx              # Component implementation
│   └── Button.module.css       # Scoped styles (CSS Module)
└── <Component>/
    ├── <Component>.jsx
    └── <Component>.module.css
```

### Component File Conventions

- Each component lives in its own `src/<Component>/` directory
- `<Component>.jsx` contains the implementation
- `<Component>.module.css` contains scoped styles
- If a component needs internal sub-components, they go in the same directory
- Shared utilities go in `src/utils/`

---

## Component Roadmap

All components implemented.

---

## Build & Distribution

### Build Output

```
dist/
├── index.js          # ESM bundle (minified, tree-shakeable)
└── styles.css        # Aggregated static CSS (tokens + resets)
```

### Package Exports

```json
{
  "exports": {
    ".": { "solid": "./dist/index.js", "import": "./dist/index.js" },
    "./styles.css": "./dist/styles.css"
  }
}
```

### Consumer Usage

```jsx
import { Button } from '@balikjs/mobile'
import '@balikjs/mobile/styles.css'
```

---

## Decisions — Deferred

| Item | Reason |
|---|---|
| TypeScript `.d.ts` generation | Not needed yet; JSDoc provides enough hints |
| ESLint / Prettier | Removed. No tooling preference at this stage |
| GitHub Actions CI | Not set up |
| Version management (changesets) | Not needed in 0.0.x phase |
| Documentation site (Storybook, Vitepress) | Not needed yet |

---

## Testing Strategy

- **Framework**: Vitest + `@solidjs/testing-library` + jsdom
- **Pattern**: Per-component test file in `test/<Component>.test.jsx`
- **Cleanup**: Explicit `afterEach(cleanup)` in each test file
- **Coverage focus**: Rendering, props passthrough, variant/class application, native attribute forwarding

---

## Design Tokens Reference

### Colors (Radix Colors 12-Step System — see `color-specification.md`)

All color tokens are based on Radix Colors 12-step scales with a semantic alias layer.

**Semantic Color Families:**

| File | Family | Token Prefix | Radix Source |
|------|--------|-------------|-------------|
| `theme.css` | Accent (brand) | `--color-accent-*` | swappable (default: `--amber-*`) |
| `theme.css` | Neutral (surfaces, text) | `--color-neutral-*` | swappable (default: `--mauve-*`) |
| `color.css` | Info | `--color-info-*` | `var(--color-accent-*)` |
| `color.css` | Danger | `--color-danger-*` | `--red-*` |
| `color.css` | Success | `--color-success-*` | `--green-*` |
| `color.css` | Warning | `--color-warning-*` | `--amber-*` |
| `color.css` | Neutral Alpha | `--color-neutral-alpha-*` | `--mauve-a*` |

**Global Inheritable Tokens:**

| Token | Value | Role |
|-------|-------|------|
| `--b-bg` | `var(--b-bg-page)` | Global background (set on `body`) |
| `--b-fg` | `var(--color-neutral-12)` | Global foreground (set on `body`) |

**Semantic Layer (`semantic.css`) — see `color-specification.md §2.6–2.8`:**

The semantic layer gives components stable, mount-agnostic names. Highlights:

- **Background hierarchy:** `--b-bg-page` → `--b-bg-panel` → `--b-bg-control` (container-aware; `--b-surface` aliases `--b-bg-panel`).
- **Text hierarchy:** `--b-text-primary` / `--b-text-secondary` / `--b-text-subtle`.
- **Border hierarchy:** `--b-border` / `--b-border-strong`.
- **Palette variant matrix:** each palette (accent/neutral/danger/success/warning) exposes `solid` / `surface` / `subtle` / `outline` variants (e.g. `--b-accent-solid-bg`, `--b-accent-subtle-bg`, `--b-accent-outline-border`) with alpha hover/active states.

**Disabled / Scrim / Focus tokens (`color.css`):**

| Token | Value | Role |
|-------|-------|------|
| `--b-disabled-opacity` | `0.5` | Uniform fade on top of any variant |
| `--color-disabled-fg` | `--color-neutral-alpha-8` | Disabled text |
| `--color-disabled-border` | `--color-neutral-alpha-7` | Disabled border |
| `--b-bg-overlay` | `rgba(0,0,0,.6)` | Single backdrop scrim for modal/sheet/drawer (same value in both modes) |
| `--b-focus-bg` | `--b-surface-raised-hover` | Field focus background |
| `--b-focus-border` | `--color-accent-8` | Field focus border |
| `--b-focus-ring` | `--color-accent-8` | Focus ring for outline-only controls |

**Neutral Alpha Overlay Tokens:**

| Token | Value | Role |
|-------|-------|------|
| `--color-neutral-alpha-1~12` | `var(--mauve-a*`) | Semi-transparent overlays for shadows/elevation. Auto-invert between light (dark shadow) and dark (light highlight) modes. |

**Step Semantics:**

| Step | Purpose | Example |
|------|---------|---------|
| 1 | App / panel bg | `body`, `Card`, `Drawer` |
| 2 | Subtle bg | Hovered list items |
| 3–4 | Component bg (normal/hover) | Input solid bg, raised-control focus |
| 5 | Component bg (active) | Button active tint |
| 6–7 | Borders (subtle/normal) | Input outline border, dividers |
| 8 | Borders (hover/active) | Input focus border |
| 9 | Solid fill (normal) | Button solid bg, accent text |
| 10 | Solid fill (hover) | Button solid hover |
| 11 | Low-contrast text | Descriptions, muted labels |
| 12 | High-contrast text | Body text, headings |

For the full color specification, step semantics documentation, and color family swapping guide, see `color-specification.md`.

### Typography

| Token | Value |
|---|---|---|
| `--b-font-size-xs` | `10px` |
| `--b-font-size-sm` | `12px` |
| `--b-font-size-md` | `14px` |
| `--b-font-size-lg` | `16px` |
| `--b-font-size-xl` | `20px` |
| `--b-font-size-xxl` | `24px` |
| `--b-line-height` | `1.5` |
| `--b-comp-font-size-xs` | `12px` |
| `--b-comp-font-size-sm` | `14px` |
| `--b-comp-font-size-md` | `14px` |
| `--b-comp-font-size-lg` | `16px` |
| `--b-comp-font-size-xl` | `18px` |
| `--b-comp-font-size-xxl` | `20px` |
| `--b-comp-line-height-xs` | `16px` |
| `--b-comp-line-height-sm` | `20px` |
| `--b-comp-line-height-md` | `20px` |
| `--b-comp-line-height-lg` | `24px` |
| `--b-comp-line-height-xl` | `28px` |
| `--b-comp-line-height-xxl` | `30px` |

### Spacing & Sizing

See `sizing-specification.md` for the full Height-Anchored Sizing formula and Primary/Secondary component categorization.

### Border Radius

See `border-radius-specification.md` for the Concentric Border Radius System specification.

### Shadow

Shadow tokens are defined in `shadow.css` and use `--color-neutral-alpha-*` values. These automatically invert between light mode (dark shadows) and dark mode (light elevation highlights) via Radix Colors' built-in dark mode support.

| Token | Value |
|---|---|
| `--b-shadow-sm` | `0 1px 2px var(--color-neutral-alpha-6)` |
| `--b-shadow-md` | `0 4px 12px var(--color-neutral-alpha-8)` |
| `--b-shadow-lg` | `0 8px 24px var(--color-neutral-alpha-10)` |

### Z-Index

| Token | Value |
|---|---|
| `--b-z-index-base` | `0` |
| `--b-z-index-dropdown` | `100` |
| `--b-z-index-modal` | `200` |
| `--b-z-index-toast` | `300` |
