import { splitProps, mergeProps } from 'solid-js'
import { FileUpload as ArkFileUpload } from '@ark-ui/solid'
import { Upload, File, X, Trash2 } from 'lucide-solid'
import { bem } from '../utils/bem.js'
import { cn } from '../utils/cn.js'
import styles from './FileUpload.module.css'

function FileUploadRoot(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])

  return (
    <ArkFileUpload.Root
      {...rest}
      class={cn(bem('balik-file-upload'), styles.root, local.class)}
    >
      {local.children}
      <ArkFileUpload.HiddenInput />
    </ArkFileUpload.Root>
  )
}

function FileUploadLabel(props) {
  const [local, rest] = splitProps(props, ['class'])

  return (
    <ArkFileUpload.Label
      {...rest}
      class={cn(styles.label, local.class)}
    />
  )
}

function FileUploadDropzone(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])

  return (
    <ArkFileUpload.Dropzone
      {...rest}
      class={cn(styles.dropzone, local.class)}
    >
      {local.children || (
        <>
          <Upload class={styles.dropzoneIcon} aria-hidden="true" />
          <span class={styles.dropzoneText}>
            Drag & drop files here, or click to browse
          </span>
        </>
      )}
    </ArkFileUpload.Dropzone>
  )
}

function FileUploadTrigger(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])

  return (
    <ArkFileUpload.Trigger
      {...rest}
      class={cn(styles.trigger, local.class)}
    >
      {local.children || (
        <>
          <Upload size={16} aria-hidden="true" />
          Upload
        </>
      )}
    </ArkFileUpload.Trigger>
  )
}

function FileUploadItemGroup(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])

  return (
    <ArkFileUpload.ItemGroup
      {...rest}
      class={cn(styles.itemGroup, local.class)}
    >
      {local.children}
    </ArkFileUpload.ItemGroup>
  )
}

function FileUploadItem(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])

  return (
    <ArkFileUpload.Item
      {...rest}
      class={cn(styles.item, local.class)}
    >
      {local.children}
    </ArkFileUpload.Item>
  )
}

function FileUploadItemPreview(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])

  return (
    <ArkFileUpload.ItemPreview
      {...rest}
      class={cn(styles.itemPreview, local.class)}
    >
      <ArkFileUpload.ItemPreviewImage class={styles.itemPreviewImage} />
      <div class={styles.itemPreviewFallback}>
        <File size="100%" aria-hidden="true" />
      </div>
    </ArkFileUpload.ItemPreview>
  )
}

function FileUploadItemPreviewImage(props) {
  const [local, rest] = splitProps(props, ['class'])

  return (
    <ArkFileUpload.ItemPreviewImage
      {...rest}
      class={cn(styles.itemPreviewImage, local.class)}
    />
  )
}

function FileUploadItemName(props) {
  const [local, rest] = splitProps(props, ['class'])

  return (
    <ArkFileUpload.ItemName
      {...rest}
      class={cn(styles.itemName, local.class)}
    />
  )
}

function FileUploadItemSizeText(props) {
  const [local, rest] = splitProps(props, ['class'])

  return (
    <ArkFileUpload.ItemSizeText
      {...rest}
      class={cn(styles.itemSizeText, local.class)}
    />
  )
}

function FileUploadItemDeleteTrigger(props) {
  const [local, rest] = splitProps(props, ['class'])

  return (
    <ArkFileUpload.ItemDeleteTrigger
      {...rest}
      class={cn(styles.itemDeleteTrigger, local.class)}
    >
      <X size={16} aria-hidden="true" />
    </ArkFileUpload.ItemDeleteTrigger>
  )
}

function FileUploadClearTrigger(props) {
  const [local, rest] = splitProps(props, ['class', 'children'])

  return (
    <ArkFileUpload.ClearTrigger
      {...rest}
      class={cn(styles.clearTrigger, local.class)}
    >
      {local.children || (
        <>
          <Trash2 size={14} aria-hidden="true" />
          Clear
        </>
      )}
    </ArkFileUpload.ClearTrigger>
  )
}

function FileUploadHiddenInput() {
  return null
}

FileUploadRoot.Original = ArkFileUpload

export default FileUploadRoot
export {
  FileUploadRoot as FileUpload,
  FileUploadLabel,
  FileUploadDropzone,
  FileUploadTrigger,
  FileUploadItemGroup,
  FileUploadItem,
  FileUploadItemPreview,
  FileUploadItemPreviewImage,
  FileUploadItemName,
  FileUploadItemSizeText,
  FileUploadItemDeleteTrigger,
  FileUploadClearTrigger,
  FileUploadHiddenInput,
}
