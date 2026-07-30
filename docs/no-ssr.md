# No SSR Support

**`@balikjs/mobile` is a client-only library. Server-side rendering (SSR) is not supported and there are no plans to support it.**

## Why

The library assumes a browser environment (`document` / `window`) at multiple levels, by design:

1. **Module-level DOM access.** `Confirm` creates and mounts its imperative-API container at module scope:

   ```js
   // src/Confirm/Confirm.jsx (module top level)
   const container = document.createElement('div')
   document.body.appendChild(container)
   ```

   Merely *importing* the library in a Node.js context (SolidStart SSR, vite-plugin-ssr, etc.) will throw.

2. **Browser-only APIs throughout.** `useScrollLock`, `BackToTop` (`window.scrollY`, scroll listeners), `Clipboard` (`navigator.clipboard`, `document.execCommand`), `DatePicker` (document-level key listeners), and the `Toast`/`confirm()` imperative APIs all rely on the DOM without server guards.

3. **Mobile-first scope.** The library targets mobile web apps / hybrid shells (WebView) where client-side rendering is the norm. Adding `isServer` guards and hydration-safe mounting everywhere is complexity we deliberately do not carry.

## What this means for you

- Use the library in **CSR-only** apps (plain Vite + Solid.js is the intended setup).
- Do **not** import `@balikjs/mobile` from code that executes on the server.
- If your framework does SSR (e.g. SolidStart), you must ensure every import of this library is client-only — for example, behind `clientOnly()`:

  ```jsx
  import { clientOnly } from '@solidjs/start'
  const Page = clientOnly(() => import('./page-using-balik.jsx'))
  ```

  Note this is a workaround, not a supported configuration. SSR-related issues will be closed as out of scope.
