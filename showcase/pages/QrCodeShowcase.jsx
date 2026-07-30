import { createSignal } from 'solid-js'
import { QrCode } from '../../src/QrCode/QrCode.jsx'
import { Input } from '../../src/Input/Input.jsx'
import '../../src/styles/index.css'

export function QrCodeShowcase() {
  const [value, setValue] = createSignal('https://example.com')

  return (
    <div>
      <h1>QrCode</h1>
      <p>
        A component for rendering QR codes. Supports <strong>encoding</strong>{' '}
        options, <strong>download</strong>, and <strong>overlay</strong> for
        branding logos.
      </p>

      <h2>Default</h2>
      <p>Basic QR code with a URL value.</p>
      <div class="showcase-demo-row">
        <QrCode value="https://example.com">
          <QrCode.Frame />
        </QrCode>
      </div>

      <h2>With Download</h2>
      <p>QR code with a download button to save as PNG.</p>
      <div class="showcase-demo-row">
        <QrCode value="https://park-ui.com">
          <QrCode.Frame />
          <QrCode.DownloadTrigger fileName="qrcode.png" mimeType="image/png" />
        </QrCode>
      </div>

      <h2>With Overlay Logo</h2>
      <p>Add a centered overlay for brand logos or icons.</p>
      <div class="showcase-demo-row">
        <QrCode value="https://example.com">
          <QrCode.Frame>
            <QrCode.Overlay>
              <span style={{ 'font-size': '20px', 'font-weight': 700, color: 'var(--color-accent-9)' }}>
                B
              </span>
            </QrCode.Overlay>
          </QrCode.Frame>
        </QrCode>
      </div>

      <h2>Encoding Options</h2>
      <p>Custom encoding with error correction level.</p>
      <div class="showcase-demo-row">
        <QrCode
          value="Hello World"
          encoding={{ ecc: 'H' }}
        >
          <QrCode.Frame />
        </QrCode>
      </div>

      <h2>Controlled</h2>
      <p>Dynamically update the QR code value.</p>
      <div class="showcase-demo-col" style={{ gap: '12px' }}>
        <Input
          value={value()}
          onInput={(e) => setValue(e.currentTarget.value)}
          placeholder="Enter URL or text"
          style={{ 'max-width': '300px' }}
        />
        <QrCode value={value()}>
          <QrCode.Frame />
          <QrCode.DownloadTrigger fileName="qrcode.png" mimeType="image/png" />
        </QrCode>
      </div>
    </div>
  )
}
