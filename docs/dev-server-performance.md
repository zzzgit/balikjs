# Known Issue: Slow Dev Server Startup

## Symptom

When running `npm run dev`, the browser makes ~2200 HTTP requests (~19 MB) on page load. The page takes 8–10 seconds to load initially. Subsequent HMR updates are instant.

## Root Cause

This is an **infrastructure-level limitation** of the `solid-js` + `vite-plugin-solid` + `@ark-ui/solid` combination:

1. **`@ark-ui/solid`** ships as hundreds of fine-grained ESM modules (one per headless UI component + its internal dependencies from `@zag-js` and `@floating-ui`).

2. **`lucide-solid`** similarly ships each icon as a separate module.

3. In Vite dev mode, each module is served as an individual HTTP request. With ~30 showcase pages and all their component + icon imports, this results in ~2200 requests.

4. **`optimizeDeps.include` does not work** for `@ark-ui/solid` because `vite-plugin-solid` intercepts the module transformation pipeline. Any attempt to include Solid-compatible libraries in `optimizeDeps` triggers a **504 (Outdated Optimize Dep)** error — the pre-bundled cache conflicts with the plugin's HMR module graph. This is a [known conflict](https://vite.dev/guide/dep-pre-bundling.html) between Vite's dependency optimization and framework-specific Vite plugins.

5. **`<script type="importmap">`** to pre-built vendor bundles was also tested. While the bundles compiled correctly (651 KB for ark-ui, 876 KB for lucide), the import map alone cannot intercept internal subpath imports made by `vite-plugin-solid`'s transform pipeline. The requests still flow through Vite's dev server.

## Attempted Fixes (All Failed)

| Approach | Result |
|---|---|
| `optimizeDeps.include: ['@ark-ui/solid']` | 504 Outdated Optimize Dep (`solid-js/web.js` conflicts with `vite-plugin-solid`) |
| `optimizeDeps.include` + exclude `solid-js` | esbuild error: cannot mark entry point as external |
| `optimizeDeps.disabled: 'dev'` | 500 Internal Server Error on component files |
| `resolve.alias` to esbuild-bundled single file | `vite-plugin-solid` processes the bundle, causing 500 errors |
| `<script type="importmap">` to pre-built vendor bundles | No effect — internal subpath imports bypass the import map |
| Route-level `lazy()` code splitting | Reduced first-load JS by ~30%, but all remaining imports still generate 2200+ requests |

## Workarounds

None that preserve both HMR and instant page refresh. The trade-offs are:

1. **Accept the slow initial load.** First page load is ~8 seconds. HMR for code changes is ~50 ms. For component library development, this is acceptable because you typically stay on one page at a time.

2. **Switch build tool.** [Rspack](https://rspack.dev) or [Farm](https://farm-fe.github.io) both support Solid.js and use Rust-based bundling that handles large dependency graphs differently. These were not tested.

3. **Use `vite build --watch` for development.** Production builds bundle everything into a few files, eliminating the request cascade. However, HMR is lost.

## Why React Doesn't Have This Problem

React's ecosystem (Next.js, CRA, Vite + React) uses `@vitejs/plugin-react` which applies Babel transforms without interfering with `optimizeDeps`. The equivalent Ark UI library for React (`@ark-ui/react`) also uses Vite, but the React plugin has a different module handling strategy that is compatible with dependency pre-bundling.

## Long-term Fix

The issue should be addressed at the `vite-plugin-solid` level — either by making the plugin compatible with `optimizeDeps`, or by providing a `noExternal` option similar to Rollup's. Alternatively, `@ark-ui/solid` could ship a bundled ESM build alongside the tree-shakable build for dev-mode usage.
