import { splitProps, mergeProps, createSignal, onCleanup } from 'solid-js'
import { Copy, Check } from 'lucide-solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Clipboard.module.css'

const sizes = {
  xs: styles.sizeXs,
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
  xl: styles.sizeXl,
}

const DEFAULT_PROPS = {
  size: 'md',
  copiedDuration: 2000,
  toastOnCopy: false,
}

/**
 * @param {import('solid-js').JSX.ButtonHTMLAttributes<HTMLButtonElement> & {
 *   value: string
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
 *   copiedDuration?: number
 *   toastOnCopy?: boolean
 *   class?: string
 * }} props
 */
export function Clipboard(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['value', 'size', 'class', 'copiedDuration', 'toastOnCopy', 'children'],
  )

  const [copied, setCopied] = createSignal(false)
  let timer = null

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(local.value)
      } else {
        fallbackCopy()
      }
    } catch {
      fallbackCopy()
    }

    setCopied(true)
    clearTimeout(timer)
    timer = setTimeout(() => setCopied(false), local.copiedDuration)
  }

  // Last-resort synchronous fallback for non-secure contexts where the async
  // Clipboard API is unavailable. The hidden textarea + execCommand dance is
  // deprecated but still the only synchronous copy path. `readonly` avoids the
  // iOS keyboard popping up, and the caller's selection is restored afterward.
  const fallbackCopy = () => {
    const ta = document.createElement('textarea')
    ta.value = local.value
    ta.setAttribute('readonly', '')
    ta.style.cssText = 'position:fixed;top:0;left:0;width:2px;height:2px;padding:0;border:none;outline:none;box-shadow:none;background:transparent;opacity:0;pointer-events:none'
    document.body.appendChild(ta)
    const selection = document.getSelection()
    const prevRange = selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null
    ta.select()
    ta.setSelectionRange(0, local.value.length)
    document.execCommand('copy')
    document.body.removeChild(ta)
    if (prevRange && selection) {
      selection.removeAllRanges()
      selection.addRange(prevRange)
    }
  }

  onCleanup(() => clearTimeout(timer))

  return (
    <button
      {...rest}
      type="button"
      data-part="root"
      onClick={handleCopy}
      class={cn(
        bem('balik-clipboard', local.size),
        styles.base,
        sizes[local.size],
        copied() && styles.copied,
        local.class,
      )}
    >
      {copied() ? (
        <Check aria-hidden="true" class={styles.icon} data-part="icon" />
      ) : (
        <Copy aria-hidden="true" class={styles.icon} data-part="icon" />
      )}
      {local.children}
    </button>
  )
}

export default Clipboard
