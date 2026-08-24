# balik ↔ tsumiki Migration Checklist

Tracks the porting of design decisions and fixes from the **tsumiki** reference
library into **balik**. The tsumiki baseline is the squashed reference commit
`8e00e32`; anything after it is listed under "New tsumiki commits".

Status legend: ✅ done · 🔲 open · ⚠️ partial

---

## 1. Completed migrations

| # | Item | tsumiki commit(s) | Status |
|---|------|-------------------|--------|
| 1 | Semantic token layer: `semantic.css` with bg/text/border hierarchy, pressed aliases, palette variant matrix (solid/surface/subtle/outline) for accent/neutral/danger/success/warning, alpha hover/active | `aa98987` + migration batch | ✅ |
| 2 | Uniform disabled state — 50% opacity fade on any variant (no gray recolor); alpha `--color-disabled-*` | `81d9664`, `816c28f`, `a93b47b` | ✅ |
| 3 | hover → `:active` pressed feedback on mobile components (Input eye, SearchInput clear, Tag, Clipboard, RatingGroup, Steps, Toggle, QrCode, CloseButton, Pagination, FileUpload); Link keeps hover | `d9c800a` | ✅ |
| 4 | Pressed/scrim/shadow tokens; adaptive overlay scrims (`neutral-alpha` light, darker scrim in dark mode) | `50ec090` | ✅ |
| 5 | `invalid` prop + Field-context propagation on Input/Select/SelectPc/DatePicker (danger border, `aria-invalid`/`data-invalid`) | `cfd16f6` | ✅ |
| 6 | Fix undefined `--color-fg` (→ `--b-fg`) | — | ✅ |
| 7 | Button `variant`/`intent` API (replaces `solid`/`danger` booleans), `neutral` intent, solid-neutral → default coercion, reactive class | `521f5e3`, `6759e71` | ✅ |
| 8 | FilterGroup rebuilt on Button pills; selected pill gets subtle accent bg; "All" = solid/default when active, outline/neutral otherwise | `fbdc833`, `400ec3c`, `e0b85c8` | ✅ |
| 9 | Badge/Tag 4-variant redesign (solid/surface/subtle/outline), `subtle` default, intents neutral/accent/danger/success/warning, legacy `default`/`info`/`intent` → neutral/accent | `7aff35c`, `d7a72b3`, `81d6268` | ✅ |
| 10 | ToggleGroup `intent` (default/neutral/accent) + `invalid` + Field context | `400ec3c`, `d1693bc` | ✅ |
| 11 | SelectPc `intent` on the trigger border (default/neutral/accent), `invalid` override | `6759e71` | ✅ |
| 12 | Semantic sweep — remaining raw steps onto the variant matrix (accent-10/11/4, danger-3/7/8, success-3, `*-11` text, neutral-12 item text, Alert tints, Toast intent text) | — | ✅ |
| 13 | Pagination renders a visible "…" ellipsis glyph | `0613c6c` | ✅ (already present) |
| 14 | BottomSheet always portals to `<body>` (stronger than tsumiki's opt-in `portal` prop); Select sheet does not auto-focus its filter | `7aa1675`, `f8b9198` (partial) | ⚠️ |

---

## 2. Open items from earlier analysis

| # | Item | Notes | Status |
|---|------|-------|--------|
| 15 | **Select-in-Dialog focus/overlay** | balik Dialog is `modal: true` (Ark focus trap). A portaled Select sheet opened inside a dialog can lose focus on the filter input (iOS). Port the tsumiki fix: pause the parent dialog's focus trap while the sheet is open (shared `@zag-js/focus-trap` stack), and keep the sheet list scrollable. Requires adding `@zag-js/focus-trap`. Portal + no-auto-focus already in place. | ✅ |
| 16 | **DatePicker `closeOnBackdrop`** | balik's DatePicker uses BottomSheet (dismissible by default) → closes on backdrop. tsumiki added `closeOnBackdrop` (default **false**): the picker requires explicit Cancel/Confirm. Add the prop and wire it through BottomSheet's `dismissible`. | ✅ |
| 17 | **Tabs trigger `user-select: none`** | Prevent text selection when rapidly tapping tabs. | ✅ |
| 18 | **Select reactive prop unwrap** | Unwrap accessor props (`invalid`, `disabled`, `size`, `variant`, `intent`) via `read()` so consumers can pass reactive values. | ✅ |
| 19 | **Switch intent semantics** | tsumiki removed `neutral` from Switch (track is on/off; keep default + danger). Apply when intents land on Switch. | ✅ |
| 20 | **Focus token unification** | Rename `--color-focus-bg`/`--color-focus-border` → `--b-focus-bg`/`--b-focus-border` (+ `--b-focus-ring`) and migrate ~15 usages. | ✅ |
| 21 | **Dead-token cleanup** | `--color-disabled-bg` unused by components; `--b-text-primary`/`--b-pressed`/`--b-pressed-accent` are vocabulary-only aliases. | ✅ |
| 22 | **CloseButton `data-part` override** | `data-part="root"` is set after `{...rest}`, silently swallowing a consumer-supplied `data-part` (e.g. Tag's `close`). Reorder or document. | ✅ |
| 23 | **Steps nav triggers** | Hand-rolled buttons; consider reusing `Button` (`variant`/`intent`) for consistency. | ✅ |
| 24 | **Docs** | `color-specification.md` / `architecture-design.md` / `component-anatomy.md` don't cover the semantic layer, variant matrix, alpha disabled/scrim tokens, or the Button/Badge/Tag/FilterGroup/SelectPc/ToggleGroup APIs. | ✅ |

---

## 3. New tsumiki commits after the merged baseline

| Commit | Change | Applicable to balik? |
|--------|--------|----------------------|
| `f8b9198` | Select-in-Dialog: focus-lock, portal overlay, scrollable list | ✅ → item 15 |
| `ae1f99f` | Add `@zag-js/focus-trap` dep (focus-trap stack pause) | ✅ as part of item 15 |
| `00570f2` / `99c21c1` | DatePicker `closeOnBackdrop` (default false) | ✅ → item 16 |
| `499a07b` | Tabs trigger `user-select: none` | ✅ → item 17 |
| `9f046f3` | Unwrap reactive `invalid`/`disabled` in Select | ✅ → item 18 |
| `d1693bc` | ToggleGroup `invalid` support | ✅ already done (item 10) |
| `e0b85c8` | FilterGroup All button neutral outline when inactive | ✅ already done (item 8) |
| `0613c6c` | Pagination ellipsis glyph | ✅ already done (item 13) |
| `7aa1675` / `5c16790` | Docs (BottomSheet `portal`, Select trigger note) | — docs only |
| `b7d2718` | Rename Select showcase pages | — showcase naming, N/A |
| `b6366e3` / `9df165f` | Select-in-Dialog tests/showcase | — test scaffolding for item 15 |

---

## 4. Design notes / intentional divergences

- **Button outline border (default intent)** switched from opaque `accent-9` to `--b-accent-outline-border` (alpha-7) — tsumiki's design language.
- **Badge/Tag default** is now `subtle` (was solid); legacy intent names (`default`, `info`, `intent`) still resolve.
- **SelectPc/ToggleGroup `default` intent** uses the accent outline border — aligned with tsumiki's semantics (`default` = accent emphasis, `neutral` = quiet gray).
- **Input `intent`** added following the same convention: `default` = accent border, `neutral` = neutral border; coerced back to `default` on `solid` (no border to color).
- **Overlay scrims** use `neutral-alpha` in light mode and a stronger dark scrim in dark mode.
