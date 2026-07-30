import { createStore } from 'solid-js/store'
import { onCleanup, createEffect, For, splitProps, mergeProps } from 'solid-js'
import { CircleCheck, TriangleAlert, XCircle, Info } from 'lucide-solid'
import { CloseButton } from '../CloseButton/CloseButton.jsx'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Toast.module.css'

const positions = {
  'top-left': styles.positionTopLeft,
  'top-center': styles.positionTopCenter,
  'top-right': styles.positionTopRight,
  'bottom-left': styles.positionBottomLeft,
  'bottom-center': styles.positionBottomCenter,
  'bottom-right': styles.positionBottomRight,
}

const intents = {
  info: styles.intentInfo,
  success: styles.intentSuccess,
  warning: styles.intentWarning,
  danger: styles.intentDanger,
}

const intentIcons = {
  success: () => <CircleCheck size={20} aria-hidden="true" />,
  warning: () => <TriangleAlert size={20} aria-hidden="true" />,
  danger: () => <XCircle size={20} aria-hidden="true" />,
  info: () => <Info size={20} aria-hidden="true" />,
}

let nextId = 0
const [toasts, setToasts] = createStore([])

/**
 * @param {string | {
 *   title: string
 *   description?: string
 *   intent?: 'info' | 'success' | 'warning' | 'danger'
 *   duration?: number
 * }} payload
 */
export function toast(payload) {
  const config = typeof payload === 'string' ? { title: payload } : payload

  const id = ++nextId
  const duration = config.duration ?? 5000

  setToasts([...toasts, {
    id,
    title: config.title,
    description: config.description ?? '',
    intent: config.intent ?? 'info',
    duration,
    state: 'enter',
  }])

  if (duration > 0) {
    setTimeout(() => dismiss(id), duration)
  }

  return id
}

function dismiss(id) {
  setToasts(toast => toast.id === id, 'state', 'exit')
}

function remove(id) {
  setToasts(toasts => toasts.filter(t => t.id !== id))
}

const REGION_DEFAULT_PROPS = {
  position: 'top-right',
}

/**
 * @param {{
 *   position?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'
 *   class?: string
 * }} props
 */
export function Toast(props) {
  const [local, rest] = splitProps(
    mergeProps(REGION_DEFAULT_PROPS, props),
    ['position', 'class'],
  )

  return (
    <section
      {...rest}
      aria-live="polite"
      aria-label="Notifications"
      class={cn(
        bem('balik-toast-region'),
        styles.region,
        positions[local.position],
        local.class,
      )}
      data-part="region"
    >
      <For each={toasts}>
        {(item) => (
          <ToastItem
            id={item.id}
            title={item.title}
            description={item.description}
            intent={item.intent}
            state={item.state}
          />
        )}
      </For>
    </section>
  )
}

/**
 * @param {{
 *   id: number
 *   title: string
 *   description: string
 *   intent: string
 *   state: string
 * }} props
 */
function ToastItem(props) {
  const [local] = splitProps(props, ['id', 'title', 'description', 'intent', 'state'])

  const onTransitionEnd = (e) => {
    if (e.target === e.currentTarget && local.state === 'exit') {
      remove(local.id)
    }
  }

  createEffect(() => {
    if (local.state === 'enter') {
      const raf = requestAnimationFrame(() => {
        setToasts(toast => toast.id === local.id, 'state', 'visible')
      })
      onCleanup(() => cancelAnimationFrame(raf))
    }
  })

  return (
    <div
      role="status"
      data-part="item"
      class={cn(
        bem('balik-toast'),
        styles.item,
        intents[local.intent],
        local.state === 'exit' && styles.itemExit,
        local.state === 'visible' && styles.itemVisible,
      )}
      onTransitionEnd={onTransitionEnd}
    >
      <span class={styles.icon} data-part="icon">
        {intentIcons[local.intent]()}
      </span>
      <div class={styles.body} data-part="body">
        <p class={styles.title} data-part="title">{local.title}</p>
        {local.description && (
          <p class={styles.description} data-part="description">{local.description}</p>
        )}
      </div>
      <CloseButton size="xs" class={styles.close} onClick={() => dismiss(local.id)} data-part="close" />
    </div>
  )
}

export default Toast
