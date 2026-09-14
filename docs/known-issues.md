# Known Issues

Confirmed defects that are documented but not yet fixed. Each entry lists the affected code, the failure mode, and the intended fix.

---

## 1. Button: keyboard activation leaks through `loading` state

**Affected:** `src/Button/Button.jsx`

### Symptom

While `loading` is `true`, the button is only *visually and semantically* disabled:

- `aria-disabled={true}` is set, and `pointer-events: none` blocks mouse/touch input.
- But the button is **not** actually `disabled`. It remains focusable, and keyboard activation (Tab to focus, then Enter or Space) still fires `onClick`.

A user can therefore double-submit a form by pressing Enter twice — exactly the scenario the loading state exists to prevent. Programmatic `.click()` also goes through.

### Why it is built this way

Using the real `disabled` attribute during loading would drop keyboard focus (the focused element becomes undiscoverable to screen readers, and focus jumps to `<body>`), which is its own accessibility problem. The current implementation chose focus retention over input blocking and documented the trade-off inline (see the `KNOWN ISSUE` comment in the source).

### Intended fix

Keep `aria-disabled` for focus retention, but actually block activation:

```jsx
onClick={(e) => {
  if (local.loading) {
    e.preventDefault()
    e.stopImmediatePropagation()
    return
  }
  // delegate to user handler via rest props
}}
```

Intercept the click in the capture phase (or wrap the user's `onClick`) so that *no* activation path — mouse, keyboard, or programmatic — reaches the handler while `loading` is true. Alternatively the [`inert`](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inert) attribute blocks all interaction while keeping the element in the DOM, at the cost of also removing it from the focus order.

**Until fixed:** do not rely on `loading` to guarantee single submission. Guard the handler itself (e.g. an `isSubmitting` check) for any destructive or non-idempotent action.

---

## 2. `useScrollLock`: unreliable on iOS Safari

**Affected:** `src/utils/useScrollLock.js` — and therefore every overlay that uses it: `BottomSheet`, `Dialog`, `Drawer`, `Select`, `Picker`, `DatePicker`.

### Symptom

The current implementation is:

```js
document.body.style.overflow = 'hidden'
```

This works on desktop browsers and Android Chrome, but **iOS Safari ignores `overflow: hidden` on `<body>`** for touch-driven scrolling. With an overlay open on iOS:

- Dragging on the backdrop (or any non-scrollable part of the sheet) rubber-band-scrolls the **page underneath**.
- If the page behind is long, the user can scroll it while the sheet stays fixed — visually broken and disorienting.
- Focus + software keyboard can additionally shift the visual viewport, compounding the offset.

Since iOS is the primary target platform of a mobile-first library, this is the highest-impact open defect.

### Intended fix

The standard technique (used by Vant, Ant Design Mobile, `body-scroll-lock`):

1. On lock:
   ```js
   const scrollY = window.scrollY
   document.body.style.position = 'fixed'
   document.body.style.top = `-${scrollY}px`
   document.body.style.left = '0'
   document.body.style.right = '0'
   ```
2. On unlock: remove the styles and restore with `window.scrollTo(0, scrollY)`.

Notes for the implementation:

- Keep the existing **lock counter** (nested overlays — e.g. a Select inside a Dialog — must not unlock early).
- Restore scroll position **synchronously** on unlock to avoid a visible jump.
- Optionally compensate scrollbar width on desktop (`padding-right`) to prevent layout shift — low priority for a mobile-first library.
- **iOS standalone-PWA caveat — do NOT apply `position: fixed` to bottom-anchored overlays.** This exact technique (used internally by `@zag-js/remove-scroll`) pins the document on iOS, which makes WebKit stop extending the layout viewport under a `viewport-fit=cover` status bar, shrinking it by ~47px. Every `position: fixed` / `100dvh` surface then bottoms out above the real screen bottom, leaving a dark gap under a bottom-anchored sheet. This is why `Dialog`'s `mode="sheet"` was moved off the ark modal onto the non-pinning `DialogSheet` (see `src/Dialog/DialogSheet.jsx`). `BottomSheet`, `Dialog` (sheet), `Select`, `Picker`, and `DatePicker` are all bottom-anchored — if you lock their background this way you recreate the defect. Prefer the non-pinning `overflow: hidden` lock (the current `useScrollLock`) or an `inert` background for those; reserve `position: fixed` locking for centered (`mode="modal"`) surfaces only.

**Until fixed:** overlays behave correctly on desktop and Android; on iOS Safari, background scroll-through can occur while an overlay is open.
