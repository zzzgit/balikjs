# Components Color System Specification

Version 2.3.0

### Revision Notes (v2.3)

- Introduced the **semantic token layer** (`semantic.css`) sitting between the raw palette (`color.css`) and the components. It exposes a container-aware background hierarchy (`--b-bg-page` / `--b-bg-panel` / `--b-bg-control`), text hierarchy (`--b-text-primary/secondary/subtle`), border hierarchy (`--b-border` / `--b-border-strong`), and the **palette variant matrix** — each palette (accent/neutral/danger/success/warning) exposes `solid`, `surface`, `subtle`, and `outline` variants with alpha hover/active states that read identically over the page and over panel/sheet surfaces.
- **Uniform disabled state** — a single `--b-disabled-opacity: 0.5` fade applied on top of any variant (no gray recolor). The gray aliases `--color-disabled-fg` / `--color-disabled-border` are alpha-based so they read identically over any background.
- **Unified overlay scrim** — a single `--b-bg-overlay` for modal, sheet, and drawer backdrops (replaces the former modal/sheet split). Black-alpha `rgba(0,0,0,.6)` in both modes.
- **Focus tokens renamed** — `--color-focus-bg` / `--color-focus-border` → `--b-focus-bg` / `--b-focus-border`, plus a new `--b-focus-ring` for outline-based focus rings (Clipboard, Link, Fab).
- **Dead-token cleanup** — removed unused `--color-disabled-bg` and the `--b-pressed` / `--b-pressed-accent` alias duplicates (components reference `--b-color-pressed` / `--b-color-pressed-accent` directly).
- **Badge/Tag/FilterGroup variants** — Badge and Tag moved from a `solid` boolean to a 4-variant matrix (`solid`/`surface`/`subtle`/`outline`, default `subtle`); FilterGroup pills now render through `Button` (`variant`/`intent`) instead of ToggleGroup.

### Revision Notes (v2.2)

- **Outline variants are now background-transparent.** Button, Input, Textarea, and SelectPc outline variants no longer set a base `background-color` (previously `--b-bg` for Button, `--b-surface` for Input/Textarea/SelectPc); the page background shows through by default. Interaction feedback is unchanged — Button outline active still uses `--_color-tint-bg`, and Input/Textarea/SelectPc focus still uses `--b-focus-bg`. Tag and Badge outline variants were already transparent and remain unchanged.

### Revision Notes (v2.1)

- Introduced the **surface token system** (`--b-surface`, `--b-surface-raised`, `--b-surface-raised-hover`), mapping Radix neutral steps 2/3/4 to semantic surface roles.
- All floating surfaces (Card, Dialog, BottomSheet, Drawer, Popover, Toast, Tabs, BottomNavigation, StickyHeader, FilterGroup sticky bar, Select/SelectPc/DatePicker/PinInput fields, Toggle, ToggleGroup, Pagination, Steps, FileUpload, Checkbox/Radio controls, Switch thumb) now reference `--b-surface` instead of the page background.
- Raised controls (solid Input/Textarea) reference `--b-surface-raised`; hover/focus of raised controls reference `--b-surface-raised-hover`.
- `--b-color-pressed` now references `--b-surface-raised`; `--b-focus-bg` references `--b-surface-raised-hover`.
- Dark mode keeps the page at Radix step 1 (like light mode); the neutral scale flips automatically via the dark imports, and only `--b-fg` is forced to pure white via `:root.dark`.

### Revision Notes (v2.0)

- Complete replacement of the v1 algorithmic OKLCH derivation system with **Radix Colors 12-step scales**.
- All single-value anchor tokens (`--base-bg`, `--base-fg`, `--base-edge`, `--base-gray`) deleted and replaced by per-color 12-step semantic tokens. `--color-disabled-*` and `--color-focus-*` are retained as convenience tokens whose values now reference 12-step steps directly.
- Deleted the Per-Hue Coefficient Table — no longer needed. Radix Colors provides pre-validated, perceptually-even scales.
- `--_current-intent` single-seed pattern replaced by explicit per-step intent tokens (`--_color-solid`, `--_color-border`, etc.) in core components (Button, Input, Textarea, SearchInput, Select, SelectPc).
- Replaced all `color-mix()` / `oklch(from ...)` runtime derivations with direct 12-step references.

## 1. Overview and Philosophy

This component library uses **Radix Colors** as the foundational color system. Radix Colors provides pre-validated, perceptually-even 12-step scales for every color, with built-in light/dark mode support. The library adds a semantic alias layer on top for clean component authoring.

Core philosophy:

1. **Pre-validated Scales** — Radix Colors steps are hand-tuned by experts for perceptual correctness and WCAG contrast. No need for runtime contrast math or per-hue coefficient tables.
2. **Explicit State Mapping** — Interactive states (default, hover, active, disabled) map to specific Radix steps, documented once and reused across all components.
3. **Orthogonal Dimensioning** — Role, Intent, and State remain isolated as orthogonal dimensions. Components assign per-state step values per intent.
4. **Mobile-First Design** — This library targets touch interfaces. Interaction states rely on `:active` for tap feedback. Hover states are implemented only for components where `@media (hover: hover)` provides genuine value.

## 2. Token Architecture

### 2.0 File Structure & Import Chain

```
src/styles/
├── theme.css      ← Base palette: accent + neutral (generated by npm run theme)
├── color.css      ← @import theme.css + all semantic colors + --b-bg/--b-fg + disabled/scrim/focus tokens
├── semantic.css   ← Semantic layer: bg/text/border hierarchy + palette variant matrix
├── tokens.css     ← @import color.css + semantic.css + radius.css + sizing.css + typography.css + spacing.css + transition.css + shadow.css
├── radius.css     ← Border radius tokens
├── sizing.css     ← Abstract size levels + component sizing tokens
├── typography.css ← Font-size scale tokens
├── spacing.css    ← Spacing scale tokens
├── transition.css ← Transition timing tokens
├── shadow.css     ← Shadow/elevation tokens (--b-shadow-{sm,md,lg})
├── index.css      ← @import tokens.css + CSS reset
└── sizing.module.css
```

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

Each layer depends only on the one below it. Consumers need a single import: `import '@balikjs/mobile/styles.css'`.

### 2.1 Layer 0 — Radix Colors

Installed via `@radix-ui/colors` (npm package). Each color scale provides 12 CSS variables from step 1 (lightest) to step 12 (darkest), plus corresponding alpha variants. The library imports:

`theme.css`:
```
amber, mauve + their dark variants (and all alpha variants) — base palette, swappable
```

`color.css`:
```
red, green, amber (and their alpha variants) — fixed semantic colors
```

The raw variables are namespaced: `--amber-1` through `--amber-12`, `--mauve-1` through `--mauve-12`, etc.

### 2.2 Layer 1 — Semantic 12-Step Tokens

**`theme.css`** — Base palette tokens, the only file modified when switching themes:

| Family | Token Prefix | Radix Source |
|--------|-------------|-------------|
| Accent (brand) | `--color-accent-1~12` | `--amber-1~12` |
| Neutral (surfaces, text) | `--color-neutral-1~12` | `--mauve-1~12` |

**`color.css`** — Semantic intent tokens and global inheritable tokens (`@import './theme.css'`):

| Family | Token Prefix | Radix Source |
|--------|-------------|-------------|
| Info | `--color-info-1~12` | `var(--color-accent-*)` (follows accent) |
| Danger | `--color-danger-1~12` | `--red-1~12` |
| Success | `--color-success-1~12` | `--green-1~12` |
| Warning | `--color-warning-1~12` | `--amber-1~12` |
| Neutral Alpha | `--color-neutral-alpha-1~12` | `--mauve-a1~a12` |
| Global | `--b-bg`, `--b-fg` | `var(--color-neutral-1)`, `var(--color-neutral-12)` |
| Surfaces | `--b-surface`, `--b-surface-raised`, `--b-surface-raised-hover` | `var(--color-neutral-2/3/4)` |

`--color-info-*` references `--color-accent-*` (not any specific Radix scale), so it automatically follows whatever accent color is chosen in `theme.css`.

`--color-neutral-alpha-*` maps to `--mauve-a*` alpha variants. These provide semi-transparent neutral overlay colors that automatically invert between light and dark mode — in light mode they produce dark shadows, in dark mode they produce light elevation highlights. Used by `--b-shadow-{sm,md,lg}` for elevation.

### 2.3 Step Semantics

Each step in the 12-step scale has a consistent, documented role:

| Steps | Purpose | Example Usage |
|-------|---------|--------------|
| 1 | App background | `body` page background (`--b-bg`) |
| 2 | Subtle surface — cards, sheets, panels, popovers | `Card`, `Dialog`, `BottomSheet`, `Popover`, `Toast` bg (`--b-surface`) |
| 3 | Raised controls — solid inputs, toggles, chips | `Input`/`Textarea` solid bg, `Toggle` bg (`--b-surface-raised`) |
| 4 | Hover/focus of raised controls | Input focus bg, CloseButton hover (`--b-surface-raised-hover`) |
| 5 | Component background (active/pressed) | Button active tint |
| 6–7 | Borders (subtle/normal) | Input outline border, divider lines |
| 8 | Borders (hover/active) | Input focus border |
| 9 | Solid fill (normal) | Button solid bg, accent text |
| 10 | Solid fill (hover) | Button solid hover bg |
| 11 | Low-contrast text | Description text, muted labels |
| 12 | High-contrast text | Body text, headings, primary content |

### 2.4 Global Inheritable Tokens

The page-level tokens are defined in `color.css` and set on `body`, inherited by all children:

```css
--b-bg: var(--color-neutral-1);    /* global background (Radix step 1) */
--b-fg: var(--color-neutral-12);   /* global foreground */
```

Components inherit these by default from body. Individual components only override when intentional (e.g., a tooltip with dark background and light text).

### 2.5 Surface Tokens

Surface tokens give elevated surfaces a consistent contrast offset from the page background:

```css
--b-surface: var(--color-neutral-2);              /* cards, sheets, panels, popovers */
--b-surface-raised: var(--color-neutral-3);       /* solid inputs, toggles, chips */
--b-surface-raised-hover: var(--color-neutral-4); /* hover/focus of raised controls */
```

**Usage rule:** A component whose background sits *on the page* (Card, Dialog, BottomSheet, Drawer, Popover, Toast, BottomNavigation, Tabs, form fields) uses `--b-surface`. A control that reads as *raised above its surface* (solid Input/Textarea, Toggle, Progress track) uses `--b-surface-raised`. Text/glyphs that "cut out" a page-colored shape on a colored fill (button solid text, checkbox checkmark, tag text on accent) keep `--b-bg`.

In dark mode the neutral scale flips automatically via the Radix dark imports, so the page stays at step 1 and the surface tokens resolve to the corresponding dark steps with zero overrides. Only pure-white foreground is forced:

```css
:root.dark {
  --b-fg: #ffffff;
}
```

### 2.6 Semantic Layer (`semantic.css`)

Sits between the raw palette steps (`theme.css` / `color.css`) and the components. Components reference semantics (`--b-border`, `--b-text-secondary`, `--b-accent-solid-bg`, …) rather than raw steps, so a style survives wherever it is mounted and dark mode flips everything consistently.

**Background hierarchy (container-aware):**

| Token | Value | Role |
|-------|-------|------|
| `--b-bg-page` | `--color-neutral-1` | App page background |
| `--b-bg-panel` | `--color-neutral-2` | Cards, sheets, popovers, dialogs |
| `--b-bg-control` | `--color-neutral-3` | Form controls, raised controls |
| `--b-bg-control-hover` | `--color-neutral-4` | Hover of raised controls |

`--b-bg` → `--b-bg-page` and `--b-surface` → `--b-bg-panel` resolve through the hierarchy above (back-compat aliases).

**Text hierarchy:** `--b-text-primary` (`neutral-12`), `--b-text-secondary` (`neutral-11`), `--b-text-subtle` (`neutral-9`).

**Border hierarchy:** `--b-border` (`neutral-6`), `--b-border-strong` (`neutral-7`).

**Disabled:** uniform `--b-disabled-opacity: 0.5` fade on top of any variant; gray aliases are alpha-based.

### 2.7 Palette Variant Matrix

Each palette (accent / neutral / danger / success / warning) exposes four variants with alpha hover/active states so they read identically over the page background and over panel/sheet surfaces:

| Variant | Fill | Border | Text | Example tokens |
|---------|------|--------|------|----------------|
| `solid` | opaque step-9 fill | — | page bg | `--b-accent-solid-bg`, `--b-accent-solid-bg-hover`, `--b-accent-solid-fg` |
| `surface` | alpha-2 tint | alpha-6 | step-11 | `--b-accent-surface-bg`, `--b-accent-surface-border`, `--b-accent-surface-fg` |
| `subtle` | alpha-3 tint | — | step-11 | `--b-accent-subtle-bg`, `--b-accent-subtle-bg-hover`, `--b-accent-subtle-bg-active` |
| `outline` | transparent (alpha hover) | alpha-7 | step-11 | `--b-accent-outline-border`, `--b-accent-outline-bg-hover` |

Components assign a variant + intent per usage. Badge/Tag default to `subtle`; Button default intent uses the accent outline border; SelectPc/ToggleGroup/Input `default` intent uses the accent outline border and `neutral` the neutral outline border (tsumiki convention).

### 2.8 Disabled, Scrim, and Focus Tokens

Defined in `color.css`:

| Token | Value | Role |
|-------|-------|------|
| `--b-disabled-opacity` | `0.5` | Uniform fade on top of any variant |
| `--color-disabled-fg` | `--color-neutral-alpha-8` | Disabled text (alpha, background-agnostic) |
| `--color-disabled-border` | `--color-neutral-alpha-7` | Disabled border |
| `--b-bg-overlay` | `rgba(0,0,0,.6)` | Single backdrop scrim for modal/sheet/drawer (same value in both modes) |
| `--b-focus-bg` | `--b-surface-raised-hover` | Field focus background |
| `--b-focus-border` | `--color-accent-8` | Field focus border |
| `--b-focus-ring` | `--color-accent-8` | Focus ring (outline) for Link/Clipboard/Fab |

### 2.9 Non-Color Tokens

All non-color tokens retain the `--b-*` prefix:

| Category | Token |
|----------|-------|
| Typography | `--b-font-family`, `--b-font-size-{xs~xxl}`, `--b-line-height` |
| Spacing | `--b-spacing-{xxs~xxl}` |
| Sizing | `--b-level-primary-{xs~xxl}`, `--b-level-secondary-{xs~xxl}` |
| Component | `--b-comp-height-{xs~xxl}`, `--b-comp-font-size-{xs~xxl}`, `--b-comp-padding-{y,x}-{xs~xxl}`, `--b-comp-secondary-height-{xs~xxl}` |
| Border Radius | `--b-radius-l{1,2,3}-{xs~xxl}`, `--b-radius-round` |
| Container Padding | `--b-container-padding-{sm~xl}` |
| Transition | `--b-transition-fast`, `--b-transition-normal`, `--b-transition-overlay` |
| Shadow | `--b-shadow-{sm,md,lg}` (defined in `shadow.css`, driven by `--color-neutral-alpha-*`) |
| Z-Index | `--b-z-index-{base,dropdown,modal,toast}` |

## 3. Component-Level Token Pattern

Core components (Button, Input, Textarea, SearchInput, Select, SelectPc) define per-intent 12-step tokens that each variant/state references directly. This replaces the old `--_current-intent` single-seed pattern.

### Example: Button intent tokens

```css
.intentDefault {
  --_color-solid: var(--color-accent-9);
  --_color-solid-active: var(--color-accent-8);
  --_color-border: var(--color-accent-9);
  --_color-border-active: var(--color-accent-10);
  --_color-tint-bg: var(--color-accent-3);
}

.intentDanger {
  --_color-solid: var(--color-danger-9);
  --_color-solid-active: var(--color-danger-8);
  --_color-border: var(--color-danger-9);
  --_color-border-active: var(--color-danger-10);
  --_color-tint-bg: var(--color-danger-3);
}
```

### Variant/State references

```css
.solid {
  background-color: var(--_color-solid);
  border-color: var(--_color-solid);
  color: var(--b-bg);
}

.solid:active:not(:disabled) {
  background-color: var(--_color-solid-active);
  border-color: var(--_color-solid-active);
}

.outline {
  border-color: var(--_color-border);
  color: var(--b-fg);
}

.outline:active:not(:disabled) {
  background-color: var(--_color-tint-bg);
  border-color: var(--_color-border-active);
}
```

## 4. Orthogonal Dimensioning

The three independent dimensions remain:

**Final Style = Role × Intent × State**

### 4.1 Role (Visual Weight)

- **Outline** (Default) — Transparent background + accent border (`accent-9`). Secondary emphasis.
- **Solid** — Accent fill (`accent-9`) + white text (`neutral-1`). Primary call-to-action emphasis. *(Renamed from "Primary" in v2.)*

### 4.2 Intent (Semantic Meaning)

- **Default** — Standard actions, mapped to `--color-accent-*`.
- **Danger** — Destructive actions, mapped to `--color-danger-*`.

### 4.3 State (Interaction & Lifecycle)

- **Disabled** — Highest priority state. Always uses neutral steps: bg `neutral-3`, border `neutral-7`, fg `neutral-9`. Completely decoupled from Intent — Default and Danger render identically when disabled.
- **Active** — Applied via `:active`. Background/border step up by one 12-step level (e.g., `accent-7` → `accent-8` for border, `accent-9` → `accent-10` for solid). *(In the current Button implementation: border `accent-9` → `accent-10`, solid fill `accent-9` → `accent-8`.)*

## 5. Swapping Color Families

> **Choosing a palette — read this first:** Radix's [Composing a Palette → Choosing a brand scale](https://www.radix-ui.com/colors/docs/palette-composition/composing-a-palette#choosing-a-brand-scale) guide explains how to pick a brand scale and combine it with neutral/semantic scales so contrast and hierarchy hold up in both light and dark mode. Use it to decide on a scheme before swapping `theme.css` or a preset.

### 5.1 Using a preset

Ready-made semantic palettes (danger / warning / success) live in `src/styles/presets/`:

| File | Danger | Warning | Success |
|------|--------|---------|---------|
| `balanced.css` | tomato | amber | teal |
| `classic.css` | red | orange | green |
| `jewel.css` | ruby | amber | jade |
| `optimal.css` | tomato | yellow | teal |

Import a preset **after** the base stylesheet so its `:root` overrides win:

```js
import '@balikjs/mobile/styles.css'
import '@balikjs/mobile/styles/presets/classic.css'
```

Presets only remap the semantic tokens (`--color-danger-*`, `--color-warning-*`, `--color-success-*`); accent and neutral still come from `theme.css`. They `@import` scales from `@radix-ui/colors`, which is currently a devDependency — install it in the consuming app if your bundler resolves the `@import` at build time.

### 5.2 Generating a theme

To change the accent color, use the interactive theme generator:

```bash
npm run theme
```

This script presents 25 accent colors and 6 gray colors (rendered in their actual colors), displays a live preview, and generates a new `theme.css` configuration. Only `theme.css` needs to be modified — `color.css` references `--color-accent-*` (not a specific Radix scale), so `info` automatically follows the new accent. Component code requires zero changes.

Alternatively, manually edit `src/styles/theme.css`:

```css
/* Swap the @import for the desired Radix scale */
@import '@radix-ui/colors/teal.css';
@import '@radix-ui/colors/teal-alpha.css';
@import '@radix-ui/colors/teal-dark.css';
@import '@radix-ui/colors/teal-dark-alpha.css';
/* ... */
@import '@radix-ui/colors/gray.css';
@import '@radix-ui/colors/gray-alpha.css';
@import '@radix-ui/colors/gray-dark.css';
@import '@radix-ui/colors/gray-dark-alpha.css';

:root {
  --color-accent-1: var(--teal-1);
  /* ... */
  --color-accent-12: var(--teal-12);

  --color-neutral-1: var(--gray-1);
  /* ... */
  --color-neutral-12: var(--gray-12);
}
```

## 6. Reference Implementation

### theme.css (generated by `npm run theme`)

```css
@import '@radix-ui/colors/amber.css';
@import '@radix-ui/colors/amber-alpha.css';
@import '@radix-ui/colors/mauve.css';
@import '@radix-ui/colors/mauve-alpha.css';
@import '@radix-ui/colors/amber-dark.css';
@import '@radix-ui/colors/amber-dark-alpha.css';
@import '@radix-ui/colors/mauve-dark.css';
@import '@radix-ui/colors/mauve-dark-alpha.css';

:root {
  --color-accent-1: var(--amber-1);
  /* ... 2~11 */
  --color-accent-12: var(--amber-12);

  --color-neutral-1: var(--mauve-1);
  /* ... 2~11 */
  --color-neutral-12: var(--mauve-12);
}
```

### color.css

```css
@import './theme.css';
@import '@radix-ui/colors/red.css';
@import '@radix-ui/colors/red-alpha.css';
@import '@radix-ui/colors/green.css';
@import '@radix-ui/colors/green-alpha.css';
@import '@radix-ui/colors/amber.css';
@import '@radix-ui/colors/amber-alpha.css';

:root {
  --b-bg: var(--b-bg-page);
  --b-fg: var(--color-neutral-12);

  --b-surface: var(--b-bg-panel);
  --b-surface-raised: var(--b-bg-control);
  --b-surface-raised-hover: var(--b-bg-control-hover);

  --b-color-pressed: var(--b-surface-raised);        /* tappable rows, list items */
  --b-color-pressed-accent: var(--color-accent-3);   /* buttons, controls */

  --color-info-1: var(--color-accent-1);
  /* ... 2~11 */
  --color-info-12: var(--color-accent-12);

  --color-danger-1: var(--red-1);
  /* ... 1~12 */

  --color-success-1: var(--green-1);
  /* ... 1~12 */

  --color-warning-1: var(--amber-1);
  /* ... 1~12 */

  --color-neutral-alpha-1: var(--mauve-a1);
  /* ... 2~11 */
  --color-neutral-alpha-12: var(--mauve-a12);

  /* Disabled — uniform 50% opacity fade */
  --b-disabled-opacity: 0.5;
  --color-disabled-fg: var(--color-neutral-alpha-8);
  --color-disabled-border: var(--color-neutral-alpha-7);

  /* Focus */
  --b-focus-bg: var(--b-surface-raised-hover);
  --b-focus-border: var(--color-accent-8);
  --b-focus-ring: var(--color-accent-8);

  /* Overlay scrim — single backdrop value shared by modal, sheet, and drawer */
  --b-bg-overlay: rgba(0, 0, 0, 0.6);
}

/* Dark mode: page stays at step 1; the neutral scale flips via dark imports. */
:root.dark {
  --b-fg: #ffffff;
}
```

### tokens.css

```css
@import './color.css';
@import './semantic.css';

:root {
  /* Non-color tokens: sizing, spacing, radius, z-index, etc. */
  /* Shadow tokens are in shadow.css */
}
```

### Body

```css
body {
  color: var(--b-fg);
  background-color: var(--b-bg);
}
```

## 7. Summary of v1 → v2 Changes

| Item | v1 | v2 |
|------|----|----|
| Color foundation | OKLCH seed tokens with algorithmic derivation | Radix Colors 12-step pre-validated scales |
| Anchor tokens | `--base-bg`, `--base-fg`, `--base-edge`, `--base-gray` | Deleted. Replaced by `--color-{family}-{1..12}` |
| Disabled derivation | Computed from `--base-gray` via `oklch(from ...)` | Direct step references (`neutral-3/7/9`) |
| Focus colors | `--color-focus-bg`, `--color-focus-border` | `--b-focus-bg`, `--b-focus-border`, `--b-focus-ring` |
| Single-seed intent | `--_current-intent` + `color-mix()`/`oklch(from ...)` | Per-step intent tokens (`--_color-solid`, `--_color-border`, etc.) |
| Global colors | Hardcoded in body | `--b-bg` / `--b-fg` inheritable tokens |
| Per-hue coefficient table | Required for contrast safety | Deleted — Radix provides pre-validated scales |
| Role naming | "primary" | "solid" |
