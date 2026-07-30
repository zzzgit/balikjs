import { splitProps, mergeProps, Show } from 'solid-js'
import { CircleCheck, TriangleAlert, CircleAlert, Info } from 'lucide-solid'
import { CloseButton } from '../CloseButton/CloseButton.jsx'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Alert.module.css'

const intents = {
  info: styles.intentInfo,
  success: styles.intentSuccess,
  warning: styles.intentWarning,
  danger: styles.intentDanger,
}

const intentIcons = {
  success: () => <CircleCheck size={20} aria-hidden="true" />,
  warning: () => <TriangleAlert size={20} aria-hidden="true" />,
  danger: () => <CircleAlert size={20} aria-hidden="true" />,
  info: () => <Info size={20} aria-hidden="true" />,
}

const DEFAULT_PROPS = {
  intent: 'info',
  closeable: false,
}

/**
 * @param {{
 *   title: string
 *   description?: string
 *   intent?: 'info' | 'success' | 'warning' | 'danger'
 *   closeable?: boolean
 *   onClose?: () => void
 *   class?: string
 * }} props
 */
export function Alert(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['title', 'description', 'intent', 'closeable', 'onClose', 'class'],
  )

  return (
    <div
      {...rest}
      role="alert"
      data-part="root"
      class={cn(
        bem('balik-alert', local.intent),
        styles.base,
        intents[local.intent],
        local.class,
      )}
    >
      <span class={styles.icon} data-part="icon">{intentIcons[local.intent]()}</span>
      <div class={styles.body} data-part="body">
        <p class={styles.title} data-part="title">{local.title}</p>
        <Show when={local.description}>
          <p class={styles.description} data-part="description">{local.description}</p>
        </Show>
      </div>
      <Show when={local.closeable}>
        <CloseButton size="xs" class={styles.close} onClick={() => local.onClose?.()} data-part="close" />
      </Show>
    </div>
  )
}

export default Alert
