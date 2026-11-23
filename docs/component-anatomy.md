# Component Anatomy Reference

Each balik component is a styled wrapper over one or more Ark UI primitives. This document records:

- The **rendered DOM structure**
- The **mapping** from balik markup to Ark UI parts
- **Which Ark UI parts are exposed vs removed**

Slot access: a balik component exposes **only** the label/children slot. For full slot-level composition of the underlying Ark UI primitive, use the **`Component.Original`** escape hatch (available on components that wrap named Ark UI parts).

---

## Component API Pattern

Every balik component follows the same access pattern:

### Dual export (default + named)

Each component module exports both a **default** (the render component) and a **named** export:

```js
export default Button
export { Button }
```

Consumers can use either style:

```js
import Button from '@balikjs/mobile/button'
import { Button } from '@balikjs/mobile'
```

### `.Original` — the escape hatch

The **only** static property on a component is `.Original` (capital O). It maps to the full raw Ark UI namespace:

```js
Button.Original = ark
Dialog.Original = ArkDialog
```

Consumers reach the raw Ark API via `Component.Original`:

```jsx
<Dialog.Original.Root open={open()} onOpenChange={...}>
  <Dialog.Original.Content>...</Dialog.Original.Content>
</Dialog.Original.Root>
```

Components built without Ark (Alert, Badge, Spinner, …) have **no** `.Original`.

### Sub-components are named exports

Compound components no longer attach sub-parts as properties (`<TabsList>`). Each part is a named export:

```jsx
import { Tabs, TabsList, TabsTrigger, TabsContent, TabsIndicator } from '@balikjs/mobile'

<Tabs value={value()} onValueChange={setValue}>
  <TabsList>
    <TabsTrigger value="a">A</TabsTrigger>
  </TabsList>
  <TabsContent value="a">Content</TabsContent>
</Tabs>
```

### Controlled-only

balik components are **controlled-only**. No `defaultValue`, `defaultChecked`, `defaultOpen`, or `default*` props are supported — the consumer owns the state signal and reports changes via a callback:

```jsx
const isOpen = createSignal(false)
<Dialog open={isOpen()} onOpenChange={(d) => isOpen(d.open)} />
```

### Imperative helpers are named exports

Imperative APIs (e.g. `confirm`) are exported as named functions, not statics:

```js
import { confirm } from '@balikjs/mobile'

await confirm({ danger: true, children: 'Delete?' })
```

---



## Button

### DOM structure

```html
<button class="balik-button balik-button--outline balik-button--default balik-button--md ...">
  Click me
  <!-- when loading: -->
  <span class="...loading...">
    <svg class="...spinner...">...</svg>
  </span>
</button>
```

Alternatively, when `variant="solid"` or `variant="plain"`:

```html
<button class="balik-button balik-button--solid balik-button--default balik-button--md ...">
  Click me
</button>
<button class="balik-button balik-button--plain balik-button--default balik-button--md ...">
  Click me
</button>
```

### Anatomy mapping

| balik | Ark UI | Slot |
|---|---|---|
| `<Button>` | `<ark.button>` (factory) | children → button content |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'outline'` \| `'solid'` \| `'plain'` | `'outline'` | Visual weight. `plain` is borderless/transparent with an intent-colored label and press tint (Park UI plain). A solid + neutral is coerced to `default` (solid neutral is indistinguishable from solid accent). |
| `intent` | `'default'` \| `'neutral'` \| `'danger'` | `'default'` | Semantic meaning. `default` uses the accent palette; `neutral` uses the neutral palette. |
| `size` | `'xs'` \| `'sm'` \| `'md'` \| `'lg'` \| `'xl'` | `'md'` | Size variant |
| `loading` | `boolean` | `false` | Shows spinner overlay + `aria-disabled`. See the known-issue note in source. |
| `disabled` | `boolean` | `false` | Native disabled |

> **API note:** the legacy `solid` and `danger` boolean props were replaced by `variant="solid"` and `intent="danger"`. The class reflects both: `balik-button--{variant}--{intent}--{size}`.

### Escape hatch

None needed — the `ark.button` factory is a native `<button>`. All HTML button attributes pass through.

### Usage

```jsx
import { Button } from '@balikjs/mobile'

<Button>Click</Button>
<Button variant="solid">Solid</Button>
<Button variant="plain">Plain</Button>
<Button variant="plain" intent="danger">Plain danger</Button>
<Button intent="danger">Danger</Button>
<Button intent="neutral" variant="solid">Neutral solid (coerced to default)</Button>
<Button loading>Loading</Button>
<Button disabled size="lg">Disabled Large</Button>
```

---

## Input

### DOM structure

```html
<input class="balik-input balik-input--outline balik-input--md ..." />
```

### Anatomy mapping

| balik | Ark UI | Slot |
|---|---|---|
| `<Input>` | `<ark.input>` (factory) | — |

### Escape hatch

None needed — native `<input>`, all attributes pass through.

### Usage

```jsx
import { Input } from '@balikjs/mobile'

<Input placeholder="Enter text" />
<Input variant="solid" />
<Input variant="singleline" size="lg" />
<Input intent="neutral" />
<Input disabled value="Read only" />
```

`intent` (default `'default'`) colors the outline/singleline border: `default` uses the accent outline border, `neutral` the quiet gray. It is ignored (coerced to `default`) on the `solid` variant, which has no border to color — same convention as tsumiki.

---

## Textarea

### DOM structure

```html
<textarea class="balik-textarea balik-textarea--outline balik-textarea--md ..."></textarea>
```

### Anatomy mapping

| balik | Ark UI | Slot |
|---|---|---|
| `<Textarea>` | `<ark.textarea>` (factory) | — |

### Escape hatch

None needed — native `<textarea>`, all attributes pass through.

### Usage

```jsx
import { Textarea } from '@balikjs/mobile'

<Textarea placeholder="Enter message" />
<Textarea variant="solid" rows={4} />
<Textarea disabled value="Read only" />
```

---

## Select (Mobile)

### DOM structure

```html
<!-- Trigger (in normal DOM flow) -->
<label class="balik-select balik-select--md ...">      <!-- ArkSelect.Trigger -->
  <span>selected / placeholder</span>                     <!-- ArkSelect.ValueText -->
  <span class="...indicator...">▼</span>
</label>
<select hidden>...</select>                              <!-- ArkSelect.HiddenSelect -->

<!-- BottomSheet (rendered via Portal into document.body) -->
<div class="...backdrop..." data-open />                  <!-- BottomSheet backdrop -->
<div class="balik-bottom-sheet ...sheet..."               <!-- BottomSheet sheet -->
     data-open role="dialog" aria-modal="true">
  <div class="...header..." data-part="header">           <!-- BottomSheet header -->
    <div class="...grabberRow...">                        <!-- BottomSheet grabber -->
      <div class="...grabber..." data-part="grabber" />
    </div>
  </div>
  <div class="...content..." data-part="content">         <!-- BottomSheet content -->
    <div class="...filterWrapper...">                     <!-- when filter: -->
      <input class="...filterInput..." placeholder="Search..." />
    </div>
    <div class="...list...">                               <!-- scrollable list -->
      <div class="...item..." data-state="checked">Apple</div>  <!-- ArkSelect.Item -->
      <div class="...item...">Banana</div>
    </div>
  </div>
</div>
```

### Anatomy mapping

| balik | Ark UI part | Slot |
|---|---|---|
| trigger `<label>` | `ArkSelect.Trigger` | — |
| `<ArkSelect.ValueText>` | `ArkSelect.ValueText` | — |
| indicator `<span>` | — (custom) | — |
| `<BottomSheet>` | — (custom) | Portal-based backdrop + slide-up sheet |
| filter input (when `filter`) | — (custom) | live keyword filter over the collection |
| items | `ArkSelect.Item` × `For` | — |
| `<ArkSelect.HiddenSelect>` | `ArkSelect.HiddenSelect` | — |

### Slots exposed

| Slot | Where |
|---|---|
| `placeholder` | trigger placeholder text |
| `filterPlaceholder` | filter input placeholder (when `filter`) |

The mobile Select sheet uses BottomSheet and **never auto-focuses its filter**; its content is focus-trapped via the shared `@zag-js/focus-trap` stack while open. Because the trap stack is shared with both the ark modal Dialog and the non-modal `DialogSheet`, a Select sheet opened inside a Dialog (modal or sheet) pauses the dialog's trap so the filter input can hold focus on iOS.

All other slots (trigger icon, item content, etc.) are internal.

### Escape hatch

**`Select.Original`** — the full Ark UI `Select` namespace for full sheet customization:

```jsx
<Select.Original.Root collection={items}>
  <Select.Original.Trigger>
    <Select.Original.ValueText placeholder="Pick" />
  </Select.Original.Trigger>
  <Select.Original.Content>
    <Select.Original.List>
      <Select.Original.Item item={...}>
        <Select.Original.ItemText>Option</Select.Original.ItemText>
      </Select.Original.Item>
    </Select.Original.List>
  </Select.Original.Content>
  <Select.Original.HiddenSelect />
</Select.Original.Root>
```

### Usage

```jsx
import { Select } from '@balikjs/mobile'

const items = new ListCollection([
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
])

<Select collection={items} placeholder="Pick a fruit" />
<Select collection={items} filter placeholder="Pick a fruit" filterPlaceholder="Search..." />
<Select collection={items} size="sm" disabled invalid />
```

---

## SelectPc (Desktop)

### DOM structure

```html
<label class="balik-select balik-select--outline balik-select--md ...">  <!-- ArkSelect.Trigger -->
  <span>selected / placeholder</span>                                      <!-- ArkSelect.ValueText -->
  <span class="...indicator...">▼</span>
</label>
<!-- ArkSelect.Positioner → -->
<div class="...content...">                                               <!-- ArkSelect.Content -->
  <div class="...item..." data-highlighted>Apple</div>                    <!-- ArkSelect.Item -->
  <div class="...item...">Banana</div>
</div>
<select hidden>...</select>                                               <!-- ArkSelect.HiddenSelect -->
```

### Anatomy mapping

| balik | Ark UI part | Slot |
|---|---|---|
| `<ArkSelect.Root>` | `ArkSelect.Root` | — |
| trigger `<label>` | `ArkSelect.Trigger` | — |
| `<ArkSelect.ValueText>` | `ArkSelect.ValueText` | — |
| indicator `<span>` | — (custom) | — |
| `<ArkSelect.Positioner>` | `ArkSelect.Positioner` | — |
| content `<div>` | `ArkSelect.Content` | — |
| items | `ArkSelect.Item` × `For` | — |
| `<ArkSelect.HiddenSelect>` | `ArkSelect.HiddenSelect` | — |

### Slots exposed

| Slot | Where |
|---|---|
| `placeholder` | trigger placeholder text |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'outline'` | `'outline'` | Trigger visual style |
| `intent` | `'default'` \| `'neutral'` \| `'accent'` | `'default'` | Trigger border color. `default`/`accent` use the accent outline border; `neutral` the neutral outline border. |
| `invalid` | `boolean` | `false` | Danger border + `aria-invalid`/`data-invalid`; propagated from a parent `Field` context |
| `disabled` | `boolean` | `false` | Native disabled |

### Escape hatch

**`SelectPc.Original`** — the full Ark UI `Select` namespace (same underlying primitive as mobile Select).

### Usage

```jsx
import { SelectPc } from '@balikjs/mobile'

const items = new ListCollection([
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
])

<SelectPc collection={items} placeholder="Pick a fruit" />
<SelectPc collection={items} size="lg" variant="outline" />
<SelectPc collection={items} intent="accent" />
<SelectPc collection={items} intent="neutral" />
<SelectPc collection={items} invalid />
<SelectPc collection={items} disabled />
```

---

## Checkbox

### DOM structure

```html
<label class="balik-checkbox ...">              <!-- ArkCheckbox.Root -->
  <div class="...control...">                    <!-- ArkCheckbox.Control -->
    <div class="...indicator...">                <!-- ArkCheckbox.Indicator -->
      <svg>checkmark or minus</svg>              <!-- custom IndicatorIcon -->
    </div>
  </div>
  <span class="...label...">Label text</span>    <!-- ArkCheckbox.Label -->
  <input type="checkbox" hidden />               <!-- ArkCheckbox.HiddenInput -->
</label>
```

### Anatomy mapping

| balik | Ark UI part | Slot |
|---|---|---|
| `<ArkCheckbox.Root>` | `ArkCheckbox.Root` | — |
| `<ArkCheckbox.Control>` | `ArkCheckbox.Control` | — |
| `<ArkCheckbox.Indicator>` | `ArkCheckbox.Indicator` | — |
| indicator SVG | custom (`IndicatorIcon` via `useCheckboxContext`) | — |
| `<ArkCheckbox.Label>` | `ArkCheckbox.Label` | children → label text |
| `<ArkCheckbox.HiddenInput>` | `ArkCheckbox.HiddenInput` | — |

### Slots exposed

| Slot | Where |
|---|---|
| `{children}` | `ArkCheckbox.Label` content |

### Props

All Ark UI `CheckboxRoot` props are passed through. Additional:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `'xs'` \| `'sm'` \| `'md'` \| `'lg'` \| `'xl'` \| `'2xl'` | `'md'` | Size variant |
| `rounded` | `boolean` | `true` | Rounded corners on the control |

### States

The indicator SVG toggles between checkmark (checked) and minus (indeterminate) based on `useCheckboxContext().checked`. The Ark UI `Indicator` with `indeterminate` prop handles visibility for both states.

### Escape hatch

**`Checkbox.Original`** — the full Ark UI `Checkbox` namespace:

```jsx
<Checkbox.Original.Root>
  <Checkbox.Original.Control>
    <Checkbox.Original.Indicator>
      {/* custom indicator */}
    </Checkbox.Original.Indicator>
  </Checkbox.Original.Control>
  <Checkbox.Original.Label>Custom</Checkbox.Original.Label>
  <Checkbox.Original.HiddenInput />
</Checkbox.Original.Root>
```

### Usage

```jsx
import { Checkbox } from '@balikjs/mobile'

<Checkbox>Accept terms</Checkbox>
<Checkbox checked>Subscribed</Checkbox>
<Checkbox checked="indeterminate">Select all</Checkbox>
<Checkbox disabled>Disabled</Checkbox>
<Checkbox invalid required>I agree</Checkbox>
<Checkbox size="sm">Small</Checkbox>
<Checkbox rounded={false}>Square</Checkbox>
```

---

## RadioGroup / Radio

### DOM structure

```html
<div role="radiogroup" class="balik-radio-group ...">  <!-- RadioGroup.Root -->
  <label class="...label...">Title</label>               <!-- RadioGroup.Label (if label prop) -->
  <label class="balik-radio ...">                        <!-- RadioGroup.Item -->
    <div class="...control..."></div>                     <!-- RadioGroup.ItemControl (dot via ::after) -->
    <span class="...text...">Option A</span>              <!-- RadioGroup.ItemText -->
    <input type="radio" hidden />                         <!-- RadioGroup.ItemHiddenInput -->
  </label>
  <label class="balik-radio ...">                        <!-- RadioGroup.Item -->
    ...
  </label>
</div>
```

### Anatomy mapping

| balik | Ark UI part | Slot |
|---|---|---|
| `<RadioGroup>` | `RadioGroup.Root` | label prop → `RadioGroup.Label` |
| `<Radio>` | `RadioGroup.Item` | — |
| `<RadioGroup.ItemControl>` | `RadioGroup.ItemControl` | — |
| `<RadioGroup.ItemText>` | `RadioGroup.ItemText` | children → label text |
| `<RadioGroup.ItemHiddenInput>` | `RadioGroup.ItemHiddenInput` | — |

### Slots exposed

| Slot | Where |
|---|---|
| `{children}` (on `<Radio>`) | `RadioGroup.ItemText` content |
| `label` prop (on `<RadioGroup>`) | `RadioGroup.Label` content |

### Notes

The selected dot is rendered via `::after` pseudo-element on `.control`, not a separate DOM element. The `data-state="checked"` attribute controls its visibility via `transform: scale(0) → scale(1)`.

### Escape hatch

**`Radio.Original`** — the Ark UI `RadioGroup` item-level namespace:

```jsx
<Radio.Original.Item value="a">
  <Radio.Original.ItemControl />
  <Radio.Original.ItemText>Custom</Radio.Original.ItemText>
  <Radio.Original.ItemHiddenInput />
</Radio.Original.Item>
```

### Usage

```jsx
import { RadioGroup, Radio } from '@balikjs/mobile'

<RadioGroup label="Choose one" value="a">
  <Radio value="a">Option A</Radio>
  <Radio value="b" disabled>Option B</Radio>
  <Radio value="c" size="lg">Option C</Radio>
</RadioGroup>

<RadioGroup orientation="horizontal" disabled>
  <Radio value="yes">Yes</Radio>
  <Radio value="no">No</Radio>
</RadioGroup>
```

---

## Switch

### DOM structure

```html
<label class="balik-switch ...">                  <!-- Switch.Root -->
  <span class="...control...">                     <!-- Switch.Control -->
    <span class="...thumb..."></span>               <!-- Switch.Thumb -->
  </span>
  <span class="...label...">Label text</span>      <!-- Switch.Label (if children) -->
  <input type="checkbox" hidden />                 <!-- Switch.HiddenInput -->
</label>
```

### Anatomy mapping

| balik | Ark UI part | Slot |
|---|---|---|
| `<Switch>` | `Switch.Root` | — |
| `<Switch.Control>` | `Switch.Control` | — |
| `<Switch.Thumb>` | `Switch.Thumb` | — |
| `<Switch.Label>` | `Switch.Label` | children → label text |
| `<Switch.HiddenInput>` | `Switch.HiddenInput` | — |

### Slots exposed

| Slot | Where |
|---|---|
| `{children}` | `Switch.Label` content (rendered only when children is truthy) |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `'xs'` \| `'sm'` \| `'md'` \| `'lg'` \| `'xl'` \| `'2xl'` | `'md'` | Size variant |
| `intent` | `'default'` \| `'danger'` | `'default'` | Checked-track color. The track is on/off, so only the checked color varies — `default` uses the accent solid fill, `danger` the danger solid fill. `neutral` is intentionally absent (a gray track reads as disabled). |

### Escape hatch

**`Switch.Original`** — the full Ark UI `Switch` namespace:

```jsx
<Switch.Original.Root>
  <Switch.Original.Label>Custom</Switch.Original.Label>
  <Switch.Original.Control><Switch.Original.Thumb /></Switch.Original.Control>
  <Switch.Original.HiddenInput />
</Switch.Original.Root>
```

### Usage

```jsx
import { Switch } from '@balikjs/mobile'

<Switch>Enable</Switch>

// 受控
const [on, setOn] = createSignal(false)
<Switch checked={on()} onCheckedChange={(d) => setOn(d.checked)} />

// 初始值由外部 signal 決定
const [dark] = createSignal(true)
<Switch checked={dark()}>Dark mode</Switch>

<Switch disabled>Locked</Switch>
<Switch size="sm" />
<Switch invalid required>Must agree</Switch>
<Switch intent="danger">Destructive</Switch>
```

---

## Toast

### DOM structure

```html
<section aria-live="polite" aria-label="Notifications" class="balik-toast-region ...">
  <div role="status" class="balik-toast ...">
    <span class="...icon...">
      <svg>intent icon</svg>
    </span>
    <div class="...body...">
      <p class="...title...">Title</p>
      <p class="...description...">Description</p>
    </div>
    <button type="button" class="...close..." aria-label="Close notification">
      <svg>×</svg>
    </button>
  </div>
  <!-- more toast items ... -->
</section>
```

### Anatomy mapping

| balik | Element | Slot |
|---|---|---|
| `<Toast>` region | `<section>` | — (positioning container, `aria-live="polite"`) |
| toast item | `<div role="status">` | — |
| icon | `<span>` | SVG icon per intent |
| body | `<div>` | wraps title + description |
| title | `<p>` | title text |
| description | `<p>` | optional description text |
| close button | `<button type="button">` | × SVG icon |

### Architecture

Toast is a two-part system:

1. **`<Toast />`** — The region component placed once in the app root. Accepts a `position` prop to control placement. Renders all active toasts reactively via `For`.
2. **`toast()`** — An imperative function callable from anywhere. Accepts a string (as title) or a config object. Returns a toast id.

State is managed via a module-level `createStore([])`. Adding toasts uses `setToasts([...toasts, newItem])` and removing via `setToasts(toasts => toasts.filter(...))` on the shared store. Entry animation uses `requestAnimationFrame` to add the `visible` class after first paint. Exit animation uses CSS `transitionend` to remove the DOM node after the transition completes.

### Slots exposed

| Slot | Where |
|---|---|
| `title` | `<p>` element — always rendered |
| `description` | `<p>` element — rendered when description is provided |

### States

| State | CSS class | Behavior |
|---|---|---|
| `enter` | — | Toast added to store, about to animate in |
| `visible` | `.itemVisible` | Entry transition: opacity 0→1, translateY(0) |
| `exit` | `.itemExit` | Exit transition: opacity→0, removes DOM on `transitionend` |

### Escape hatch

None — Toast is a custom implementation, not wrapping an Ark UI primitive. The state store (`toasts`) is module-level and shared between `<Toast>` and `toast()`.

### Usage

```jsx
import { Toast, toast } from '@balikjs/mobile'

function App() {
  return (
    <>
      <Toast position="top-right" />
      {/* app content */}
    </>
  )
}

// Imperative usage from anywhere
toast("Brief message")
toast({ title: "Success", description: "Saved.", intent: "success" })
toast({ title: "Error", description: "Failed.", intent: "danger", duration: 10000 })
toast({ title: "Sticky", intent: "warning", duration: 0 })
```

---

## Dialog

Dialog is a unified overlay component that supports two presentation modes via the `mode` prop: `modal` (centered overlay) and `sheet` (slide-up from bottom). Both modes share the same chrome and the same built-in Cancel / Confirm button footer — but they are **not** built on the same foundation:

- `mode="modal"` directly wraps Ark UI's `Dialog` primitive (`@ark-ui/solid`): full ark modal (focus trap, Escape-to-close, ark scroll lock). A centered dialog never triggers the iOS standalone-PWA viewport shrink below, so it needs no special handling.
- `mode="sheet"` renders as the standalone **non-modal `DialogSheet`** (`src/Dialog/DialogSheet.jsx`). It deliberately does **not** use the ark modal: ark's modal scroll-lock pins `<body>` with `position: fixed` on iOS, which shrinks the layout viewport of an installed standalone PWA (~47px) so a bottom-anchored sheet bottoms out above the true screen bottom. `DialogSheet` mirrors `BottomSheet`'s non-pinning mechanics (plain `overflow: hidden` scroll lock + the shared `@zag-js/focus-trap` stack) so the sheet stays flush to the real bottom. See the module header comment in `DialogSheet.jsx` for the full rationale.

### API unification

Both modes expose the same controlled `open` + `onOpenChange` signature (`(detail: { open: boolean }) => void`, the Ark UI convention), and `lazyMount` / `unmountOnExit` apply to both modes (`DialogSheet` implements its own presence gate with the same semantics).

### Architecture

```
<Dialog mode="modal" />  →  Ark UI Dialog (centered overlay; ark modal, scroll lock, focus trap)
<Dialog mode="sheet" />  →  DialogSheet (standalone non-modal overlay; no ark modal, no ark scroll lock)
```

### Sheet-mode DOM structure

```html
<div class="...backdrop..." data-state="open">                 <!-- backdrop (click to dismiss) -->
<div class="...positioner ...positionerSheet...">              <!-- fixed, bottom-anchored flex -->
  <div class="balik-dialog ...content ...contentSheet..."
       role="dialog" aria-modal="true" data-state="open">      <!-- DialogSheet content -->
    <div class="...header..."><h2 class="...title...">Title</h2></div>
    <div class="...body..."><!-- children --></div>
    <div class="...footer ...footerSheet...">[Cancel] [Confirm]</div>
  </div>
</div>
```

The sheet chrome (`.header`, `.title`, `.body`, `.footer`) lives in `src/Dialog/Dialog.module.css`, shared by the ark modal mode and the custom sheet so the two presentations cannot drift visually. `DialogSheet` is internal — it is not exported from the package.

The former `Modal` component has been removed — its functionality is directly in `Dialog` via `mode="modal"`.

### Props

| Prop | Type | Default | Mode | Description |
|---|---|---|---|---|
| `mode` | `'sheet'` \| `'modal'` | `'sheet'` | both | Visual presentation mode |
| `open` | `boolean` | — | both | Whether the dialog is visible |
| `onOpenChange` | `(detail: { open: boolean }) => void` | — | both | Called when open state changes |
| `title` | `string` | — | both | Dialog heading |
| `closeable` | `boolean` | `true` | modal | Show/hide the × close button |
| `lazyMount` | `boolean` | `true` | both | Mount content on first open |
| `unmountOnExit` | `boolean` | `true` | both | Remove content from DOM when closed |
| `showCancel` | `boolean` | `true` | both | Show/hide the Cancel button |
| `showConfirm` | `boolean` | `true` | both | Show/hide the Confirm button |
| `cancelLabel` | `string` | `'取消'` | both | Cancel button text |
| `confirmLabel` | `string` | `'确认'` | both | Confirm button text |
| `onCancel` | `() => void` | — | both | Fires on Cancel click (dialog auto-closes) |
| `onConfirm` | `() => void` | — | both | Fires on Confirm click (does NOT auto-close) |
| `loading` | `boolean` | `false` | both | Disables buttons and prevents dismiss |
| `danger` | `boolean` | `false` | both | Styles Confirm button red |
| `backdropDismissible` | `boolean` | `true` | both | Allow dismiss via backdrop tap |
| `backdropBlur` | `boolean` | `true` | both | Apply backdrop blur effect |
| `footerClass` | `string` | — | both | Additional CSS class for footer |
| `footerPlacement` | `'top'` \| `'bottom'` | `'bottom'` | both | Footer position relative to body |
| `class` | `string` | — | both | Additional CSS class |

Button layout: when both `showCancel` and `showConfirm` are `true`, the footer is right-aligned (`flex-end`). When only one button is shown, it is centered.

> **Note:** Sheet mode requires a `title` — a one-time `console.warn` fires otherwise (header-less content belongs in `BottomSheet`).
>
> **Callback contract:** `onOpenChange` → `onClose` → `onCancel` are increasingly high-level (raw state sync → close cleanup → cancel intent). Reach for the highest-level callback you need — `onCancel`/`onConfirm` first, `onClose` for cleanup, `onOpenChange` for raw control. See `architecture-design.md`.

### Escape hatches

| Static prop | Value | Description |
|---|---|---|
| `Dialog.Original` | `ArkDialog` | Full Ark UI `Dialog` namespace for slot-level composition (replaces `Modal.Original`). Composes the raw Ark UI modal — pair it with `mode="modal"`. |

> **Note:** `Dialog.BottomSheet` has been removed. Import `BottomSheet` directly:
> `import { BottomSheet } from '@balikjs/mobile'`
>
> **Note:** `mode="sheet"` does not render through Ark, so `.Original` sub-parts only apply in modal mode. `DialogSheet` is internal and reuses the same DOM (`data-scope="dialog"` / `data-part="header|body|footer|content"`) for CSS and testing hooks.

### Usage

```jsx
import { Dialog } from '@balikjs/mobile'

// Sheet mode (default) — slides up from bottom
<Dialog open={open()} onOpenChange={(d) => setOpen(d.open)} title="Share">
  <p>Share this item with your contacts.</p>
</Dialog>

// Modal mode — centered overlay with close × button
<Dialog
  mode="modal"
  open={open()}
  onOpenChange={(d) => setOpen(d.open)}
  title="Confirm"
  confirmLabel="Delete"
  danger
  onConfirm={handleDelete}
>
  <p>Are you sure you want to delete this item?</p>
</Dialog>

// Single button (centered)
<Dialog
  open={open()}
  onOpenChange={(d) => setOpen(d.open)}
  title="Success"
  showCancel={false}
  confirmLabel="Got It"
  onConfirm={() => setOpen(false)}
>
  <p>Operation completed successfully.</p>
</Dialog>

// No buttons — dismiss via backdrop only
<Dialog
  open={open()}
  onOpenChange={(d) => setOpen(d.open)}
  title="Information"
  showCancel={false}
  showConfirm={false}
>
  <p>Tap the backdrop to dismiss.</p>
</Dialog>
```

---

## Modal (Removed)

The `Modal` component has been removed. Its functionality is now directly in `Dialog` via `mode="modal"`.

| Old API | New API |
|---|---|
| `<Modal open={...} title="..." />` | `<Dialog mode="modal" open={...} title="..." />` |
| `Modal.Original` | `Dialog.Original` (full Ark UI Dialog namespace) |

### DOM structure (via `Dialog mode="modal"`)

```html
<div data-scope="dialog">                                        <!-- ArkDialog.Root -->
  <div data-scope="dialog" data-part="backdrop" data-state="open" />
  <div data-scope="dialog" data-part="positioner" data-state="open">
    <div class="balik-dialog ...contentModal..."
         role="dialog" aria-modal="true" data-state="open">
      <h2 class="...title...">Title</h2>
      <div class="...body...">
        <!-- children -->
      </div>
      <div class="...footer...">
        <button>Cancel</button>
        <button>Confirm</button>
      </div>
      <button class="...close...">×</button>                      <!-- Dialog.CloseTrigger -->
    </div>
  </div>
</div>
```

### Escape hatch

**`Dialog.Original`** — the full Ark UI `Dialog` namespace (replaces `Modal.Original`):

```jsx
<Dialog.Original.Root open={open()} onOpenChange={...}>
  <Dialog.Original.Trigger>Open</Dialog.Original.Trigger>
  <Dialog.Original.Backdrop />
  <Dialog.Original.Positioner>
    <Dialog.Original.Content>
      <Dialog.Original.Title>Title</Dialog.Original.Title>
      <Dialog.Original.Description>Description</Dialog.Original.Description>
      <Dialog.Original.CloseTrigger>X</Dialog.Original.CloseTrigger>
    </Dialog.Original.Content>
  </Dialog.Original.Positioner>
</Dialog.Original.Root>
```

---

## Confirm

Confirm is a pre-configured <code>Dialog</code> that defaults to <code>mode="sheet"</code>. It renders a header title (default <code>"Confirm"</code>) above the message and the Cancel + Confirm action buttons. The message goes in <code>children</code>.

### Anatomy

| balik | base | Slot |
|---|---|---|
| `<Confirm>` | `<Dialog mode="sheet">` | `{children}` → body content |
| cancel button | `<Button>` (outline, sm) | text from `cancelLabel` |
| confirm button | `<Button>` (solid, sm) | text from `confirmLabel` |

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `mode` | `'sheet'` \| `'modal'` | `'sheet'` | Visual presentation mode |
| `title` | `string` | `'Confirm'` | Header title text |
| `confirmLabel` | `string` | `'确认'` | Confirm button text |
| `cancelLabel` | `string` | `'取消'` | Cancel button text |
| `danger` | `boolean` | `false` | Makes confirm button red |
| `loading` | `boolean` | `false` | Shows spinner on confirm button |
| `onConfirm` | `() => void` | — | Called when confirm is clicked |
| `onCancel` | `() => void` | — | Called when cancel is clicked (dialog also closes) |
| (all Dialog props) | — | — | Passed through to `<Dialog>`. Note: `closeable` defaults to `false` |

### Usage

```jsx
import { Confirm } from '@balikjs/mobile'

const [open, setOpen] = createSignal(false)

<Confirm
  open={open()}
  onOpenChange={(d) => setOpen(d.open)}
  danger
  onConfirm={() => { /* delete logic */ }}
>
  <p>This action cannot be undone.</p>
</Confirm>
```

### Imperative

The imperative confirmation API is exported as a named function `confirm`:

```js
import { confirm } from '@balikjs/mobile'

try {
  await confirm({ danger: true, confirmLabel: 'Delete', children: 'Delete this item?' })
  // user confirmed
} catch (err) {
  if (err.code === 'CANCEL') {
    // user cancelled
  }
}
```

---

## Alert

Inline alert banner. No Ark UI dependency. Uses `role="alert"` for accessibility.

### Anatomy

| balik | Element | Slot |
|---|---|---|
| `<Alert>` | `<div role="alert">` | title text + optional description + optional close button |
| icon | `<span>` | SVG per intent |
| title | `<p>` | `title` prop (plain text) |
| description | `<p>` | `description` prop (plain text, optional) |
| close button | `<button>` | × SVG, rendered when `closeable` |

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | — | Alert heading text |
| `description` | `string` | — | Optional detail text |
| `intent` | `'info' \| 'success' \| 'warning' \| 'danger'` | `'info'` | Visual style |
| `closeable` | `boolean` | `false` | Show dismiss button |
| `onClose` | `() => void` | — | Called when dismiss button clicked |

### Usage

```jsx
import { Alert } from '@balikjs/mobile'

<Alert title="Success" description="Saved." intent="success" />
<Alert title="Danger" intent="danger" closeable onClose={() => {}} />
```

---

## Tabs

Compound component wrapped around Ark UI `Tabs`.

### Anatomy

| balik | Ark UI part | Slot |
|---|---|---|
| `<Tabs>` | `Tabs.Root` | state provider (`value`, `onValueChange`) |
| `<TabsList>` | `Tabs.List` | tab bar container, `position: relative` for indicator |
| `<TabsTrigger>` | `Tabs.Trigger` | individual tab button, requires `value` |
| `<TabsContent>` | `Tabs.Content` | content panel for a tab value |
| `<TabsIndicator>` | `Tabs.Indicator` | box frame around active tab (must be inside `<TabsList>`) |

### Props

| Part | Prop | Type | Description |
|---|---|---|---|
| `<Tabs>` | `variant` | `'indicator'` \| `'underline'` | Visual style (default `'indicator'`) |
| `<Tabs>` | `value` | `string` | Controlled tab value |
| `<Tabs>` | `onValueChange` | `(d: { value: string }) => void` | Change callback |
| `<TabsTrigger>` | `value` | `string` (required) | Tab identifier |
| `<TabsTrigger>` | `disabled` | `boolean` | Disable tab |
| `<TabsContent>` | `value` | `string` (required) | Match tab identifier |

### Escape hatch

**`Tabs.Original`** — the full Ark UI `Tabs` namespace.

### Usage

```jsx
import { Tabs } from '@balikjs/mobile'

// Indicator variant (default) — box frame around active tab
<Tabs value="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
    <TabsIndicator />
  </TabsList>
  <TabsContent value="tab1">Panel 1</TabsContent>
  <TabsContent value="tab2">Panel 2</TabsContent>
</Tabs>

// Underline variant — accent bottom border on active trigger
<Tabs value="tab1" variant="underline">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Panel 1</TabsContent>
  <TabsContent value="tab2">Panel 2</TabsContent>
</Tabs>
```

---

## ToggleGroup

Compound component wrapping Ark UI `ToggleGroup`. A set of toggleable buttons where one (single) or more (multiple) can be selected.

### DOM structure

```html
<div class="balik-toggle-group ...">                        <!-- ToggleGroup.Root -->
  <button class="balik-toggle-group__item ..."              <!-- ToggleGroup.Item -->
          data-state="on">
    Option A
  </button>
  <button class="balik-toggle-group__item ..."              <!-- ToggleGroup.Item -->
          data-state="off">
    Option B
  </button>
  <button class="balik-toggle-group__item ..."              <!-- ToggleGroup.Item -->
          data-state="off">
    Option C
  </button>
</div>
```

### Anatomy mapping

| balik | Ark UI part | Slot |
|-------|-------------|------|
| `<ToggleGroup>` | `ToggleGroup.Root` | State provider (`value`, `onValueChange`, `multiple`) |
| `<ToggleGroupItem>` | `ToggleGroup.Item` | `{children}` → button label |

### States

| Attribute | State |
|-----------|-------|
| `data-state="on"` | Item is selected (solid accent background, white text) |
| `data-state="off"` | Item is not selected (outline style) |
| `data-disabled` | Item is disabled (neutral gray) |

### Props

| Part | Prop | Type | Default | Description |
|------|------|------|---------|-------------|
| `<ToggleGroup>` | `value` | `string[]` | — | Controlled value |
| `<ToggleGroup>` | `onValueChange` | `(d: { value: string[] }) => void` | — | Change callback |
| `<ToggleGroup>` | `multiple` | `boolean` | `false` | Allow multiple selection |
| `<ToggleGroup>` | `size` | `'xs'` \| `'sm'` \| `'md'` \| `'lg'` \| `'xl'` | `'md'` | Size variant |
| `<ToggleGroup>` | `intent` | `'default'` \| `'neutral'` \| `'accent'` | `'default'` | Selected-pill border/emphasis. `default`/`accent` use the accent outline border; `neutral` the neutral outline border. |
| `<ToggleGroup>` | `invalid` | `boolean` | `false` | Danger border + `aria-invalid`/`data-invalid`; also propagated from a parent `Field` context |
| `<ToggleGroupItem>` | `value` | `string` (required) | — | Item identifier |
| `<ToggleGroupItem>` | `disabled` | `boolean` | — | Disable item |

### Usage

```jsx
import { ToggleGroup } from '@balikjs/mobile'

// Single select (radio-style)
const [value, setValue] = createSignal(['a'])

<ToggleGroup value={value()} onValueChange={(d) => setValue(d.value)}>
  <ToggleGroupItem value="a">Option A</ToggleGroupItem>
  <ToggleGroupItem value="b">Option B</ToggleGroupItem>
  <ToggleGroupItem value="c">Option C</ToggleGroupItem>
</ToggleGroup>

// Multiple select (checkbox-style)
<ToggleGroup multiple value={['html', 'css']}>
  <ToggleGroupItem value="html">HTML</ToggleGroupItem>
  <ToggleGroupItem value="css">CSS</ToggleGroupItem>
  <ToggleGroupItem value="js">JavaScript</ToggleGroupItem>
  <ToggleGroupItem value="ts" disabled>TypeScript</ToggleGroupItem>
</ToggleGroup>

// Intent + invalid
<ToggleGroup intent="accent" invalid value={['all']}>
  <ToggleGroupItem value="all">All</ToggleGroupItem>
  <ToggleGroupItem value="mine">Mine</ToggleGroupItem>
</ToggleGroup>

// Sizes
<ToggleGroup size="sm" value={['all']}>
  <ToggleGroupItem value="sm">SM</ToggleGroupItem>
  <ToggleGroupItem value="md">MD</ToggleGroupItem>
  <ToggleGroupItem value="lg">LG</ToggleGroupItem>
</ToggleGroup>
```

---

## FilterGroup

A generic multi-select filter bar rendered as independent pill chips, built on the **`Button`** component (`variant`/`intent`). An "All" chip is always visible beside the toggle chips. Selecting any chip clears "All"; clearing everything falls back to "All".

> **Design note:** FilterGroup renders its pills through `Button` (not `ToggleGroup`) to reuse Button's variant/intent styling and the neutral/outline/solid state language. The multi-select add/remove logic is reimplemented here instead of delegating to ToggleGroup's selection machinery. ToggleGroup still exists for consumers who want a plain segmented control.

### DOM structure

```html
<div>                                                            <!-- outer wrapper -->
  <div class="balik-filter-group__group ...">                    <!-- full-width flex row (sticky when sticky prop set) -->
    <button class="balik-button balik-button--solid ... pill">  <!-- "All" pill: Button, solid+default when active -->
      All
    </button>
    <div class="balik-filter-group__list ...">                   <!-- flex: 1 1 auto, hidden-scrollbar container -->
      <button class="balik-button balik-button--outline ... pill"   <!-- Button pill: outline+default when selected -->
              data-state="on">
        Option
      </button>
      ...
    </div>
  </div>
</div>
```

Every chip (the "All" button and each pill) is an independent rounded pill (`border-radius: var(--b-radius-round)`) with a `gap` between chips. The "All" chip uses `variant="solid" intent="default"` when active, `variant="outline" intent="neutral"` otherwise; the item pills use `variant="outline" intent="default"` when selected and `intent="neutral"` otherwise. The chips never wrap. The pills live in their own scroll container (`.list`, `overflow-x: auto`, scrollbar hidden) next to the "All" chip in a larger full-width flex row (`.group`, `width: 100%; align-items: center`) — so the "All" chip stays fixed while the remaining chips slide horizontally. When the `sticky` prop is set, the whole row sticks to the top of the page while scrolling vertically.

### Anatomy mapping

| balik | base | Slot |
|-------|------|------|
| `<FilterGroup>` | `Button` × pills + `<button>` | `{children}` → — |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | — | CSS class for the outer wrapper `<div>` |
| `groupClass` | `string` | — | CSS class for the pills scroll container |
| `buttonClass` | `string` | — | CSS class applied to every pill (the "All" button and each item) |
| `size` | `'xs'` \| `'sm'` \| `'md'` \| `'lg'` \| `'xl'` | `'md'` | Size variant (passed to every Button pill) |
| `items` | `{ value: string, label: string, disabled?: boolean }[]` | `[]` | Array of filter options rendered as pills |
| `allLabel` | `string` | `'All'` | Label text for the "All" button |
| `value` | `string[]` | `[]` | Controlled selected values (`[]` = "All" active) |
| `defaultValue` | `string[]` | `[]` | Initial selected values when uncontrolled (used when `value` is not provided) |
| `sticky` | `boolean \| number` | — | When set, the row is `position: sticky; top: 0`. Pass a number to override the `top` offset in px |
| `onValueChange` | `(value: string[]) => void` | — | Callback fired with the selected values array (`[]` = "All") |

### Usage

```jsx
import { FilterGroup } from '@balikjs/mobile'
import { createSignal } from 'solid-js'

const [value, setValue] = createSignal([])

// Basic
<FilterGroup
  size="xs"
  items={[
    { value: 'pending', label: 'Pending' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
  ]}
  onValueChange={setValue}
/>

// With default values and custom "All" label
<FilterGroup
  size="sm"
  allLabel="All Status"
  value={['active']}
  items={[
    { value: 'pending', label: 'Pending' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
  ]}
  onValueChange={(v) => console.log(v.length === 0 ? 'All' : v)}
/>
```

---

## BottomSheet

Bottom sheet that slides up from the bottom edge. No Ark UI dependency. Custom implementation with Portal, backdrop, header, and slide-up animation.

BottomSheet is a **free-form presentation layer** — exactly three parts: backdrop + optional header (grabber and/or title) + content. When `title` is provided it renders in the header, so dragging the title moves the sheet the same way as dragging the grabber. Other headers and footers are regular consumer content. The content area is a `display: flex; flex-direction: column` container with no padding, no margin, no scrolling. Spacing and scrolling are entirely consumer-owned (a scrollable section is a `flex: 1; min-height: 0; overflow-y: auto` child; keep horizontal padding on an inner wrapper so the scrollbar stays at the sheet edge).

### DOM structure

```html
<div class="...backdrop..." data-open />       <!-- backdrop, click to close -->
<div class="balik-bottom-sheet ...sheet..."     <!-- sheet container, L3 radius -->
     data-open role="dialog" aria-modal="true" aria-labelledby="...">
  <div class="...header..." data-part="header">       <!-- header (if draggable or title) -->
    <div class="...grabberRow...">                    <!-- grabber (if draggable) -->
      <div class="...grabber..." data-part="grabber" />
    </div>
    <h2 class="...title..." data-part="title">Title</h2> <!-- title (if provided) -->
  </div>
  <div class="...content..." data-part="content">   <!-- pure content container -->
    <!-- consumer-owned spacing, headers, and scrolling -->
  </div>
</div>
```

### Anatomy mapping

| balik | Element | Slot |
|---|---|---|
| `<BottomSheet>` | Portal + custom | `children` → content area |
| backdrop | `<div>` | `data-open` drives opacity transition |
| sheet | `<div>` | `data-open` drives translateY slide-up |
| header | `<div>` | rendered when `draggable` or `title`; drag-to-dismiss surface |
| grabber | `<div>` | rendered only when `draggable` |
| title | `<h2>` | rendered when `title` is provided; also the dialog's accessible name |
| content | `<div>` | `{children}` — no padding, no scroll (pad inner wrappers to keep scrollbars at the edge) |

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | required | Show/hide the bottom sheet |
| `onOpenChange` | `(open: boolean) => void` | — | Called when backdrop is tapped or header drag closes |
| `onOpen` | `() => void` | — | Called on the closed → open transition |
| `onClose` | `() => void` | — | Called on the open → closed transition |
| `title` | `string` | — | Optional title rendered in the draggable header |
| `dismissible` | `boolean` | `true` | Allow dismissal via backdrop tap / header drag |
| `draggable` | `boolean` | `true` | Render the grabber and enable drag-to-dismiss |
| `backdropBlur` | `boolean` | `true` | Apply backdrop blur |
| `class` | `string` | — | Class for the sheet container |
| `contentClass` | `string` | — | Class for the content container |

> **Focus behavior:** while open, BottomSheet focus-traps its content via the shared `@zag-js/focus-trap` stack (`trapFocus`). When the sheet is opened inside a modal Dialog, activating the sheet's trap pauses the parent dialog's focus trap (Ark uses the same stack), and deactivating it resumes the dialog's trap. This keeps a portaled sheet's interactive content (e.g. a Select filter input) focusable on iOS. `initialFocus` is `false` (no auto-focus) and `allowOutsideClick` is `true` (backdrop tap still dismisses).

### Escape hatch

None — BottomSheet is a custom implementation without an Ark UI primitive.

### Usage

```jsx
import { BottomSheet, Button } from '@balikjs/mobile'

const [open, setOpen] = createSignal(false)

<Button onClick={() => setOpen(true)}>Open</Button>
<BottomSheet open={open()} onOpenChange={setOpen} title="Details">
  <p>Content goes here. Tap backdrop to close.</p>
</BottomSheet>
```

---

## Empty

Empty state placeholder. No Ark UI dependency. A simple container with an optional icon and a text label.

### Anatomy

| balik | Element | Slot |
|---|---|---|
| `<Empty>` | `<div>` | optional icon + title text |
| icon | user-supplied element | `icon` prop (rendered when provided) |
| title | `<p>` | `title` prop (plain text, default `"No data"`) |

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | `"No data"` | Display text |
| `icon` | `JSX.Element` | — | Optional icon rendered above the title |

### Usage

```jsx
import { Empty } from '@balikjs/mobile'
import { SearchX } from 'lucide-solid'

<Empty />
<Empty title="No results" />
<Empty title="Nothing found" icon={<SearchX size={48} />} />
```

---

## Drawer

Side panel that slides in from the left or right edge. No Ark UI dependency. Custom implementation with Portal, backdrop, and slide animation.

### DOM structure

```html
<div class="...backdrop..." data-open />       <!-- backdrop, click to close -->
<div class="balik-drawer ...panel..."           <!-- panel, full height -->
     data-open role="dialog" aria-modal="true" aria-label="...">
  <div class="...header...">                     <!-- header (if title) -->
    <h2 class="...title...">Title</h2>
  </div>
  <div class="...body...">                       <!-- scrollable body -->
    <!-- children -->
  </div>
</div>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | required | Show/hide the drawer |
| `onOpenChange` | `(open: boolean) => void` | — | Called when backdrop is tapped |
| `title` | `string` | — | Optional header title |
| `side` | `'left'` \| `'right'` | `'right'` | Slide-in direction |

### Usage

```jsx
import { Drawer } from '@balikjs/mobile'

<Drawer open={open()} onOpenChange={setOpen} title="Menu">
  <nav>
    <a href="/profile">Profile</a>
    <a href="/settings">Settings</a>
  </nav>
</Drawer>

<Drawer open={open()} onOpenChange={setOpen} side="left" title="Filters">
  <p>Filter options here.</p>
</Drawer>
```

---

## Card

A simple L2 container with border-radius. No Ark UI dependency.

### Anatomy

| balik | Element | Slot |
|---|---|---|
| `<Card>` | `<div>` | `{children}` content |

### Props

All native `<div>` HTML attributes pass through. No custom props.

### Usage

```jsx
import { Card } from '@balikjs/mobile'

<Card style={{ padding: '16px' }}>Content</Card>
```

---

## Slider

Single-value slider for selecting a numeric value from a range. Wraps Ark UI `Slider`.

### DOM structure

```html
<div class="balik-slider ...">                         <!-- ArkSlider.Root -->
  <label class="...label...">Volume</label>             <!-- ArkSlider.Label (if label prop) -->
  <div class="...control...">                           <!-- ArkSlider.Control -->
    <div class="...track...">                            <!-- ArkSlider.Track -->
      <div class="...range..." />                        <!-- ArkSlider.Range (filled portion) -->
    </div>
    <div class="...thumb..." />                          <!-- ArkSlider.Thumb -->
  </div>
  <div class="...valueText...">70</div>                 <!-- ArkSlider.ValueText -->
  <input type="hidden" />                               <!-- ArkSlider.HiddenInput -->
</div>
```

### Anatomy mapping

| balik | Ark UI part | Slot |
|---|---|---|
| `<Slider>` | `Slider.Root` | `label` prop → `Slider.Label`, children → — |
| `<Slider.Label>` | `Slider.Label` | label text |
| `<Slider.Control>` | `Slider.Control` | — |
| `<Slider.Track>` | `Slider.Track` | — |
| `<Slider.Range>` | `Slider.Range` | filled track portion |
| `<Slider.Thumb>` | `Slider.Thumb` | — |
| `<Slider.ValueText>` | `Slider.ValueText` | current value display |
| `<Slider.HiddenInput>` | `Slider.HiddenInput` | — |

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | — | Optional label text |
| `value` | `number[]` | — | Controlled value, e.g. `[50]` |
| `min` | `number` | `0` | Minimum value |
| `max` | `number` | `100` | Maximum value |
| `step` | `number` | `1` | Step increment |
| `disabled` | `boolean` | `false` | Disable the slider |
| (all Ark UI SliderRoot props) | — | — | `onValueChange`, etc. |

### Escape hatch

**`Slider.Original`** — the full Ark UI `Slider` namespace.

### Usage

```jsx
import { Slider } from '@balikjs/mobile'

<Slider value={[50]} />
<Slider label="Volume" value={[70]} />
<Slider min={0} max={1000} step={10} value={[250]} />
<Slider disabled value={[30]} />
```

---

## PinInput

Verification code / OTP input. Wraps Ark UI `PinInput`. Each digit is a separate input field.

### DOM structure

```html
<div class="balik-pin-input ...">                       <!-- PinInput.Root -->
  <label class="...label...">OTP Code</label>            <!-- PinInput.Label -->
  <div class="...control...">                             <!-- PinInput.Control -->
    <input class="...input..." type="text" />             <!-- PinInput.Input × N -->
    <input class="...input..." type="text" />
    <input class="...input..." type="text" />
    <input class="...input..." type="text" />
  </div>
  <input hidden />                                       <!-- PinInput.HiddenInput -->
</div>
```

### Anatomy mapping

| balik | Ark UI part | Slot |
|---|---|---|
| `<PinInput>` | `PinInput.Root` | children → Label + Control + Inputs |
| `<PinInputLabel>` | `PinInput.Label` | label text |
| `<PinInputControl>` | `PinInput.Control` | flex container for inputs |
| `<PinInputInput>` | `PinInput.Input` | single digit field, requires `index` |
| `<PinInputHiddenInput>` | `PinInput.HiddenInput` | rendered automatically by `<PinInput>`; no-op placeholder |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string[]` | — | Controlled value array, e.g. `['1', '2', '3', '4']` |
| `placeholder` | `string` | `"○"` | Placeholder text per input |
| `mask` | `boolean` | `false` | Password-style masking |
| `otp` | `boolean` | `false` | Enable native SMS OTP autofill |
| `type` | `'numeric' \| 'alphanumeric' \| 'alphabetic'` | `'numeric'` | Allowed character type |
| `disabled` | `boolean` | `false` | Disable all inputs |
| `invalid` | `boolean` | `false` | Show error state |
| `blurOnComplete` | `boolean` | `false` | Blur after all digits entered |
| `name` | `string` | — | Input `name` for form submission — required for the hidden input to join a `<form>` |
| `size` | `'xs'` \| `'sm'` \| `'md'` \| `'lg'` \| `'xl'` | `'md'` | Primary component sizing, input width = height (square) |
| `onValueComplete` | `(d: ValueChangeDetails) => void` | — | Fires when all digits filled |

> **Form submission**: `<PinInput>` renders its hidden input automatically. The submitted field only joins the form when `name` is set, e.g. `<PinInput name="otp">`.
>
> **Centering**: `<PinInput>`'s root is `flex-direction: column`, so inputs are centered horizontally with `align-items: center` (not `justify-content`).

### Sub-component props

| Component | Prop | Type | Description |
|-----------|------|------|-------------|
| `<PinInputInput>` | `index` | `number` (required) | Digit position (0-based) |

### Escape hatch

**`PinInput.Original`** — the full Ark UI `PinInput` namespace.

### Usage

```jsx
import { PinInput } from '@balikjs/mobile'

// Default 4-digit
<PinInput placeholder="0">
  <PinInputLabel>Enter PIN</PinInputLabel>
  <PinInputControl>
    <For each={[0, 1, 2, 3]}>{(i) => <PinInputInput index={i} />}</For>
  </PinInputControl>
</PinInput>

// 6-digit masked OTP
<PinInput mask otp placeholder="*">
  <PinInputControl>
    <For each={[0, 1, 2, 3, 4, 5]}>{(i) => <PinInputInput index={i} />}</For>
  </PinInputControl>
</PinInput>

// Controlled with completion callback
<PinInput
  onValueChange={(d) => console.log(d.valueAsString)}
  onValueComplete={(d) => alert('Done: ' + d.valueAsString)}
>
  <PinInputControl>
    <For each={[0, 1, 2, 3]}>{(i) => <PinInputInput index={i} />}</For>
  </PinInputControl>
</PinInput>
```

---

## FileUpload

File upload component with drag & drop zone, file list, and preview. Wraps Ark UI `FileUpload`.

### DOM structure

```html
<div class="balik-file-upload ...">                     <!-- FileUpload.Root -->
  <label class="...label...">Upload files</label>        <!-- FileUpload.Label -->
  <div class="...dropzone...">                            <!-- FileUpload.Dropzone -->
    <svg class="...dropzoneIcon...">upload icon</svg>
    <span class="...dropzoneText...">Drag & drop</span>
  </div>
  <ul class="...itemGroup...">                            <!-- FileUpload.ItemGroup -->
    <li class="...item...">                               <!-- FileUpload.Item -->
      <div class="...itemPreview...">                      <!-- FileUpload.ItemPreview -->
        <img class="...itemPreviewImage..." />              <!-- FileUpload.ItemPreviewImage -->
      </div>
      <div class="...itemName...">file.pdf</div>           <!-- FileUpload.ItemName -->
      <div class="...itemSizeText...">1.2 MB</div>         <!-- FileUpload.ItemSizeText -->
      <button class="...itemDeleteTrigger...">×</button>   <!-- FileUpload.ItemDeleteTrigger -->
    </li>
  </ul>
  <button class="...trigger...">Upload</button>          <!-- FileUpload.Trigger -->
  <button class="...clearTrigger...">Clear</button>      <!-- FileUpload.ClearTrigger -->
  <input type="file" hidden />                           <!-- FileUpload.HiddenInput -->
</div>
```

### Anatomy mapping

| balik | Ark UI part | Slot |
|---|---|---|
| `<FileUpload>` | `FileUpload.Root` | children → all sub-parts |
| `<FileUploadLabel>` | `FileUpload.Label` | label text |
| `<FileUploadDropzone>` | `FileUpload.Dropzone` | default upload icon + text, or `children` override |
| `<FileUploadTrigger>` | `FileUpload.Trigger` | default "Upload" button + icon, or `children` override |
| `<FileUploadItemGroup>` | `FileUpload.ItemGroup` | file list container |
| `<FileUploadItem>` | `FileUpload.Item` | requires `file` prop |
| `<FileUploadItemPreview>` | `FileUpload.ItemPreview` | image preview or file fallback icon |
| `<FileUploadItemPreviewImage>` | `FileUpload.ItemPreviewImage` | image thumbnail |
| `<FileUploadItemName>` | `FileUpload.ItemName` | file name |
| `<FileUploadItemSizeText>` | `FileUpload.ItemSizeText` | formatted file size |
| `<FileUploadItemDeleteTrigger>` | `FileUpload.ItemDeleteTrigger` | × delete button |
| `<FileUploadClearTrigger>` | `FileUpload.ClearTrigger` | default "Clear" button, or `children` override |
| `<FileUploadHiddenInput>` | `FileUpload.HiddenInput` | rendered automatically by `<FileUpload>`; no-op placeholder |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `accept` | `Record<string, string[]> \| FileMimeType \| FileMimeType[]` | — | Accepted file types |
| `maxFiles` | `number` | `1` | Maximum number of files |
| `maxFileSize` | `number` | `Infinity` | Max file size in bytes |
| `minFileSize` | `number` | `0` | Min file size in bytes |
| `disabled` | `boolean` | `false` | Disable upload |
| `invalid` | `boolean` | `false` | Error state |
| `allowDrop` | `boolean` | `true` | Enable drag & drop |
| `onFileAccept` | `(d: FileAcceptDetails) => void` | — | Called on accepted files |
| `onFileReject` | `(d: FileRejectDetails) => void` | — | Called on rejected files |
| `validate` | `(file: File) => FileError[] \| null` | — | Custom file validation |

### Escape hatch

**`FileUpload.Original`** — the full Ark UI `FileUpload` namespace.

### Usage

```jsx
import { FileUpload } from '@balikjs/mobile'

// Default with dropzone
<FileUpload maxFiles={3} onFileAccept={(d) => console.log(d.files)}>
  <FileUploadLabel>Upload attachments</FileUploadLabel>
  <FileUploadDropzone />
  <FileUploadItemGroup />
  <FileUploadClearTrigger />
</FileUpload>
```

The hidden `<input type="file">` is rendered automatically by `<FileUpload>`, so clicking the dropzone or trigger opens the system file picker without any extra markup.

---

## QrCode

QR code display component. Renders a QR code from a string value with optional download and overlay logo. Wraps Ark UI `QrCode`.

### DOM structure

```html
<div class="balik-qr-code ...">                         <!-- QrCode.Root -->
  <div class="...frameWrapper...">                       <!-- wrapper for positioning -->
    <svg class="...frame..." viewBox="0 0 ...">           <!-- QrCode.Frame -->
      <path class="...pattern..." />                       <!-- QrCode.Pattern -->
    </svg>
    <div class="...overlay...">                            <!-- QrCode.Overlay -->
      <!-- overlay content -->
    </div>
  </div>
  <button class="...downloadTrigger...">Download</button> <!-- QrCode.DownloadTrigger -->
</div>
```

### Anatomy mapping

| balik | Ark UI part | Slot |
|---|---|---|
| `<QrCode>` | `QrCode.Root` | children → Frame + Overlay + DownloadTrigger |
| `<QrCodeFrame>` | `QrCode.Frame` | SVG element wrapping the QR pattern |
| `<QrCodePattern>` | `QrCode.Pattern` | SVG path for the QR code dots |
| `<QrCodeOverlay>` | `QrCode.Overlay` | centered overlay for logo/icons |
| `<QrCodeDownloadTrigger>` | `QrCode.DownloadTrigger` | default "Download" button, or `children` override |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | required | Text to encode |
| `encoding` | `QrCodeGenerateOptions` | — | Encoding config (e.g. `{ ecc: 'H' }`) |
| `onValueChange` | `(d: ValueChangeDetails) => void` | — | Value change callback |

### Sub-component props

| Component | Prop | Type | Description |
|-----------|------|------|-------------|
| `<QrCodeDownloadTrigger>` | `fileName` | `string` | Download filename |
| `<QrCodeDownloadTrigger>` | `mimeType` | `string` | MIME type (e.g. `'image/png'`) |
| `<QrCodeDownloadTrigger>` | `quality` | `number` | Image quality (0–1) |

### Escape hatch

**`QrCode.Original`** — the full Ark UI `QrCode` namespace.

### Usage

```jsx
import { QrCode } from '@balikjs/mobile'

// Basic QR code
<QrCode value="https://example.com">
  <QrCodeFrame />
</QrCode>

// With download and overlay logo
<QrCode value="https://example.com">
  <QrCodeFrame>
    <QrCodeOverlay>
      <span style={{ 'font-weight': 700, color: 'var(--color-accent-9)' }}>
        B
      </span>
    </QrCodeOverlay>
  </QrCodeFrame>
  <QrCodeDownloadTrigger fileName="qrcode.png" mimeType="image/png" />
</QrCode>

// Controlled with dynamic value
const [value, setValue] = createSignal('https://example.com')

<QrCode value={value()}>
  <QrCodeFrame />
</QrCode>
```

---

## RatingGroup

Star rating component. Supports half stars, custom count, and read-only display. Wraps Ark UI `RatingGroup`. Stars are inline SVG with automatic full/half/empty states driven by `useRatingGroupItemContext()`.

### DOM structure

```html
<div class="balik-rating-group ...">                    <!-- RatingGroup.Root -->
  <label class="...label...">Rating</label>              <!-- RatingGroup.Label -->
  <div class="...control...">                             <!-- RatingGroup.Control -->
    <span class="...item..." data-highlighted>             <!-- RatingGroup.Item × N -->
      <svg>full star</svg>
    </span>
    <span class="...item..." data-checked>
      <svg>full star</svg>
    </span>
    <span class="...item...">
      <svg>empty star</svg>
    </span>
    ...
  </div>
  <input hidden />                                       <!-- RatingGroup.HiddenInput -->
</div>
```

### Anatomy mapping

| balik | Ark UI part | Slot |
|---|---|---|
| `<RatingGroup>` | `RatingGroup.Root` | children → Label + Control + Items |
| `<RatingGroupLabel>` | `RatingGroup.Label` | label text |
| `<RatingGroupControl>` | `RatingGroup.Control` | flex container for items |
| `<RatingGroupItem>` | `RatingGroup.Item` | single star, requires `index`. Default renders full/half/empty SVG |
| `<RatingGroupHiddenInput>` | `RatingGroup.HiddenInput` | hidden input for forms |

### States

The `RatingGroup.Item` reads `useRatingGroupItemContext()` for `ItemState` to render:

| ItemState | SVG rendered |
|-----------|-------------|
| `checked` or `highlighted` + not `half` | Full star (filled) |
| `half` | Half star (50% gradient fill) |
| otherwise | Empty star (outline only) |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `number` | — | Controlled value |
| `count` | `number` | `5` | Number of stars |
| `allowHalf` | `boolean` | `false` | Enable half-star selection |
| `disabled` | `boolean` | `false` | Disable interaction |
| `readOnly` | `boolean` | `false` | Display-only, no click |
| `onValueChange` | `(d: ValueChangeDetails) => void` | — | Value change callback |
| `onHoverChange` | `(d: HoverChangeDetails) => void` | — | Hover change callback |

### Sub-component props

| Component | Prop | Type | Description |
|-----------|------|------|-------------|
| `<RatingGroupItem>` | `index` | `number` (required) | Star position (0-based) |

### Escape hatch

**`RatingGroup.Original`** — the full Ark UI `RatingGroup` namespace.

### Usage

```jsx
import { RatingGroup } from '@balikjs/mobile'

// Default 5 stars
<RatingGroup value={4}>
  <RatingGroupLabel>Rating</RatingGroupLabel>
  <RatingGroupControl>
    <For each={[0, 1, 2, 3, 4]}>{(i) => <RatingGroupItem index={i} />}</For>
  </RatingGroupControl>
</RatingGroup>

// Half stars, controlled
const [value, setValue] = createSignal(3.5)

<RatingGroup allowHalf value={value()} onValueChange={(d) => setValue(d.value)}>
  <RatingGroupControl>
    <For each={[0, 1, 2, 3, 4]}>{(i) => <RatingGroupItem index={i} />}</For>
  </RatingGroupControl>
</RatingGroup>

// 10 stars, read-only display
<RatingGroup count={10} value={7} readOnly>
  <RatingGroupControl>
    <For each={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]}>
      {(i) => <RatingGroupItem index={i} />}
    </For>
  </RatingGroupControl>
</RatingGroup>
```

---

## Progress

Linear progress bar. Wraps Ark UI `Progress`. Supports size variants and striped animation.

### DOM structure

```html
<div class="balik-progress ...">                         <!-- Progress.Root -->
  <label class="...label...">Uploading</label>            <!-- Progress.Label -->
  <div class="...track..." data-part="track">              <!-- Progress.Track -->
    <div class="...range..." data-part="range" />          <!-- Progress.Range -->
  </div>
  <span class="...valueText...">60%</span>                <!-- Progress.ValueText -->
</div>
```

### Anatomy mapping

| balik | Ark UI part | Slot |
|---|---|---|
| `<Progress>` | `Progress.Root` | children → Label + Track + ValueText |
| `<ProgressLabel>` | `Progress.Label` | label text |
| `<ProgressTrack>` | `Progress.Track` | background track |
| `<ProgressRange>` | `Progress.Range` | filled portion, width set by Ark UI |
| `<ProgressValueText>` | `Progress.ValueText` | percent/label text |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `number` | — | Controlled value (0–100) |
| `size` | `'xs'` \| `'sm'` \| `'md'` \| `'lg'` \| `'xl'` | `'md'` | Track height (4px / 6px / 8px / 12px / 16px) |
| `striped` | `boolean` | `false` | Animated stripe pattern on the range |

### Usage

```jsx
import { Progress } from '@balikjs/mobile'

<Progress value={60}>
  <ProgressLabel>Uploading files</ProgressLabel>
  <ProgressTrack>
    <ProgressRange />
  </ProgressTrack>
  <ProgressValueText />
</Progress>

<Progress value={45} striped size="lg">
  <ProgressTrack>
    <ProgressRange />
  </ProgressTrack>
</Progress>
```

---

## Toggle

On/off toggle button. Wraps Ark UI `Toggle`.

### DOM structure

```html
<button class="balik-toggle ..." data-pressed>           <!-- Toggle.Root -->
  <div class="...indicator..." hidden />                   <!-- Toggle.Indicator -->
  Label text
</button>
```

### Anatomy mapping

| balik | Ark UI part | Slot |
|---|---|---|
| `<Toggle>` | `Toggle.Root` | children → Indicator + label |
| `<ToggleIndicator>` | `Toggle.Indicator` | shown when pressed |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `pressed` | `boolean` | — | Controlled pressed state |
| `disabled` | `boolean` | `false` | Disable interaction |
| `onPressedChange` | `(pressed: boolean) => void` | — | Change callback |

### Usage

```jsx
import { Toggle } from '@balikjs/mobile'

// Icon-only toolbar
<Toggle><Bold size={16} /></Toggle>
<Toggle pressed><Italic size={16} /></Toggle>

// Controlled
const [pressed, setPressed] = createSignal(false)
<Toggle pressed={pressed()} onPressedChange={setPressed}>
  <ToggleIndicator />
  {pressed() ? 'On' : 'Off'}
</Toggle>
```

---

## Field

Form field layout primitive. Associates a label, input, and feedback text via simple props. Wraps Ark UI `Field`.

### Anatomy mapping

| balik | Ark UI part | Slot |
|---|---|---|
| `<Field>` | `Field.Root` | label + children (input) + error/helper text |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | `''` | Label text |
| `error` | `string` | `''` | Error message, marks the field invalid |
| `helper` | `string` | `''` | Helper text, shown when no error |
| `required` | `boolean` | `false` | Show `*` required indicator |
| `invalid` | `boolean` | `false` | Force invalid state |
| `disabled` | `boolean` | `false` | Disable the field |
| `readOnly` | `boolean` | `false` | Read-only state |
| `compact` | `boolean` | `false` | Row layout: label and input on one line |

Escape hatch: `Field.Original` (= Ark `Field`).

### Usage

```jsx
import { Field } from '@balikjs/mobile'

<Field label="Email" required error="Invalid email address">
  <Input placeholder="you@example.com" />
</Field>

<Field label="Email" compact>
  <Input placeholder="you@example.com" />
</Field>
```

---

## Fieldset

Groups related form fields inside a bordered card with optional helper text. Wraps Ark UI `Fieldset`. No legend.

### Anatomy mapping

| balik | Ark UI part | Slot |
|---|---|---|
| `<Fieldset>` | `Fieldset.Root` | children (fields) + helper text |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `helper` | `string` | `''` | Helper text |

Escape hatch: `Fieldset.Original` (= Ark `Fieldset`).

### Usage

```jsx
import { Fieldset } from '@balikjs/mobile'

<Fieldset helper="Select at least one interest.">
  <Field label="Standard"><Input /></Field>
  <Field label="Express"><Input /></Field>
</Fieldset>
```

---

## Pagination

Page navigation component. Wraps Ark UI `Pagination`.

### Anatomy mapping

| balik | Ark UI part | Slot |
|---|---|---|
| `<Pagination>` | `Pagination.Root` | children → PrevTrigger + Items + NextTrigger |
| `<PaginationItem>` | `Pagination.Item` | page number button, requires `page` |
| `<PaginationPrevTrigger>` | `Pagination.PrevTrigger` | previous page button |
| `<PaginationNextTrigger>` | `Pagination.NextTrigger` | next page button |
| `<PaginationEllipsis>` | `Pagination.Ellipsis` | `...` display |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `count` | `number` | — | Total number of pages |
| `pageSize` | `number` | `1` | Items per page |
| `page` | `number` | — | Controlled current page |
| `onPageChange` | `(d: PageChangeDetails) => void` | — | Change callback |

### Sub-component props

| Component | Prop | Type | Description |
|-----------|------|------|-------------|
| `<PaginationItem>` | `page` | `number` (required) | Page number |

### Usage

```jsx
import { Pagination } from '@balikjs/mobile'

<Pagination count={10} pageSize={1}>
  <PaginationPrevTrigger />
  <For each={Array(10)}>{(_, i) => <PaginationItem page={i() + 1}>{i() + 1}</PaginationItem>}</For>
  <PaginationNextTrigger />
</Pagination>
```

---

## Steps

Multi-step wizard / onboarding component. Wraps Ark UI `Steps`. Uses `useStepsItemContext()` for step indicator state.

### DOM structure

```html
<div class="balik-steps ...">                           <!-- Steps.Root -->
  <ol class="...list..." data-part="list">               <!-- Steps.List -->
    <li class="...item..." data-part="item">              <!-- Steps.Item -->
      <button class="...itemTrigger..." data-current>     <!-- Steps.Trigger -->
        <div class="...indicator...">1</div>              <!-- Steps.Indicator -->
        <span class="...itemTitle...">Details</span>
      </button>
      <div class="...separator..." />                     <!-- Steps.Separator -->
    </li>
    ...
  </ol>
  <div class="...content..." data-part="content">        <!-- Steps.Content -->
    Step content here
  </div>
  <div class="...completedContent...">                   <!-- Steps.CompletedContent -->
    All steps completed!
  </div>
  <button class="balik-button balik-button--outline balik-button--neutral ...">Previous</button>  <!-- Steps.PrevTrigger → Button (outline/neutral/sm) -->
  <button class="balik-button balik-button--solid balik-button--default ...">Next</button>       <!-- Steps.NextTrigger → Button (solid/default/sm) -->
</div>
```

### Anatomy mapping

| balik | Ark UI part | Slot |
|---|---|---|
| `<Steps>` | `Steps.Root` | children → List + Content + CompletedContent + Triggers |
| `<StepsList>` | `Steps.List` | step items container |
| `<StepsItem>` | `Steps.Item` | single step, requires `index` |
| `<StepsTrigger>` | `Steps.Trigger` | clickable step button |
| `<StepsIndicator>` | `Steps.Indicator` | step number or checkmark (`useStepsItemContext`) |
| `<StepsSeparator>` | `Steps.Separator` | connector line between steps |
| `<StepsContent>` | `Steps.Content` | panel for a step |
| `<StepsCompletedContent>` | `Steps.CompletedContent` | panel when all steps done |
| `<StepsPrevTrigger>` | `Steps.PrevTrigger` | previous step button — rendered through `Button` (`asChild`) |
| `<StepsNextTrigger>` | `Steps.NextTrigger` | next step button — rendered through `Button` (`asChild`) |
| `<StepsProgress>` | `Steps.Progress` | progress indicator |

> **Note:** `StepsPrevTrigger` / `StepsNextTrigger` reuse the shared `Button` via `asChild`. Prev = `variant="outline" intent="neutral" size="sm"`; Next = `variant="solid" size="sm"`. Any extra props (e.g. `onClick`) pass through to the underlying button. `StepsTrigger` (the clickable step header) keeps its custom indicator+title markup and is **not** a Button.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `step` | `number` | — | Controlled current step (0-based) |
| `vertical` | `boolean` | `false` | Vertical layout |
| `count` | `number` | auto | Total number of steps. **Optional** — inferred from the number of rendered `<StepsItem>`, so dynamic lists (`<For>`) work too. Pass explicitly to override |
| `linear` | `boolean` | `false` | Require steps in order |
| `onStepChange` | `(d: StepChangeDetails) => void` | — | Change callback |

### States

The `Steps.Indicator` reads `useStepsItemContext()`:

| ItemState | Indicator rendered |
|-----------|-------------------|
| `completed` | ✓ checkmark |
| `current` | step number (accent filled) |
| otherwise | step number (outline) |

### Usage

```jsx
import { Steps } from '@balikjs/mobile'

<Steps step={0}>
  <StepsList>
    <For each={['Cart', 'Address', 'Confirm']}>
      {(label, i) => (
        <StepsItem index={i()}>
          <StepsTrigger>
            <StepsIndicator />
            <span class="balik-steps-title">{label}</span>
          </StepsTrigger>
          {i() < 2 && <StepsSeparator />}
        </StepsItem>
      )}
    </For>
  </StepsList>
  <StepsContent index={0}>Cart content</StepsContent>
  <StepsContent index={1}>Address content</StepsContent>
  <StepsContent index={2}>Confirm content</StepsContent>
  <StepsCompletedContent>All done!</StepsCompletedContent>
  <div class="balik-steps-actions">
    <StepsPrevTrigger />
    <StepsNextTrigger />
  </div>
</Steps>
```

---

## StickyHeader

A header that sticks to the top of the viewport when scrolling. No Ark UI dependency. Pure `position: sticky` with configurable offset.

### DOM structure

```html
<div class="balik-sticky-header ..." style="top: 0px">
  Header content
</div>
```

### Anatomy mapping

| balik | Element | Slot |
|---|---|---|
| `<StickyHeader>` | `<div>` | `{children}` content |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `offsetTop` | `number` | `0` | Top offset in pixels (for use below existing fixed bars) |
| `shadow` | `boolean` | `false` | Show bottom shadow when sticky |
| (all HTML div attributes) | — | — | Pass through to the underlying `<div>` |

### Usage

```jsx
import { StickyHeader } from '@balikjs/mobile'

// Basic sticky header
<StickyHeader shadow>
  <h2>Section Title</h2>
</StickyHeader>

// Below a 48px fixed nav bar
<StickyHeader offsetTop={48} shadow>
  <div>Filter Bar</div>
</StickyHeader>
```

---

## SafeArea

Adds padding for device safe areas (notch, status bar, home indicator). Uses CSS `env(safe-area-inset-*)`. No Ark UI dependency.

### DOM structure

```html
<div class="balik-safe-area ..." style="padding-top: env(safe-area-inset-top)">
  Content
</div>
```

### Anatomy mapping

| balik | Element | Slot |
|---|---|---|
| `<SafeArea>` | `<div>` | `{children}` content |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `position` | `'top'` \| `'bottom'` \| `'left'` \| `'right'` | `'top'` | Which safe area inset to apply |
| (all HTML div attributes) | — | — | Pass through to the underlying `<div>` |

### Usage

```jsx
import { SafeArea } from '@balikjs/mobile'

// Top safe area (notch / status bar)
<SafeArea position="top">
  <header>App Header</header>
</SafeArea>

// Bottom safe area (home indicator)
<SafeArea position="bottom">
  <footer>Bottom Actions</footer>
</SafeArea>
```

---

## BackToTop

A fixed floating button that appears after scrolling past a threshold. Smoothly scrolls back to the top on click. No Ark UI dependency.

### DOM structure

```html
<button class="balik-back-to-top ..." aria-label="Back to top" style="...">
  <svg>chevron up</svg>
</button>
```

### Anatomy mapping

| balik | Element | Slot |
|---|---|---|
| `<BackToTop>` | `<button type="button">` | default chevron SVG or custom `icon` prop |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `threshold` | `number` | `200` | Scroll distance in px before the button appears |
| `target` | `() => HTMLElement` | `window` | Custom scroll container (getter function returning the element) |
| `icon` | `JSX.Element` | Chevron-up SVG | Custom icon |
| `aria-label` | `string` | `'Back to top'` | Accessible label |

### States

| State | CSS class | Behavior |
|-------|-----------|----------|
| Hidden | — | `opacity: 0; transform: scale(0.8); pointer-events: none` |
| Visible | `.visible` | `opacity: 1; transform: scale(1); pointer-events: auto` |

The component listens to `scroll` events on `window` (or a custom `target` element) and toggles visibility when `scrollY` / `scrollTop` exceeds `threshold`.

### Usage

```jsx
import { BackToTop } from '@balikjs/mobile'

// Default — watches window scroll
<BackToTop />

// Custom threshold (show after 400px)
<BackToTop threshold={400} />

// Scroll inside a container
<BackToTop target={() => document.querySelector('.panel')} />

// Custom icon
import { ChevronUp } from 'lucide-solid'
<BackToTop icon={<ChevronUp size={22} />} />
```

---

## DatePicker

iOS-style date picker with three wheel columns (year, month, day) and a built-in trigger button. Built entirely from scratch — no dependency on any Ark UI primitive. Touch-driven wheel physics (inertia, snap, spring bounce) are implemented using `requestAnimationFrame`.

### DOM structure (trigger, closed)

```html
<button class="balik-date-picker-trigger" type="button">
  <span>Sep 12, 2025</span>
  <svg class="icon"><!-- Calendar icon --></svg>
</button>
```

### DOM structure (panel, open)

```html
<!-- BottomSheet (rendered via Portal into document.body) -->
<div class="...backdrop..." data-open />                  <!-- BottomSheet backdrop -->
<div class="balik-bottom-sheet ...sheet..."               <!-- BottomSheet sheet -->
     data-open role="dialog" aria-modal="true">
  <div class="...content..." data-part="content">         <!-- BottomSheet content -->
    <div class="...header...">                            <!-- custom header -->
      <button>Cancel</button>
      <span class="...headerTitle...">Select Date</span>   <!-- title (centered) -->
      <button>Confirm</button>
    </div>
    <div class="pickerBody">
      <div class="columns">
        <div class="column"><!-- year wheel --></div>
        <div class="column"><!-- month wheel --></div>
        <div class="column"><!-- day wheel --></div>
      </div>
      <p class="weekday">Friday</p>
    </div>
  </div>
</div>
```

The backdrop and sheet animation are handled by BottomSheet.

### Anatomy mapping

| balik | Ark UI | Slot |
|---|---|---|
| `<DatePicker>` | — | Fully custom component |
| `<BottomSheet>` | — (custom) | Portal-based backdrop + slide-up sheet for the picker panel |
| header `<div>` | — (custom) | Cancel button + centered title + Confirm button |

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `Date` \| `string` \| `null` | `null` | Currently selected date. Accepts a `Date` object or a `"YYYY-MM-DD"` string |
| `onValueChange` | `(value: string` \| `null`) => void | — | Called when date is confirmed. Emits `"YYYY-MM-DD"` |
| `onConfirm` | `(value: string)` => void | — | Called on Confirm button press. Emits `"YYYY-MM-DD"` |
| `onCancel` | `()` => void | — | Called when picker is dismissed |
| `min` | `Date` | 100 years ago | Minimum selectable date |
| `max` | `Date` | 10 years ahead | Maximum selectable date |
| `title` | `string` | `'Select Date'` | Header title text |
| `placeholder` | `string` | `'Select Date'` | Trigger text when no value selected |
| `size` | `'xs'` \| `'sm'` \| `'md'` \| `'lg'` \| `'xl'` | `'md'` | Trigger size (same scale as `Input`) |
| `size` | `'xs'` \| `'sm'` \| `'md'` \| `'lg'` \| `'xl'` | `'md'` | Trigger size (same scale as `Input`) |
| `disabled` | `boolean` | `false` | Disable the trigger button |
| `invalid` | `boolean` | `false` | Danger border on trigger (also propagated from a parent `Field` context) |
| `closeOnBackdrop` | `boolean` | `false` | Close on backdrop tap. Default `false` — the picker requires explicit Cancel/Confirm. When `true`, backdrop tap dismisses. |
| `class` | `string` | — | Additional CSS class on trigger |

### Sizing

| Token | Value |
|---|---|
| Sequence | Primary (4px step) |
| `size` variants | `xs`–`xl`, default `md` (40px) |
| `border-width` | 1px |
| `border-radius` | `var(--b-radius-l1-{size})` (l1 family) |

The trigger button follows the Primary component sizing formula and supports the same `size` variants as `Input` (`xs`–`xl`, default `md`). Per-size tokens come from `--b-comp-height-*`, `--b-comp-padding-*-*`, `--b-comp-font-size-*`, and `--b-radius-l1-*`. The picker panel is a fixed-position bottom sheet; wheel items are 40px tall with a 40px highlight bar.

### Escape hatches

None — DatePicker is fully custom and does not wrap an Ark UI primitive.

### Usage

```jsx
import { DatePicker } from '@balikjs/mobile'

// Simple usage
<DatePicker />

// Controlled with value
<DatePicker
  value="2026-09-23"
  onValueChange={setSelectedDate}
/>

// With optional confirm callback
<DatePicker
  value="2026-09-23"
  onConfirm={(value) => saveDate(value)}
  onCancel={() => setSelectedDate(null)}
/>

// With min/max range and custom labels
<DatePicker
  title="Birthday"
  placeholder="Choose your birthday"
  min={new Date(1950, 0, 1)}
  max={new Date(2025, 11, 31)}
  onValueChange={setBirthday}
/>
// Disabled
<DatePicker disabled placeholder="Unavailable" />

// Value as a Date object
<DatePicker
  value={new Date(2026, 8, 23)}
  onValueChange={setSelectedDate}
/>
```

---

## MoneyInput

Numeric amount input. Wraps `Input` and adds Intl-based formatting: the value is a `number | null` (not a string), formatted with `Intl.NumberFormat` on blur and shown raw while focused. Supports an optional currency prefix and suffix.

### DOM structure

```html
<div class="balik-input ...">            <!-- Input wrapper -->
  <span class="...affix...">¥</span>      <!-- currency prefix (optional) -->
  <input type="text" inputmode="decimal" value="1,234.56" />
  <span class="...affix...">/月</span>    <!-- suffix (optional) -->
</div>
```

### Anatomy mapping

| balik | base | Slot |
|---|---|---|
| `<MoneyInput>` | `<Input>` | `currency` → affix prefix, `suffix` → affix suffix |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'solid'` \| `'outline'` \| `'singleline'` | `'outline'` | Passed to `Input` |
| `size` | `'xs'` \| `'sm'` \| `'md'` \| `'lg'` \| `'xl'` | `'md'` | Passed to `Input` |
| `value` | `number` \| `null` | — | Numeric value (controlled) |
| `onValueChange` | `(value: number \| null) => void` | — | Fires on blur with parsed number, or `null` when empty |
| `currency` | `string` | — | Prefix text (e.g. `'¥'`) |
| `suffix` | `string` | — | Suffix text (e.g. `'/月'`) |
| `precision` | `number` | `2` | Decimal places for formatting |
| `min` | `number` | `0` | Values below min parse to `null` |
| `max` | `number` | — | Values above max parse to `null` |
| `locale` | `string` | `navigator.language` | Locale for `Intl.NumberFormat` |
| `disabled` | `boolean` | `false` | Disable input |
| `placeholder` | `string` | computed (`"0.00"`) | Derived from `precision` unless provided |

All remaining props pass through to the underlying `<input>` (`onFocus`, `onBlur`, `onKeyDown`, `class`, `inputClassName`, …).

### Behavior

- While focused, the raw number is shown; on blur the value is parsed and formatted with `Intl.NumberFormat`.
- Enter blurs the input (committing the value).
- `inputmode="decimal"` shows the numeric keypad on mobile.

### Usage

```jsx
import { MoneyInput } from '@balikjs/mobile'

<MoneyInput value={1234.56} onValueChange={(v) => console.log(v)} />
<MoneyInput currency="¥" precision={2} />
<MoneyInput currency="$" suffix="/mo" value={99.9} />
<MoneyInput disabled placeholder="Unavailable" />
```

---

## PhoneInput

Phone-number input with a fixed country-code prefix and a preset digit mask. Wraps `Input` (`type="tel"`, `inputmode="numeric"`). The value contract is the **raw digits** (no separators); the field renders them grouped per the country preset. Unknown country codes fall back to the `+63` preset. Ported from the tsumiki preset table.

### DOM structure

```html
<div class="balik-phone-input balik-input ..."> <!-- Input wrapper -->
  <span class="...affix...">+63</span>          <!-- country-code prefix (optional) -->
  <input type="tel" inputmode="numeric" maxlength="12" value="091-712-3456" />
</div>
```

### Anatomy mapping

| balik | base | Slot |
|---|---|---|
| `<PhoneInput>` | `<Input type="tel">` | `countryCode` → affix prefix |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'solid'` \| `'outline'` \| `'singleline'` | `'outline'` | Passed to `Input` |
| `size` | `'xs'` \| `'sm'` \| `'md'` \| `'lg'` \| `'xl'` | `'md'` | Passed to `Input` |
| `value` | `string` \| `null` | — | Raw digits (controlled; displayed formatted) |
| `onValueChange` | `(value: string) => void` | — | Fires on input with raw digits, capped at the preset length |
| `countryCode` | `string` | `'+63'` | Prefix text; selects the digit mask preset |
| `placeholder` | `string` | preset placeholder | Defaults to the preset's placeholder (`9XX-XXX-XXXX` …) unless provided |
| `disabled` | `boolean` | `false` | Disable input |
| `class` / `inputClassName` | `string` | — | Outer / inner class |

All remaining props pass through to the underlying `<input>` (`onFocus`, `onBlur`, `id`, `name`, …).

### Presets

| `countryCode` | Digits | Format | Placeholder |
|---|---|---|---|
| `'+63'` | 10 | `###-###-####` | `9XX-XXX-XXXX` |
| `'+86'` | 11 | `###-####-####` | `1XX-XXXX-XXXX` |

### Behavior

- The `value` / `onValueChange` contract is raw digits only; the field display is always grouped per the active preset.
- Input is capped at the preset's digit count and a `maxlength` on the formatted string.
- A code not in the preset table keeps its prefix but formats as `+63`.

### Usage

```jsx
import { PhoneInput } from '@balikjs/mobile'

const [mobile, setMobile] = createSignal('')

<PhoneInput countryCode="+86" value={mobile()} onValueChange={setMobile} />
```

---

## SearchInput

Search field. Wraps `Input` with a search icon prefix and a clear (×) button suffix that appears while there is text. Emits the keyword with a debounce.

### DOM structure

```html
<div class="balik-input ...">            <!-- Input wrapper -->
  <span class="...affix...">
    <svg>search icon</svg>
  </span>
  <input type="search" autocomplete="off" value="solid" />
  <span class="...affix...">
    <button type="button" aria-label="Clear search"><svg>×</svg></button>
  </span>
</div>
```

### Anatomy mapping

| balik | base | Slot |
|---|---|---|
| `<SearchInput>` | `<Input type="search">` | prefix → search icon, suffix → clear button (when keyword non-empty) |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'solid'` \| `'outline'` \| `'singleline'` | `'outline'` | Passed to `Input` |
| `size` | `'xs'` \| `'sm'` \| `'md'` \| `'lg'` \| `'xl'` | `'md'` | Passed to `Input` |
| `debounce` | `number` | `300` | Delay (ms) before `onKeywordChange` fires |
| `onKeywordChange` | `(keyword: string) => void` | — | Debounced keyword callback |
| `onInput` | `(e: Event) => void` | — | Raw input event (fires immediately) |
| `disabled` | `boolean` | `false` | Hides clear button + disables input |
| `placeholder` | `string` | — | Passed to `Input` |
| `class` / `inputClassName` | `string` | — | Outer / inner class |

### Behavior

The clear button is rendered only while `keyword` is non-empty and the input is not disabled. Clicking it clears the keyword, resets the input value, and refocuses.

### Usage

```jsx
import { SearchInput } from '@balikjs/mobile'

const [results, setResults] = createSignal([])

<SearchInput placeholder="Search…" onKeywordChange={(kw) => search(kw)} />
<SearchInput debounce={500} size="sm" onKeywordChange={(kw) => console.log(kw)} />
```

---

## Skeleton

Loading placeholder blocks. No Ark UI dependency. Renders `count` shimmering line blocks with `role="presentation"` and `aria-hidden`.

### DOM structure

```html
<div data-part="root">                    <!-- wrapper, only when count > 1 -->
  <span role="presentation" aria-hidden="true" data-part="item"
        style="width: 200px; height: 16px" />
  <span role="presentation" aria-hidden="true" data-part="item" />
</div>
```

### Anatomy mapping

| balik | Element | Slot |
|---|---|---|
| `<Skeleton>` | `<div>` | `{count}` × `<span data-part="item">` |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `width` | `string` | — | Inline width per item (e.g. `'200px'`) |
| `height` | `string` | — | Inline height per item |
| `circle` | `boolean` | `false` | Circular block (e.g. avatar placeholder) |
| `count` | `number` | `1` | Number of blocks; > 1 wraps them in a parent `<div>` |
| `class` | `string` | — | Applied to each item |

### Usage

```jsx
import { Skeleton } from '@balikjs/mobile'

<Skeleton />
<Skeleton count={3} />
<Skeleton circle width="48px" height="48px" />
<Skeleton width="60%" height="16px" />
```

---

## Spinner

Loading spinner. No Ark UI dependency. Renders a `lucide-solid` `Loader2` icon with `role="status"`.

### DOM structure

```html
<svg role="status" aria-label="Loading" data-part="root" class="balik-spinner ...">
  <!-- Loader2 path -->
</svg>
```

### Anatomy mapping

| balik | Element | Slot |
|---|---|---|
| `<Spinner>` | `<svg role="status">` | — |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `'xs'` \| `'sm'` \| `'md'` \| `'lg'` \| `'xl'` | `'md'` | Icon size |
| `label` | `string` | `'Loading'` | `aria-label` text |
| `class` | `string` | — | Additional CSS class |

### Usage

```jsx
import { Spinner } from '@balikjs/mobile'

<Spinner />
<Spinner size="lg" />
<Spinner size="xl" label="Fetching…" />
```

---

## Divider

Horizontal or vertical separator line. No Ark UI dependency. Renders a native `<hr>`.

### DOM structure

```html
<hr data-part="root" class="balik-divider balik-divider--horizontal ..." />
```

### Anatomy mapping

| balik | Element | Slot |
|---|---|---|
| `<Divider>` | `<hr>` | — |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `orientation` | `'horizontal'` \| `'vertical'` | `'horizontal'` | Line direction |
| `class` | `string` | — | Additional CSS class |

All remaining `<hr>` HTML attributes pass through.

### Usage

```jsx
import { Divider } from '@balikjs/mobile'

<Divider />
<Divider orientation="vertical" />
<Divider class="my-divider" />
```

---

## Badge

Small status label. No Ark UI dependency. Renders a `<span>` with optional leading dot.

### DOM structure

```html
<span data-part="root" class="balik-badge balik-badge--subtle balik-badge--neutral balik-badge--md ...">
  <span data-part="dot" aria-hidden="true" />   <!-- when dot -->
  New
</span>
```

### Anatomy mapping

| balik | Element | Slot |
|---|---|---|
| `<Badge>` | `<span>` | `dot` → `<span data-part="dot">`, children → text |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'solid'` \| `'surface'` \| `'subtle'` \| `'outline'` | `'subtle'` | Fill style (4-variant matrix) |
| `intent` | `'neutral'` \| `'accent'` \| `'danger'` \| `'success'` \| `'warning'` \| `'default'` \| `'info'` \| `'intent'` | `'default'` | Color intent. `default` maps to `neutral`; `info`/`intent` map to `accent` (legacy names still resolve). |
| `size` | `'xs'` \| `'sm'` \| `'md'` \| `'lg'` \| `'xl'` \| `'2xl'` | `'md'` | Size variant |
| `dot` | `boolean` | `false` | Show leading status dot |
| `class` | `string` | — | Additional CSS class |
| `children` | `JSX.Element` | — | Badge text/content |

### Usage

```jsx
import { Badge } from '@balikjs/mobile'

<Badge>New</Badge>
<Badge intent="danger" dot>Failed</Badge>
<Badge intent="success" variant="outline">Verified</Badge>
<Badge intent="accent" variant="surface" dot>Online</Badge>
<Badge size="sm">Beta</Badge>
```

---

## Avatar

User avatar. No Ark UI dependency. Shows an image when `src` is provided, otherwise renders initials derived from `name`. Renders a `<span role="img">`.

### DOM structure

```html
<span role="img" aria-label="Ada Lovelace" data-part="root" class="balik-avatar ...">
  <!-- when src: -->
  <img class="...image..." src="..." alt="Ada Lovelace" data-part="image" />
  <!-- otherwise: -->
  <span class="...fallback..." aria-hidden="true" data-part="fallback">AL</span>
</span>
```

### Anatomy mapping

| balik | Element | Slot |
|---|---|---|
| `<Avatar>` | `<span role="img">` | `src` → `<img data-part="image">`, else `<span data-part="fallback">` |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `src` | `string` | — | Image URL; when provided, renders `<img>` |
| `alt` | `string` | — | `aria-label` (falls back to `name`) |
| `name` | `string` | — | Used to derive initials fallback |
| `size` | `'xs'` \| `'sm'` \| `'md'` \| `'lg'` \| `'xl'` \| `'2xl'` | `'md'` | Size variant |
| `gender` | `'male'` \| `'female'` | `'male'` | Styling tint for the fallback |
| `class` | `string` | — | Additional CSS class |

### Behavior

Initials are the first letters of the first two words in `name` (e.g. `"Ada Lovelace"` → `AL`). Falls back to `?` when `name` is empty.

### Usage

```jsx
import { Avatar } from '@balikjs/mobile'

<Avatar src="https://example.com/a.png" alt="Profile" />
<Avatar name="Ada Lovelace" />
<Avatar name="Grace Hopper" size="2xl" gender="female" />
```

---

## CloseButton

Icon-only × button. No Ark UI dependency. Renders a native `<button type="button">` with `aria-label="Close"` and a `lucide-solid` `X` icon.

### DOM structure

```html
<button type="button" aria-label="Close" data-part="root" class="balik-close-button balik-close-button--plain balik-close-button--neutral balik-close-button--md ...">
  <svg aria-hidden="true">×</svg>
</button>
```

### Anatomy mapping

| balik | Element | Slot |
|---|---|---|
| `<CloseButton>` | `<button type="button">` | — |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'plain'` \| `'solid'` \| `'surface'` \| `'subtle'` \| `'outline'` | `'plain'` | Visual weight (same matrix as Button) |
| `intent` | `'default'` \| `'neutral'` \| `'danger'` | `'neutral'` | Semantic color. `neutral` keeps the quiet gray close affordance. |
| `size` | `'xs'` \| `'sm'` \| `'md'` \| `'lg'` \| `'xl'` \| `'2xl'` | `'md'` | Button size |
| `rounded` | `boolean` | `false` | Circular shape |
| `class` | `string` | — | Additional CSS class |

All remaining `<button>` HTML attributes (`onClick`, `disabled`, …) pass through.

### Usage

```jsx
import { CloseButton } from '@balikjs/mobile'

<CloseButton onClick={() => close()} />
<CloseButton size="sm" rounded />
<CloseButton variant="solid" intent="danger" />
<CloseButton variant="outline" intent="default" />
```

---

## Tag

Small label chip. No Ark UI dependency. Renders a `<span>` with optional trailing close button (built on `CloseButton`).

### DOM structure

```html
<span data-part="root" class="balik-tag balik-tag--subtle balik-tag--neutral balik-tag--sm ...">
  React
  <button type="button" data-part="close" class="...close ..." aria-label="Close">×</button>
</span>
```

### Anatomy mapping

| balik | Element | Slot |
|---|---|---|
| `<Tag>` | `<span>` | children → text, `closable` → `<CloseButton data-part="close">` |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'solid'` \| `'surface'` \| `'subtle'` \| `'outline'` | `'subtle'` | Fill style (4-variant matrix) |
| `intent` | `'neutral'` \| `'accent'` \| `'danger'` \| `'success'` \| `'warning'` \| `'default'` \| `'info'` | `'default'` | Color intent. `default` maps to `neutral`; `info` maps to `accent` (legacy names still resolve). |
| `size` | `'xs'` \| `'sm'` \| `'md'` \| `'lg'` \| `'xl'` \| `'2xl'` | `'sm'` | Size variant |
| `closable` | `boolean` | `false` | Show trailing × close button |
| `onClose` | `() => void` | — | Called when the close button is clicked (click is `stopPropagation`-ed) |
| `class` | `string` | — | Additional CSS class |
| `children` | `JSX.Element` | — | Tag text/content |

### Usage

```jsx
import { Tag } from '@balikjs/mobile'

const [tags, setTags] = createSignal(['React', 'Solid'])

<For each={tags()}>
  {(t) => (
    <Tag closable onClose={() => setTags(tags().filter((x) => x !== t))}>
      {t}
    </Tag>
  )}
</For>

<Tag intent="success">Done</Tag>
<Tag intent="danger" variant="outline">Expired</Tag>
<Tag intent="accent" variant="surface">New</Tag>
```

---

## Clipboard

Copy-to-clipboard button. No Ark UI dependency. Writes `value` to the clipboard via `navigator.clipboard` (with a hidden-textarea fallback), toggling between Copy / Check icons for `copiedDuration` ms.

### DOM structure

```html
<button type="button" data-part="root" class="balik-clipboard ...">
  <svg aria-hidden="true" data-part="icon">copy / check icon</svg>
  children
</button>
```

### Anatomy mapping

| balik | Element | Slot |
|---|---|---|
| `<Clipboard>` | `<button type="button">` | icon → Copy/Check SVG, children → label text |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | required | Text to copy |
| `size` | `'xs'` \| `'sm'` \| `'md'` \| `'lg'` \| `'xl'` | `'md'` | Button size |
| `copiedDuration` | `number` | `2000` | ms to show the Check icon |
| `toastOnCopy` | `boolean` | `false` | Reserved for toast feedback |
| `class` | `string` | — | Additional CSS class |
| `children` | `JSX.Element` | — | Label text |

### Usage

```jsx
import { Clipboard } from '@balikjs/mobile'

<Clipboard value="copied text" />
<Clipboard value={code} size="sm">Copy code</Clipboard>
```

---

## Tooltip

Text tooltip. Wraps Ark UI `Tooltip`. The trigger is a `<div>` wrapping `{children}`; the content renders in a Portal with an arrow.

### DOM structure

```html
<div data-scope="tooltip">                              <!-- Tooltip.Root -->
  <div class="...trigger...">                            <!-- Tooltip.Trigger (as div) -->
    {children}
  </div>
  <!-- Portal → -->
  <div class="...positioner...">                        <!-- Tooltip.Positioner -->
    <div class="...content...">                          <!-- Tooltip.Content -->
      <div class="...arrow...">                          <!-- Tooltip.Arrow -->
        <div class="...arrowTip..."></div>
      </div>
      tooltip text
    </div>
  </div>
</div>
```

### Anatomy mapping

| balik | Ark UI part | Slot |
|---|---|---|
| `<Tooltip>` | `Tooltip.Root` | `content` → `Tooltip.Content`, children → trigger |
| trigger | `Tooltip.Trigger` | `{children}` content |

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `content` | `string` | required | Tooltip text |
| `openDelay` | `number` | `300` | ms before opening on hover/focus |
| `closeDelay` | `number` | `100` | ms before closing |
| `defaultOpen` | `boolean` | — | Initial open state (uncontrolled) |
| `class` | `string` | — | Additional CSS class |
| (all Ark TooltipRootProps) | — | — | `positioning`, etc. pass through |

### Escape hatch

**`Tooltip.Original`** — the full Ark UI `Tooltip` namespace.

### Usage

```jsx
import { Tooltip } from '@balikjs/mobile'

<Tooltip content="Save changes">
  <Button>Save</Button>
</Tooltip>

<Tooltip content="Delete" openDelay={100} positioning={{ placement: 'top' }}>
  <CloseButton />
</Tooltip>
```

---

## Popover

Floating popover. Compound component wrapping Ark UI `Popover`. The content renders in a Portal with an arrow. The root forces `lazyMount` + `unmountOnExit`.

### DOM structure

```html
<div data-scope="popover">                               <!-- Popover.Root -->
  <div class="balik-popover__trigger">                   <!-- Popover.Trigger (as div) -->
    {children}
  </div>
  <!-- Portal → -->
  <div class="...positioner...">                        <!-- Popover.Positioner -->
    <div class="balik-popover__content ...">            <!-- Popover.Content -->
      <div class="...arrow..."><div class="...arrowTip..."></div></div>
      <div class="...title...">Title</div>               <!-- Popover.Title (optional) -->
      <div class="...description...">Description</div>   <!-- Popover.Description (optional) -->
      <button class="...closeTrigger...">×</button>      <!-- Popover.CloseTrigger -->
      {children}
    </div>
  </div>
</div>
```

### Anatomy mapping

| balik | Ark UI part | Slot |
|---|---|---|
| `<Popover>` | `Popover.Root` | children → content |
| `<PopoverTrigger>` | `Popover.Trigger` | `{children}` |
| `<PopoverContent>` | `Popover.Positioner` + `Popover.Content` | `{children}` |
| `<PopoverTitle>` | `Popover.Title` | heading text |
| `<PopoverDescription>` | `Popover.Description` | descriptive text |
| `<PopoverCloseTrigger>` | `Popover.CloseTrigger` | close button |

### Props

All sub-components accept the matching Ark UI props (e.g. `<Popover>` takes `PopoverRootProps`, `<PopoverContent>` takes `PopoverContentProps`) plus `class`. `<Popover>` always applies `lazyMount` and `unmountOnExit`.

### Escape hatch

**`Popover.Original`** — the full Ark UI `Popover` namespace.

### Usage

```jsx
import { Popover, PopoverTrigger, PopoverContent, PopoverTitle, PopoverDescription } from '@balikjs/mobile'

<Popover>
  <PopoverTrigger><Button>Open</Button></PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>Details</PopoverTitle>
    <PopoverDescription>More information here.</PopoverDescription>
  </PopoverContent>
</Popover>
```

---

## BottomNavigation

Bottom tab bar. No Ark UI dependency. `BottomNavigation` renders a `<nav>`; each `BottomNavigationItem` renders an `<a>` when `href` is given, otherwise a `<button type="button">`.

### DOM structure

```html
<nav data-part="root" class="balik-bottom-navigation ...">
  <a data-part="item" data-active class="...item...">     <!-- or <button> -->
    <span class="...icon...">home icon</span>
    <span class="...label...">Home</span>
  </a>
  <button data-part="item" type="button" class="...item...">
    <span class="...icon...">settings icon</span>
    <span class="...label...">Settings</span>
  </button>
</nav>
```

### Anatomy mapping

| balik | Element | Slot |
|---|---|---|
| `<BottomNavigation>` | `<nav>` | `{children}` → items |
| `<BottomNavigationItem>` | `<a>` \| `<button>` | `icon` → `<span class="...icon...">`, `label` → `<span class="...label...">` |

### Props

`<BottomNavigation>` takes `class` + native `<nav>` HTML attributes.

`<BottomNavigationItem>`:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `icon` | `JSX.Element` | required | Icon element |
| `label` | `string` | required | Item label text |
| `active` | `boolean` | `false` | Sets `data-active` for the active style |
| `href` | `string` | — | When provided renders an `<a>`, otherwise `<button>` |
| `onClick` | `(e: MouseEvent) => void` | — | Click handler |

### Usage

```jsx
import { BottomNavigation, BottomNavigationItem } from '@balikjs/mobile'
import { Home, Settings, User } from 'lucide-solid'

const [tab, setTab] = createSignal('home')

<BottomNavigation>
  <BottomNavigationItem
    icon={<Home />} label="Home"
    active={tab() === 'home'} onClick={() => setTab('home')}
  />
  <BottomNavigationItem icon={<Settings />} label="Settings" href="/settings" />
  <BottomNavigationItem icon={<User />} label="Profile" />
</BottomNavigation>
```

---

## Link

Styled anchor. No Ark UI dependency. A thin styled wrapper over the native `<a>`.

### DOM structure

```html
<a data-part="root" class="balik-link ...">children</a>
```

### Anatomy mapping

| balik | Element | Slot |
|---|---|---|
| `<Link>` | `<a>` | `{children}` → link text |

### Props

All native `<a>` HTML attributes (`href`, `target`, `rel`, `download`, …) pass through. No custom props.

### Usage

```jsx
import { Link } from '@balikjs/mobile'

<Link href="https://example.com">Visit site</Link>
<Link href="/docs" target="_blank" rel="noopener noreferrer">Docs</Link>
```

---

## Fab

Floating action button. No Ark UI dependency for `Fab` itself; `FabGroup` builds on `Popover`. `Fab` renders a round `<button type="button">` with an icon.

### DOM structure

```html
<button type="button" data-part="root" class="balik-fab ...">
  <span class="...icon..." data-part="icon">+</span>
</button>
```

### Anatomy mapping

| balik | Element | Slot |
|---|---|---|
| `<Fab>` | `<button type="button">` | `icon` → `<span data-part="icon">` |

### Props

`<Fab>`:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `icon` | `JSX.Element` | required | Icon element |
| `class` | `string` | — | Additional CSS class |
| (all button HTML attributes) | — | — | `onClick`, `aria-label`, etc. |

### FabGroup

A group FAB that expands into a `Popover` positioned `top-end` with `gutter: 16`. The trigger is a `Fab`; children are `FabItem` buttons.

```jsx
import { Fab, FabGroup, FabItem } from '@balikjs/mobile'
import { Plus, Share, Edit } from 'lucide-solid'

<FabGroup icon={<Plus />} aria-label="Actions">
  <FabItem icon={<Share />} label="Share" onClick={() => {}} />
  <FabItem icon={<Edit />} label="Edit" onClick={() => {}} />
</FabGroup>
```

`<FabGroup>` props: `icon` (required), `'aria-label'`, `class`, `style`, `children`.

### FabItem

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `icon` | `JSX.Element` | required | Icon element |
| `label` | `string` | — | Optional label text |
| `class` | `string` | — | Additional CSS class |
| (all button HTML attributes) | — | — | `onClick`, etc. |

### DOM structure (FabItem)

```html
<button type="button" data-part="item" class="...item...">
  <span class="...itemIcon..." data-part="icon">icon</span>
  <span class="...itemLabel..." data-part="label">label</span>
</button>
```
