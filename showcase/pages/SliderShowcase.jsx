import { createSignal } from 'solid-js'
import { Slider } from '../../src/Slider/Slider.jsx'
import '../../src/styles/index.css'

export function SliderShowcase() {
  const [basic, setBasic] = createSignal([50])
  const [volume, setVolume] = createSignal([70])
  const [price, setPrice] = createSignal([250])
  const [disabledVal, setDisabledVal] = createSignal([30])

  return (
    <div>
      <h1>Slider </h1>
      <p>
        Draggable slider for selecting a value from a range. Built on Ark UI{' '}
        <code>Slider</code>.
        Access <strong>Slider.Original</strong> for full Ark UI part composition.
      </p>

      <h2>Basic</h2>
      <div style={{ 'max-width': '320px', padding: '16px 0' }}>
        <Slider value={basic()} onValueChange={(d) => setBasic(d.value)} />
      </div>

      <h2>With Label</h2>
      <div style={{ 'max-width': '320px', padding: '16px 0' }}>
        <Slider label="Volume" value={volume()} onValueChange={(d) => setVolume(d.value)} />
      </div>

      <h2>Custom Range</h2>
      <div style={{ 'max-width': '320px', padding: '16px 0' }}>
        <Slider label="Price" min={0} max={1000} step={10} value={price()} onValueChange={(d) => setPrice(d.value)} />
      </div>

      <h2>Disabled</h2>
      <div style={{ 'max-width': '320px', padding: '16px 0' }}>
        <Slider label="Disabled" value={disabledVal()} onValueChange={(d) => setDisabledVal(d.value)} disabled />
      </div>
    </div>
  )
}
