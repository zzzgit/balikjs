export const ITEM_HEIGHT = 40
export const VISIBLE_ITEMS = 5
export const CONTAINER_HEIGHT = ITEM_HEIGHT * VISIBLE_ITEMS
export const CENTER_OFFSET = (CONTAINER_HEIGHT - ITEM_HEIGHT) / 2

// Physics tuning (Vant-style).
const SWIPE_TIME = 300 // ms — velocity sample window / flick time limit
const SWIPE_DISTANCE = 15 // px — minimum travel within the window to count as a flick
const MOMENTUM_FACTOR = 0.003 // extra distance = speed / factor (Vant's constant)
const MOMENTUM_DURATION = 1000 // ms — long ease-out glide after a flick
const SNAP_DURATION = 200 // ms — short settle when released without a flick
const TAP_DISTANCE = 8 // px — max travel for a gesture to count as a tap
const EASE = 'cubic-bezier(0.23, 1, 0.68, 1)' // easeOutQuint-like, matches Vant

/**
 * Wheel column controller.
 *
 * Animation model: instead of a rAF physics loop, the final resting
 * position (including momentum) is computed up-front and animated with a
 * single GPU-composited CSS transition — the approach used by Vant and
 * Antd Mobile. Interrupting a glide freezes the wheel at its live
 * computed position.
 *
 * Circular columns are rendered as three copies of the item list; the
 * offset is silently re-normalized to the middle copy at gesture
 * boundaries and after each settle.
 *
 * @param {{ onSettle?: (index: number) => void }} options
 */
export function createWheel({ onSettle } = {}) {
  let el = null
  let count = 0
  let circular = false
  let isDisabled = () => false

  let offset = CENTER_OFFSET
  let animating = false
  let settleTimer = null
  let endListener = null
  let drag = null

  const period = () => count * ITEM_HEIGHT
  const maxOffset = () => CENTER_OFFSET
  const minOffset = () => CENTER_OFFSET - Math.max(0, count - 1) * ITEM_HEIGHT

  function offsetForIndex(i) {
    // Circular lists render 3 copies; the middle copy holds index count + i.
    return circular
      ? CENTER_OFFSET - (count + i) * ITEM_HEIGHT
      : CENTER_OFFSET - i * ITEM_HEIGHT
  }

  function indexForOffset(y) {
    if (count === 0) return 0
    const raw = Math.round((CENTER_OFFSET - y) / ITEM_HEIGHT)
    if (circular) return ((raw % count) + count) % count
    return Math.max(0, Math.min(count - 1, raw))
  }

  /** Shift a circular offset into the middle copy's range (visually identical). */
  function normalize(y) {
    if (!circular || count === 0) return y
    const base = CENTER_OFFSET - count * ITEM_HEIGHT // middle copy, index 0
    const p = period()
    return base - ((((base - y) % p) + p) % p)
  }

  function apply(y, durationMs) {
    offset = y
    if (!el) return
    el.style.transition = durationMs > 0 ? `transform ${durationMs}ms ${EASE}` : 'none'
    el.style.transform = `translate3d(0, ${y}px, 0)`
  }

  /** Read the in-flight position of an interrupted CSS transition. */
  function liveOffset() {
    if (!el) return offset
    const t = getComputedStyle(el).transform
    if (!t || t === 'none') return offset
    const m = t.match(/matrix.*\((.+)\)/)
    if (!m) return offset
    const parts = m[1].split(',')
    const y = parts.length === 16 ? parseFloat(parts[13]) : parseFloat(parts[5])
    return Number.isFinite(y) ? y : offset
  }

  function clearAnim() {
    if (settleTimer) {
      clearTimeout(settleTimer)
      settleTimer = null
    }
    if (endListener && el) {
      el.removeEventListener('transitionend', endListener)
      endListener = null
    }
  }

  /** Interrupt any running glide, freezing the wheel where it currently is. */
  function stop() {
    clearAnim()
    if (!animating) return
    animating = false
    apply(liveOffset(), 0)
  }

  function finish() {
    const idx = indexForOffset(offset)
    if (circular) apply(normalize(offset), 0)
    onSettle?.(idx)
  }

  function animateTo(y, durationMs) {
    clearAnim()
    if (Math.abs(y - offset) < 0.5 || durationMs <= 0) {
      apply(y, 0)
      finish()
      return
    }
    animating = true
    apply(y, durationMs)
    const done = () => {
      clearAnim()
      if (!animating) return
      animating = false
      finish()
    }
    endListener = (ev) => {
      if (ev.target === el && ev.propertyName === 'transform') done()
    }
    el.addEventListener('transitionend', endListener)
    // Fallback for missed transitionend (backgrounded tab, jsdom, …).
    settleTimer = setTimeout(done, durationMs + 100)
  }

  /** Nearest non-disabled index, preferring the direction of travel. */
  function nearestEnabled(idx, dir) {
    if (count === 0) return idx
    if (!isDisabled(idx)) return idx
    const d = dir || 1
    for (let step = 1; step < count; step++) {
      for (const candidate of [idx + d * step, idx - d * step]) {
        const n = circular
          ? ((candidate % count) + count) % count
          : candidate
        if (n < 0 || n >= count) continue
        if (!isDisabled(n)) return n
      }
    }
    return idx
  }

  /** Resolve the final resting offset: round to a row, skip disabled rows. */
  function snapTarget(y, dir) {
    if (!circular) {
      let idx = Math.round((CENTER_OFFSET - y) / ITEM_HEIGHT)
      idx = Math.max(0, Math.min(count - 1, idx))
      idx = nearestEnabled(idx, dir)
      return CENTER_OFFSET - idx * ITEM_HEIGHT
    }
    let raw = Math.round((CENTER_OFFSET - y) / ITEM_HEIGHT)
    const norm = ((raw % count) + count) % count
    const adjusted = nearestEnabled(norm, dir)
    let delta = adjusted - norm
    if (delta > count / 2) delta -= count
    if (delta < -count / 2) delta += count
    raw += delta
    return CENTER_OFFSET - raw * ITEM_HEIGHT
  }

  return {
    mount(listEl) {
      el = listEl
      apply(offset, 0)
    },

    /** (Re)configure item count / circularity / disabled lookup. */
    configure(options) {
      count = options.count
      circular = options.circular
      isDisabled = options.disabled || (() => false)
    },

    /** Jump to an index without animation. No-op while the user interacts. */
    setIndex(i) {
      if (drag || animating || count === 0) return
      const idx = Math.max(0, Math.min(count - 1, i))
      apply(offsetForIndex(idx), 0)
    },

    getIndex: () => indexForOffset(offset),
    isBusy: () => !!drag || animating,

    /**
     * Commit the wheel's resting row immediately.
     *
     * Stops any in-flight glide or drag, snaps to the nearest enabled row,
     * and returns the resolved index without firing `onSettle`. Used when a
     * parent confirms mid-animation, where the settled callback has not run
     * yet and the last reported value is stale.
     */
    settle() {
      clearAnim()
      animating = false
      drag = null
      const target = snapTarget(offset, 1)
      const settled = circular ? normalize(target) : target
      apply(settled, 0)
      return indexForOffset(settled)
    },

    destroy() {
      clearAnim()
      animating = false
      drag = null
      el = null
    },

    onPointerDown(e) {
      if (count === 0) return
      e.preventDefault()
      e.currentTarget.setPointerCapture?.(e.pointerId)
      stop()
      if (circular) apply(normalize(offset), 0)
      const now = performance.now()
      drag = {
        startY: e.clientY,
        startOffset: offset,
        sampleY: e.clientY,
        sampleT: now,
        moved: false,
      }
    },

    onPointerMove(e) {
      if (!drag) return
      const dy = e.clientY - drag.startY
      if (Math.abs(dy) > TAP_DISTANCE) drag.moved = true
      let y = drag.startOffset + dy
      if (!circular) {
        // Rubber-band beyond the ends.
        if (y > maxOffset()) y = maxOffset() + (y - maxOffset()) / 2
        else if (y < minOffset()) y = minOffset() + (y - minOffset()) / 2
      }
      apply(y, 0)
      // Roll the velocity sample window so only the last ~300ms count.
      const now = performance.now()
      if (now - drag.sampleT > SWIPE_TIME) {
        drag.sampleT = now
        drag.sampleY = e.clientY
      }
    },

    onPointerUp(e) {
      if (!drag) return
      const d = drag
      drag = null

      // Tap: select the tapped row directly.
      if (!d.moved) {
        const viewport = el?.parentElement
        if (viewport) {
          const rect = viewport.getBoundingClientRect()
          const row = Math.floor((e.clientY - rect.top) / ITEM_HEIGHT)
          const centerRow = Math.floor(VISIBLE_ITEMS / 2)
          const target = offset - (row - centerRow) * ITEM_HEIGHT
          animateTo(snapTarget(target, Math.sign(row - centerRow) || 1), SNAP_DURATION)
        }
        return
      }

      const elapsed = performance.now() - d.sampleT
      const distance = e.clientY - d.sampleY

      let y = offset
      let duration = SNAP_DURATION
      if (elapsed < SWIPE_TIME && Math.abs(distance) > SWIPE_DISTANCE) {
        const speed = Math.abs(distance) / elapsed
        y += (speed / MOMENTUM_FACTOR) * Math.sign(distance)
        duration = MOMENTUM_DURATION
      }
      if (!circular) {
        // Momentum never glides past the ends — clamp, then snap.
        if (y > maxOffset()) y = maxOffset()
        else if (y < minOffset()) y = minOffset()
      }
      animateTo(snapTarget(y, Math.sign(distance) ? -Math.sign(distance) : 1), duration)
    },

    onPointerCancel() {
      if (!drag) return
      drag = null
      animateTo(snapTarget(offset, 1), SNAP_DURATION)
    },
  }
}
