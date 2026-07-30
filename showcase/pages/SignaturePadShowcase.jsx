import { createSignal } from 'solid-js'
import { SignaturePad } from '../../src/SignaturePad/SignaturePad.jsx'
import { Button } from '../../src/Button/Button.jsx'
import { Spinner } from '../../src/Spinner/Spinner.jsx'
import '../../src/styles/index.css'

export function SignaturePadShowcase() {
  const [saving, setSaving] = createSignal(false)
  const [dataUrl, setDataUrl] = createSignal('')

  const handleDrawEnd = async (details) => {
    if (!details.paths.length) {
      setDataUrl('')
      return
    }
    setSaving(true)
    const url = await details.getDataUrl('image/png')
    setDataUrl(url)
    setSaving(false)
  }

  return (
    <div>
      <h1>SignaturePad</h1>
      <p>
        A signature capture pad. Strokes are drawn as SVG paths with touch and
        mouse input and exposed through a hidden input for form submission.
      </p>

      <h2>Default</h2>
      <p>Basic signature pad with a label, a guide line, and a clear button.</p>
      <div class="showcase-demo-col" style={{ gap: '12px' }}>
        <SignaturePad />
      </div>

      <h2>Custom Label &amp; Height</h2>
      <p>Tune the label and the drawing area height.</p>
      <div class="showcase-demo-col" style={{ gap: '12px' }}>
        <SignaturePad label="Customer signature" height={200} />
      </div>

      <h2>Custom Clear Trigger</h2>
      <p>Pass children to replace the default clear button.</p>
      <div class="showcase-demo-col" style={{ gap: '12px' }}>
        <SignaturePad>
          <SignaturePad.ClearTrigger>Erase all</SignaturePad.ClearTrigger>
        </SignaturePad>
      </div>

      <h2>Controlled Paths (Export PNG)</h2>
      <p>Capture the drawing end event and export it as a PNG data URL.</p>
      <div class="showcase-demo-col" style={{ gap: '12px' }}>
        <SignaturePad name="signature" onDrawEnd={handleDrawEnd} />
        <div style={{ display: 'flex', 'align-items': 'center', gap: '8px', 'min-height': '24px' }}>
          {saving() && <Spinner size="sm" />}
          {dataUrl() && (
            <a href={dataUrl()} download="signature.png">
              <Button size="sm" outline>Download PNG</Button>
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
