# Components Border Radius Specification White Paper

Version 2.0.0

### Revision Notes (v2.0)

- L2 and L3 are no longer fixed values. All three levels now scale with size, chained by the concentric formula: `L2 = L1 + 4px`, `L3 = L2 + 8px`. The former fixed 8px/16px values survive as the `md` step.

## 1. Overview and Philosophy

This document defines the mathematical and visual logic for the border radius architecture of our UI component system. Building upon the established Height-Anchored Sizing, the radius framework is organized by **nesting hierarchy** into three levels (L1/L2/L3). Components are assigned to a level based on their structural role — whether they are always nested, always nest others, or exist at the top level — eliminating the need for developers to manually calculate radii for every combination.

## 2. L1 Atomic Component Radius Formula

L1 atomic components (Button, Input, Textarea, Checkbox) derive their border radius from the component height using a single formula:

```
L1 = max(2px, (Height - 32px) * 0.5)
```

### Verification Table

| Size | Height | Δ = H - 32 | Δ × 0.5 | max(2px, …) |
|:---:|:---:|:---:|:---:|:---:|
| xs | 32px | 0 | 0.0 | **2px** |
| sm | 36px | 4 | 2.0 | **2px** |
| md | 40px | 8 | 4.0 | **4px** |
| lg | 44px | 12 | 6.0 | **6px** |
| xl | 48px | 16 | 8.0 | **8px** |
| xxl | 64px | 32 | 16.0 | **16px** |

The minimum 2px ensures the corner is never fully sharp. The 0.5 slope produces the curve {2, 2, 4, 6, 8, 16}, creating a natural plateau at smaller sizes and acceleration as height increases.

## 3. Geometric Concentric Formula

To achieve visual harmony when a child element is rendered inside a parent container, both shapes must share a common center of curvature. The exact geometric formula governing all nested radius relationships is:

```
R_inner = max(0px, R_outer - P)
```

Where:

- **R_outer** — outer border radius of the parent container or element
- **P** — internal padding between the parent border and the child element
- **R_inner** — optical border radius applied to the nested child element

If R_inner is too large, the inner corner bulges unnaturally toward the outer edge. If R_inner is too small or zero, the inner corner appears harsh and disconnected from the surrounding container.

> **Important: This is a design principle, not a framework-enforced constraint.**
>
> This formula expresses visual coordination intent. It is the responsibility of the consumer-side developer to apply it when composing page layouts. The framework cannot and should not technically enforce this relationship, for the following reasons:
>
> 1. **Ambiguous selection logic** — A container may hold multiple child components (different sizes, different shapes, varying proximity to the container edge). The framework cannot automatically determine which child's border radius forms a geometric relationship with the container's border radius.
> 2. **CSS cascade direction limitation** — CSS custom properties can only propagate downward from parent to child. A child component's style value cannot be passed back to the parent for computation.
> 3. **Design intent takes precedence** — A container's border radius is first and foremost a design decision (overall visual style), not a mathematical derivation from its child components' border radii.

## 4. Component Nesting Hierarchy (L1 / L2 / L3)

Components are assigned to a radius level based on their **structural nesting behavior** — not their visual size or semantic role:

- **L1** — always nested inside larger containers
- **L2** — mid-level containers that nest L1 elements
- **L3** — top-level surfaces that exist independently

This classification is derived from how components interact in real DOM layouts, making radius decisions automatic and consistent.

### 4.1 L1 — Atomic Components (Formula-Driven)

L1 components are the smallest interactive primitives that always sit inside a larger container. Their radius is **derived from their own Height-Anchored Sizing** via the L1 formula (see Section 2).

| Aspect | Detail |
|---|---|
| Target Components | Button, Input, Textarea, Checkbox |
| Scope | Inline triggers, form controls, status indicators |
| Value Source | `L1 = max(2px, (Height - 32px) * 0.5)` |
| CSS Token | `--b-radius-l1-{xs~xxl}` |

### 4.2 L2 — Mid-Level Containers (Formula-Chained)

L2 components nest L1 atomic elements and provide grouping or floating surfaces. Their radius derives from L1 through the concentric formula with a **4px nominal padding**:

```
L2 = L1 + 4px
```

| Aspect | Detail |
|---|---|
| Target Components | Card, Menu, Popover, Select, SelectPc, Combobox, HoverCard, Toast, Accordion, Tabs, Alert, Empty, Skeleton, QrCode, Pagination, Steps, FileUpload, DatePicker |
| Scope | Floating panels, dropdown containers, grouped content surfaces |
| Value Source | `L2 = L1 + 4px` (6–20px by size) |
| CSS Token | `--b-radius-l2-{xs~xxl}` |

> **Note:** Menu, Combobox, HoverCard, and Accordion are planned future components, not yet implemented. Tabs may carry two radii: the overall list/indicator corner (currently `--b-radius-l1-md`, top corners only) and the per-trigger radius (currently `0`, so only the indicator shows rounding).

### 4.3 L3 — Top-Level Containers (Formula-Chained)

L3 components are the outermost visual surfaces that appear independently of page content. Their radius derives from L2 through the concentric formula with an **8px nominal padding**, providing generous rounding for high-attention surfaces:

```
L3 = L2 + 8px
```

| Aspect | Detail |
|---|---|
| Target Components | Dialog, BottomSheet, Drawer, Confirm |
| Scope | Overlay dialogs, slide-out panels, blocking alert surfaces |
| Value Source | `L3 = L2 + 8px` (14–28px by size) |
| CSS Token | `--b-radius-l3-{xs~xxl}` |

### 4.4 Pill / Round Components

Badge, Tag, and Avatar are **not** formula-driven. They use fully rounded shapes independent of size:

| Component | Radius |
|---|---|
| Badge | `--b-radius-round` (9999px pill) |
| Tag | `--b-radius-round` (9999px pill) |
| Avatar | `border-radius: 50%` (perfect circle) |

| Aspect | Detail |
|---|---|
| Target Components | Badge, Tag, Avatar |
| Scope | Status indicators, labels, identity markers |
| Value Source | `--b-radius-round` (9999px) or `50%` (circle) |
| CSS Token | `--b-radius-round` |

## 5. Default Theme (Rounded) Value Table

The default Rounded theme derives all three levels from the L1 formula and the concentric chain (`L2 = L1 + 4`, `L3 = L2 + 8`):

| Size Token | Height | L3 (Container) | L2 (Mid-Level) | L1 (Atomic) |
|:---:|:---:|:---:|:---:|:---:|
| xs | 32px | 14px | 6px | 2px |
| sm | 36px | 14px | 6px | 2px |
| md | 40px | 16px | 8px | 4px |
| lg | 44px | 18px | 10px | 6px |
| xl | 48px | 20px | 12px | 8px |
| xxl | 64px | 28px | 20px | 16px |

### 5.1 Global Theme Presets

Themes override the L1/L2/L3 radius variables via `data-balik-theme` attribute selectors. Unlike the default theme, presets use size-uniform values: Sharp and Pill are degenerate cases (0 / ∞), and Compact deliberately flattens the scale for high-density UIs.

#### Sharp Theme (Industrial / High Density)

| Level | Value |
|---|---|
| L3 | 0px |
| L2 | 0px |
| L1 | 0px |

#### Compact Theme (Subtle Curve)

| Level | Value |
|---|---|
| L3 | 8px |
| L2 | 4px |
| L1 | 2px |

#### Rounded Theme (Modern Default)

| Level | Value |
|---|---|
| L3 | `L2 + 8px` (14–28px by size) |
| L2 | `L1 + 4px` (6–20px by size) |
| L1 | Formula-driven (2–16px by size) |

#### Pill Theme (Full Circle / Fully Soft)

| Level | Value |
|---|---|
| L3 | 24px |
| L2 | 9999px (full pill) |
| L1 | 9999px (full pill) |

## 6. Special Cases and Implementation Rules

1. **Pill Buttons in Containers**: When an L2 element uses 9999px (Pill style), any nested L1 sub-element (such as a status badge inside the button) MUST use 9999px to maintain visual continuity.

2. **Zero-Padding Layouts**: If a nested element directly touches the inner border of a container (Padding = 0px), R_inner MUST equal R_outer for that shared edge.

3. **CSS Variable Mapping** (default Rounded theme):
   ```css
   --b-radius-l3-md: 16px;   /* L3 = L2 + 8 = 16 */
   --b-radius-l2-md: 8px;    /* L2 = L1 + 4 = 8 */
   --b-radius-l1-md: 4px;    /* L1 = max(2, (40-32)*0.5) = 4 */
   ```
   All three levels follow their formulas per size step. Theme presets (Sharp, Compact, Pill) override all tokens via `data-balik-theme` attribute selectors.
