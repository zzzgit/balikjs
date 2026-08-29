import { splitProps, mergeProps, createSignal, createEffect, onCleanup, on } from 'solid-js'
import { Search, X } from 'lucide-solid'
import { Input } from '../Input/Input.jsx'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './SearchInput.module.css'

const DEFAULT_PROPS = {
  variant: 'outline',
  size: 'md',
  disabled: false,
  debounce: 300,
}

/**
 * @param {import('solid-js').JSX.InputHTMLAttributes<HTMLInputElement> & {
 *   variant?: 'solid' | 'outline' | 'singleline'
 *   size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
 *   onKeywordChange?: (keyword: string) => void
 *   debounce?: number
 *   class?: string
 *   inputClassName?: string
 * }} props
 */
export function SearchInput(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['variant', 'size', 'class', 'inputClassName', 'onKeywordChange', 'debounce', 'disabled', 'placeholder', 'onInput'],
  )

  const [keyword, setKeyword] = createSignal('')
  let inputRef

  createEffect(
    on(keyword, (val) => {
      const timer = setTimeout(() => {
        local.onKeywordChange?.(val)
      }, local.debounce)
      onCleanup(() => clearTimeout(timer))
    }),
  )

  const handleInput = (e) => {
    setKeyword(e.target.value)
    local.onInput?.(e)
  }

  const handleClear = () => {
    setKeyword('')
    if (inputRef) {
      inputRef.value = ''
      inputRef.focus()
    }
  }

  return (
    <Input
      ref={inputRef}
      variant={local.variant}
      size={local.size}
      disabled={local.disabled}
      class={cn(bem('balik-search-input', local.variant, local.size), local.class)}
      inputClassName={cn(styles.input, bem('balik-search-input__input'), local.inputClassName)}
      type="search"
      autocomplete="off"
      placeholder={local.placeholder}
      onInput={handleInput}
      prefix={
        <Search
          aria-hidden="true"
          class={cn(bem('balik-search-input__icon'), styles.icon)}
        />
      }
      suffix={
        keyword() && !local.disabled ? (
          <button
            type="button"
            class={cn(bem('balik-search-input__clear'), styles.clear)}
            onClick={handleClear}
            aria-label="Clear search"
          >
            <X />
          </button>
        ) : null
      }
      {...rest}
    />
  )
}

export default SearchInput
