import { splitProps, mergeProps } from 'solid-js'
import { QrCode as ArkQrCode } from '@ark-ui/solid'
import { Download } from 'lucide-solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './QrCode.module.css'

function QrCodeRoot(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])

  return (
    <ArkQrCode.Root
      {...rest}
      class={cn(bem('balik-qr-code'), styles.root, local.class)}
    >
      {local.children}
    </ArkQrCode.Root>
  )
}

function QrCodeFrame(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])

  return (
    <div class={styles.frameWrapper}>
      <ArkQrCode.Frame
        {...rest}
        class={cn(styles.frame, local.class)}
      >
        <ArkQrCode.Pattern />
      </ArkQrCode.Frame>
      {local.children}
    </div>
  )
}

function QrCodePattern(props) {
  const [local, rest] = splitProps(props, ['class'])

  return (
    <ArkQrCode.Pattern
      {...rest}
      class={local.class}
    />
  )
}

function QrCodeOverlay(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])

  return (
    <ArkQrCode.Overlay
      {...rest}
      class={cn(styles.overlay, local.class)}
    >
      {local.children}
    </ArkQrCode.Overlay>
  )
}

function QrCodeDownloadTrigger(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])

  return (
    <ArkQrCode.DownloadTrigger
      {...rest}
      class={cn(styles.downloadTrigger, local.class)}
    >
      {local.children || (
        <>
          <Download size={14} aria-hidden="true" />
          Download
        </>
      )}
    </ArkQrCode.DownloadTrigger>
  )
}

QrCodeRoot.Original = ArkQrCode
QrCodeRoot.Frame = QrCodeFrame
QrCodeRoot.Pattern = QrCodePattern
QrCodeRoot.Overlay = QrCodeOverlay
QrCodeRoot.DownloadTrigger = QrCodeDownloadTrigger

export default QrCodeRoot
export {
  QrCodeRoot as QrCode,
  QrCodeFrame,
  QrCodePattern,
  QrCodeOverlay,
  QrCodeDownloadTrigger,
}
