import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import {
  QrCode,
  QrCodeFrame,
  QrCodeOverlay,
  QrCodeDownloadTrigger,
} from '../src/QrCode/QrCode.jsx'

afterEach(cleanup)

describe('QrCode', () => {
  it('renders with value', () => {
    render(() => (
      <QrCode value="https://example.com">
        <QrCodeFrame />
      </QrCode>
    ))
    const svg = document.querySelector('svg')
    expect(svg).toBeTruthy()
  })

  it('renders with overlay', () => {
    render(() => (
      <QrCode value="test">
        <QrCodeFrame>
          <QrCodeOverlay>
            <span>Logo</span>
          </QrCodeOverlay>
        </QrCodeFrame>
      </QrCode>
    ))
    expect(screen.getByText('Logo')).toBeTruthy()
  })

  it('renders download trigger', () => {
    render(() => (
      <QrCode value="test">
        <QrCodeFrame />
        <QrCodeDownloadTrigger />
      </QrCode>
    ))
    expect(screen.getByText('Download')).toBeTruthy()
  })

  it('renders download trigger with custom children', () => {
    render(() => (
      <QrCode value="test">
        <QrCodeFrame />
        <QrCodeDownloadTrigger fileName="qr.png" mimeType="image/png">
          Save QR
        </QrCodeDownloadTrigger>
      </QrCode>
    ))
    expect(screen.getByText('Save QR')).toBeTruthy()
  })

  it('merges custom className', () => {
    render(() => (
      <QrCode class="custom-root" value="test">
        <QrCodeFrame class="custom-frame" />
      </QrCode>
    ))
    const svg = document.querySelector('svg')
    expect(svg.className.baseVal).toContain('custom-frame')
  })

  it('renders pattern inside frame', () => {
    render(() => (
      <QrCode value="test">
        <QrCodeFrame />
      </QrCode>
    ))
    const svg = document.querySelector('svg')
    expect(svg).toBeTruthy()
    expect(svg.querySelector('path')).toBeTruthy()
  })
})
