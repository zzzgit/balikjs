import { createSignal, onCleanup, onMount, splitProps, mergeProps } from 'solid-js'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './BackToTop.module.css'

const DEFAULT_PROPS = {
  threshold: 200,
  target: undefined,
}

/**
 * @param {{
 *   class?: string
 *   threshold?: number
 *   target?: () => HTMLElement
 *   icon?: import('solid-js').JSX.Element
 *   'aria-label'?: string
 *   style?: string | import('solid-js').JSX.CSSProperties
 * }} props
 */
export function BackToTop(props) {
  const [local] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['class', 'threshold', 'target', 'icon', 'aria-label'],
  )

  const [visible, setVisible] = createSignal(false)

  function getScrollElement() {
    return typeof local.target === 'function' ? local.target() : window
  }

  function onScroll() {
    const el = typeof local.target === 'function' ? local.target() : null
    const scrollTop = el ? el.scrollTop : window.scrollY
    setVisible(scrollTop > local.threshold)
  }

  let cleanupScroll = null

  onMount(() => {
    const el = typeof local.target === 'function' ? local.target() : null
    if (el) {
      el.addEventListener('scroll', onScroll, { passive: true })
      cleanupScroll = () => el.removeEventListener('scroll', onScroll)
    } else {
      window.addEventListener('scroll', onScroll, { passive: true })
      cleanupScroll = () => window.removeEventListener('scroll', onScroll)
    }
  })

  onCleanup(() => {
    if (cleanupScroll) cleanupScroll()
  })

  function handleClick() {
    const el = typeof local.target === 'function' ? local.target() : null
    if (el) {
      el.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <button
      type="button"
      data-part="root"
      class={cn(
        bem('balik-back-to-top'),
        styles.base,
        visible() && styles.visible,
        local.class,
      )}
      onClick={handleClick}
      aria-label={local['aria-label'] || 'Back to top'}
    >
      {local.icon || (
        <svg class={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <title>Back to top</title>
          <path d="m18 15-6-6-6 6" />
        </svg>
      )}
    </button>
  )
}

export default BackToTop
