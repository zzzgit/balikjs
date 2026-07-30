# Typography Specification

Version 1.0.0

## Overview

The typography system has three layers, all defined in `src/styles/typography.css`:

1. **Font-size scale** — raw size steps (`--b-font-size-xs` … `--b-font-size-xxl`).
2. **Font-weight tokens** — exactly three weights; numeric weights are never hardcoded in component CSS.
3. **Type roles** — semantic size/weight/line-height triples that every piece of component text maps to.

Component-level sizing tokens (`--b-comp-font-size-*`, `--b-comp-line-height-*` in `sizing.css`) remain for size-variant components (Button, Input, …) where the text scales with the component's `size` prop. Type roles cover *fixed-role* text: titles, body copy, labels, captions.

## Font-Size Scale

| Token | Value |
|---|---|
| `--b-font-size-xs` | 10px |
| `--b-font-size-sm` | 12px |
| `--b-font-size-md` | 14px |
| `--b-font-size-lg` | 16px |
| `--b-font-size-xl` | 20px |
| `--b-font-size-xxl` | 24px |

## Font Weights

| Token | Value | Use |
|---|---|---|
| `--b-font-weight-regular` | 400 | body copy, captions |
| `--b-font-weight-medium` | 500 | labels, tags, nav items, emphasis |
| `--b-font-weight-semibold` | 600 | titles, headings, selected states |

**Rule:** component CSS must reference these tokens. `font-weight: 600` in a `.module.css` file is a lint-worthy defect.

## Type Roles

| Role | Size | Weight | Line height | Used by |
|---|---|---|---|---|
| **title** | `lg` (16px) | semibold | 24px | Dialog title, BottomSheet title, Drawer title, Picker/DatePicker sheet headers, Empty title |
| **body** | `md` (14px) | regular | 20px | default reading text |
| **label** | `md` (14px) | medium | 20px | Picker/DatePicker header buttons, Alert title, Toast title |
| **caption** | `sm` (12px) | regular | 16px | Alert/Toast description, DatePicker weekday hint, helper text |

Tokens: `--b-text-{role}-size`, `--b-text-{role}-weight`, `--b-text-{role}-line-height`.

### Consistency guarantee

All overlay surface titles (Dialog, BottomSheet, Drawer, Picker, DatePicker) render identically — same size, weight, line height, and `--b-fg` color — because they share the `title` role tokens. Changing `--b-text-title-*` re-themes every surface heading at once.

## Notes

- `--b-font-size-xs` (10px) is retained by explicit decision; use sparingly (fine print only).
- Letter-spacing tokens are intentionally omitted — system fonts at mobile sizes do not benefit; revisit only if a custom display face is introduced.
