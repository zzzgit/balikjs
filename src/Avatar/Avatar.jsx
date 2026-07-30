import { splitProps, mergeProps, Show, createMemo } from 'solid-js'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Avatar.module.css'

const sizes = {
  xs: styles.sizeXs,
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
  xl: styles.sizeXl,
  '2xl': styles.size2xl,
}

const genders = {
  male: styles.male,
  female: styles.female,
}

const DEFAULT_PROPS = {
  size: 'md',
  gender: 'male',
}

/**
 * @param {import('solid-js').JSX.HTMLAttributes<HTMLSpanElement> & {
 *   src?: string
 *   alt?: string
 *   name?: string
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
 *   gender?: 'male' | 'female'
 *   class?: string
 * }} props
 */
export function Avatar(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['src', 'alt', 'name', 'size', 'gender', 'class'],
  )

  const initials = createMemo(() => {
    if (!local.name) return '?'
    return local.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
  })

  return (
    <span
      {...rest}
      role="img"
      aria-label={local.alt || local.name || 'Avatar'}
      data-part="root"
      class={cn(
        bem('balik-avatar', local.size),
        styles.base,
        sizes[local.size],
        genders[local.gender],
        local.class,
      )}
    >
      <Show
        when={local.src}
        fallback={
          <span class={styles.fallback} aria-hidden="true" data-part="fallback">
            {initials()}
          </span>
        }
      >
        <img class={styles.image} src={local.src} alt={local.alt || ''} data-part="image" />
      </Show>
    </span>
  )
}

export default Avatar
