import { splitProps, mergeProps } from 'solid-js'
import { Slider as ArkSlider } from '@ark-ui/solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './Slider.module.css'

const DEFAULT_PROPS = {
  min: 0,
  max: 100,
  step: 1,
}

/**
 * @param {import('@ark-ui/solid').SliderRootProps & {
 *   label?: string
 *   class?: string
 * }} props
 */
export function Slider(props) {
  const [local, rest] = splitProps(
    mergeProps(DEFAULT_PROPS, props),
    ['label', 'class', 'children', 'defaultValue'],
  )

  return (
    <ArkSlider.Root
      {...rest}
      class={cn(
        bem('balik-slider'),
        styles.root,
        local.class,
      )}
    >
      {local.label && (
        <ArkSlider.Label class={styles.label}>{local.label}</ArkSlider.Label>
      )}
      <ArkSlider.Control class={styles.control}>
        <ArkSlider.Track class={styles.track}>
          <ArkSlider.Range class={styles.range} />
        </ArkSlider.Track>
        <ArkSlider.Thumb index={0} class={styles.thumb}>
          <ArkSlider.DraggingIndicator class={styles.indicator} />
          <ArkSlider.HiddenInput />
        </ArkSlider.Thumb>
      </ArkSlider.Control>
    </ArkSlider.Root>
  )
}

Slider.Original = ArkSlider

export default Slider
