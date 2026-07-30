import { createEffect, onCleanup } from 'solid-js'

let lockCount = 0

function lock() {
  lockCount++
  document.body.style.overflow = 'hidden'
}

function unlock() {
  lockCount = Math.max(0, lockCount - 1)
  if (lockCount === 0) {
    document.body.style.overflow = ''
  }
}

export function useScrollLock(active) {
  createEffect(() => {
    if (active()) {
      lock()
      onCleanup(() => unlock())
    }
  })
}
