# Components Sizing and Spacing Specification White Paper

Version 2.1.0

## 1. Overview and Philosophy

This document establishes the sizing and spatial architecture for our UI component system. The core design principle is **Height-Anchored Sizing** supported by two global, component-agnostic size level sequences: **Primary** (step = 4px) and **Secondary** (step = 2px).

At every shared size token, the Secondary height is exactly half the Primary height. This guarantees a consistent, predictable visual hierarchy across all components.

## 2. Global Size Level Sequences

### 2.1 Primary Sequence (step = 4px)

| Token | Value | CSS Variable |
|---|---|---|
| xs | 32px | `--b-level-primary-xs` |
| sm | 36px | `--b-level-primary-sm` |
| md | 40px | `--b-level-primary-md` |
| lg | 44px | `--b-level-primary-lg` |
| xl | 48px | `--b-level-primary-xl` |
| xxl | 64px | `--b-level-primary-xxl` |

### 2.2 Secondary Sequence (step = 2px, half of Primary)

| Token | Value | CSS Variable |
|---|---|---|
| xs | 16px | `--b-level-secondary-xs` |
| sm | 18px | `--b-level-secondary-sm` |
| md | 20px | `--b-level-secondary-md` |
| lg | 22px | `--b-level-secondary-lg` |
| xl | 24px | `--b-level-secondary-xl` |
| xxl | 32px | `--b-level-secondary-xxl` |

## 3. Component Categorization

Components are assigned to either the Primary or Secondary sequence based on their spatial role:

### Primary Components (4px step)

**Button, Input, Select, SelectPc, SearchInput, Textarea, PinInput, Clipboard, DatePicker, CloseButton, Spinner, Avatar**

These serve as key interactive triggers, form entry elements, or prominent identity markers. They follow strict height anchoring to ensure seamless alignment when placed side-by-side.

### Secondary Components (2px step)

**Badge, Tag, Checkbox, Switch, Radio**

These serve supporting, contextual, or metadata roles. Their dimensions are intentionally scaled down compared to Primary components at the same size token.

## 4. Secondary Component Shape Rules

- **Square components** (Checkbox, Radio): `width = height`
- **Rectangular components** (Badge, Switch track): `width = 2 × height`
- **Content-driven components** (Tag): `min-width = 2 × height`

## 5. Primary Component Sizing Architecture

The physical height of a Primary component is determined by its formula:

```
Total Height = Line Height + (Vertical Padding * 2) + (Border Width * 2)
```

For all Primary components, the border width is set to a constant **1px** (2px total for top and bottom borders).

### 5.1 Primary Component Specs Across 6 Size Steps

#### Size Token: `xs`

| Property | Value |
|---|---|
| Height | 32px |
| Font Size | 12px |
| Line Height | 16px |
| Vertical Padding | 7px |
| Horizontal Padding | 8px |

#### Size Token: `sm`

| Property | Value |
|---|---|
| Height | 36px |
| Font Size | 14px |
| Line Height | 20px |
| Vertical Padding | 7px |
| Horizontal Padding | 12px |

#### Size Token: `md` (Default)

| Property | Value |
|---|---|
| Height | 40px |
| Font Size | 14px |
| Line Height | 20px |
| Vertical Padding | 9px |
| Horizontal Padding | 16px |

#### Size Token: `lg`

| Property | Value |
|---|---|
| Height | 44px |
| Font Size | 16px |
| Line Height | 24px |
| Vertical Padding | 9px |
| Horizontal Padding | 20px |

#### Size Token: `xl`

| Property | Value |
|---|---|
| Height | 48px |
| Font Size | 18px |
| Line Height | 28px |
| Vertical Padding | 9px |
| Horizontal Padding | 24px |

#### Size Token: `xxl`

| Property | Value |
|---|---|
| Height | 64px |
| Font Size | 20px |
| Line Height | 30px |
| Vertical Padding | 16px |
| Horizontal Padding | 32px |

## 6. Secondary Component Sizing

### 6.1 Badge (Rectangular, min-width = 2 × height)

| Token | Height | Min Width | Font Size |
|---|---|---|---|
| xs | 16px | 32px | 10px |
| sm | 18px | 36px | 10px |
| md | 20px | 40px | 11px |
| lg | 22px | 44px | 12px |
| xl | 24px | 48px | 13px |
| xxl | 32px | 64px | 16px |

### 6.2 Switch (Rectangular, track width = 2 × track height)

| Token | Track | Thumb | Thumb Travel | Gap | Row Min Height |
|---|---|---|---|---|---|
| xs | 16×32px | 12×12px | 16px | 8px | `--b-comp-height-xs` (32px) |
| sm | 18×36px | 14×14px | 18px | 9px | `--b-comp-height-sm` (36px) |
| md | 20×40px | 16×16px | 20px | 10px | `--b-comp-height-md` (40px) |
| lg | 22×44px | 18×18px | 22px | 11px | `--b-comp-height-lg` (44px) |
| xl | 24×48px | 20×20px | 24px | 12px | `--b-comp-height-xl` (48px) |
| xxl | 32×64px | 28×28px | 32px | 16px | `--b-comp-height-xxl` (64px) |

Thumb offset is always 2px. Track radius = track height ÷ 2.

### 6.3 Tag (Content-driven, min-width = 2 × height)

| Token | Height | Min Width | Font Size |
|---|---|---|---|
| xs | 16px | 32px | 10px |
| sm | 18px | 36px | 11px |
| md | 20px | 40px | 12px |
| lg | 22px | 44px | 13px |
| xl | 24px | 48px | 14px |
| xxl | 32px | 64px | 16px |

### 6.4 Checkbox (Square, width = height)

| Token | Control | Icon | Gap | Row Min Height |
|---|---|---|---|---|
| xs | 16×16px | 10px | 8px | `--b-comp-height-xs` (32px) |
| sm | 18×18px | 11px | 9px | `--b-comp-height-sm` (36px) |
| md | 20×20px | 12px | 10px | `--b-comp-height-md` (40px) |
| lg | 22×22px | 13px | 11px | `--b-comp-height-lg` (44px) |
| xl | 24×24px | 14px | 12px | `--b-comp-height-xl` (48px) |
| xxl | 32×32px | 18px | 16px | `--b-comp-height-xxl` (64px) |

### 6.5 Radio (Square, width = height)

| Token | Control | Dot | Gap | Row Min Height |
|---|---|---|---|---|
| xs | 16×16px | 8×8px | 8px | `--b-comp-height-xs` (32px) |
| sm | 18×18px | 9×9px | 9px | `--b-comp-height-sm` (36px) |
| md | 20×20px | 10×10px | 10px | `--b-comp-height-md` (40px) |
| lg | 22×22px | 11×11px | 11px | `--b-comp-height-lg` (44px) |
| xl | 24×24px | 12×12px | 12px | `--b-comp-height-xl` (48px) |
| xxl | 32×32px | 16×16px | 16px | `--b-comp-height-xxl` (64px) |

## 7. Avatar Sizing (Primary Sequence, Square)

| Token | Size | Font Size |
|---|---|---|
| xs | 32×32px | 14px |
| sm | 36×36px | 16px |
| md | 40×40px | 18px |
| lg | 44×44px | 20px |
| xl | 48×48px | 22px |
| xxl | 64×64px | 28px |

## 8. CloseButton Sizing (Primary Sequence, Square)

| Token | Size | Icon |
|---|---|---|
| xs | 32×32px | 16×16px |
| sm | 36×36px | 18×18px |
| md | 40×40px | 20×20px |
| lg | 44×44px | 22×22px |
| xl | 48×48px | 24×24px |
| xxl | 64×64px | 32×32px |

## 9. CSS Custom Properties Architecture

Each component references the appropriate sequence via CSS custom properties:

Primary components:
```css
.sizeMd {
  height: var(--b-comp-height-md);          /* = var(--b-level-primary-md) */
  font-size: var(--b-comp-font-size-md);
  line-height: var(--b-comp-line-height-md);
  padding: var(--b-comp-padding-y-md) var(--b-comp-padding-x-md);
}
```

Secondary components:
```css
.sizeMd {
  --_ctrl-size: var(--b-comp-secondary-height-md);  /* = var(--b-level-secondary-md) */
}
```

This ensures each component's size system references the global abstract sequences without hardcoding pixel values.

## 10. Container Padding Specification

Containers (**Card, Dialog, BottomSheet, Section**) do not use component-level height anchoring. Instead, container inner padding is governed by a dedicated spacing scale designed for layout density and hierarchy.

### 10.1 Container Size Steps and Padding Values

| Size Token | Padding | Use Cases |
|---|---|---|---|
| sm | 12px | Dropdown menus, tooltips, compact popovers, dense list items |
| md | 16px | Standard cards, form field groups, popover panels |
| lg | 24px | Main content cards, modal dialog bodies, slide-over panels |
| xl | 32px | Modal headers/footers in large layouts, hero section containers |

## 11. Edge Element Padding (Grabber / Icon)

Standard padding assumes text/content begins directly at the boundary. When an **edge element** — a grabber, a prefix/suffix icon, or a trailing indicator — occupies that boundary, the padding on that side must be handled specially. Otherwise the element "floats" too far inside, detached from the edge it belongs to.

Two complementary treatments exist:

| Edge position | Treatment | Example |
|---|---|---|
| Leading (top / left) | **Reduce** the side padding — the element itself anchors the edge | BottomSheet grabber, Input prefix icon |
| Trailing (right) | **Increase** the side padding — reserve room so text does not run under the icon | DatePicker calendar icon |

### 11.1 BottomSheet Grabber (Top Edge)

The grabber is a 36×5px drag handle hugging the top edge. Its handle zone is tighter than the container padding and vertically balanced:

```
top padding     6px
grabber         36×5px
bottom padding  6px
```

Because the grabber already anchors the top, the body keeps its normal `16px` top padding when a grabber is present. Only when there is **no grabber and no header** does the body receive the extra `32px` top padding (breathing room below the rounded top edge).

### 11.2 Input Prefix / Suffix (Leading / Trailing Edge)

When an Input has a `prefix`, `suffix`, or the password toggle, the matching side padding is reduced to **half** the normal horizontal padding. The half-rule keeps the reduction proportional across the size scale.

| Size | Normal horizontal padding | With edge element |
|---|---|---|
| xs | 8px | 4px |
| sm | 12px | 6px |
| md | 16px | 8px |
| lg | 20px | 10px |
| xl | 24px | 12px |

Each size class exposes `--_pad-x` / `--_pad-y` custom properties, and the `hasPrefix` / `hasSuffix` modifier classes apply `calc(var(--_pad-x) / 2)` to the corresponding side.

For **icon** affixes (those containing an `svg`) and the password visibility toggle, the content-side gap is brought up to match the edge padding — `calc(var(--_pad-x) / 2)` — so the element is optically centered between the edge and the text. Text affixes (e.g. `$`, `.00`, `https://`) keep the base `4px` flex gap so they hug the value.

### 11.3 Trailing Icon Reserve (DatePicker)

For a trailing icon where text flows right up to the icon, reserve space by increasing the trailing padding instead:

```css
padding-right: calc(var(--_pad-x) + 24px);
```

The DatePicker trigger defines per-size `--_pad-x` tokens (from `--b-comp-padding-x-*`) via its size classes; the icon itself is positioned at `right: var(--_pad-x)`. This is the trailing-edge complement to the leading-edge reduction above.
