import { splitProps, mergeProps } from 'solid-js'
import { Portal } from 'solid-js/web'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Drawer.module.css'

const DEFAULT_PROPS = {
  side: 'right',
}

/**
 * @param {{
 *   open: boolean
 *   onOpenChange?: (open: boolean) => void
 *   title?: string
 *   side?: 'left' | 'right'
 *   class?: string
 *   children?: import('solid-js').JSX.Element
 * }} props
 */
export function Drawer(props) {
  const [local] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['open', 'onOpenChange', 'title', 'side', 'class', 'children'],
  )

  return (
    <Portal mount={document.body}>
      <div
        class={styles.backdrop}
        data-open={local.open ? '' : undefined}
        onClick={() => local.onOpenChange?.(false)}
        data-part="backdrop"
      />
      <div
        class={cn(
          bem('balik-drawer'),
          styles.panel,
          local.side === 'left' ? styles.sideLeft : styles.sideRight,
          local.class,
        )}
        data-open={local.open ? '' : undefined}
        role="dialog"
        aria-modal="true"
        aria-label={local.title || 'Drawer'}
        data-part="panel"
      >
        {local.title && (
          <div class={styles.header} data-part="header">
            <h2 class={styles.title} data-part="title">{local.title}</h2>
          </div>
        )}
        <div class={styles.body} data-part="body">{local.children}</div>
      </div>
    </Portal>
  )
}

export default Drawer
