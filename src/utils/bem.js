/**
 * BEM class name helper.
 *
 * Controlled by the `__BALIK_BEM_ENABLED__` compile-time flag
 * (set via `BALIK_BEM=false npm run build`). When disabled the
 * function returns an empty string and all call-sites are
 * tree-shaken away in production.
 *
 * Code inside `if (__BALIK_BEM_ENABLED__)` blocks is dead-code
 * eliminated by esbuild when the flag is `false`.
 *
 * @param {string} base  — block name (e.g. `'balik-button'`)
 * @param {string[]} modifiers — variant modifiers (e.g. `['solid', 'lg']`)
 * @returns {string} global BEM class name or empty string
 */
export function bem(base, ...modifiers) {
  if (!__BALIK_BEM_ENABLED__) return ''
  return [base, ...modifiers.filter(Boolean).map((m) => `${base}--${m}`)].join(' ')
}
