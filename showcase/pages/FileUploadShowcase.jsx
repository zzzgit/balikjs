import { createSignal, For, Show } from 'solid-js'
import { FileUpload, FileUploadLabel, FileUploadDropzone, FileUploadTrigger, FileUploadItemGroup, FileUploadItem, FileUploadItemPreview, FileUploadItemName, FileUploadItemSizeText, FileUploadItemDeleteTrigger, FileUploadClearTrigger } from '../../src/FileUpload/FileUpload.jsx'
import { Button } from '../../src/Button/Button.jsx'
import '../../src/styles/index.css'

const ERROR_MESSAGES = {
  FILE_TOO_LARGE: 'exceeds max file size',
  FILE_TOO_SMALL: 'below min file size',
  FILE_INVALID_TYPE: 'unsupported file format',
  TOO_MANY_FILES: 'too many files',
}

function rejectReason(errors) {
  return errors.map((e) => ERROR_MESSAGES[e] || e).join(', ')
}

export function FileUploadShowcase() {
  const [files, setFiles] = createSignal([])
  const [rejections, setRejections] = createSignal([])

  return (
    <div>
      <h1>FileUpload</h1>
      <p>
        A component for uploading files via drag & drop or file picker.
        Supports <strong>accept</strong> filters, <strong>maxFiles</strong>,
        <strong>maxFileSize</strong>, <strong>disabled</strong>, and image
        preview.
      </p>

      <h2>Default</h2>
      <p>Standard file upload with drag & drop zone and file list.</p>
      <div class="showcase-demo-col">
        <FileUpload
          maxFiles={3}
          onFileAccept={(d) => setFiles(d.files)}
        >
          <FileUploadLabel>Upload attachments</FileUploadLabel>
          <FileUploadDropzone />
          <FileUploadItemGroup>
            <For each={files()}>
              {(file) => (
                <FileUploadItem file={file}>
                  <FileUploadItemPreview />
                  <div style={{ flex: 1, 'min-width': 0 }}>
                    <FileUploadItemName />
                    <FileUploadItemSizeText />
                  </div>
                  <FileUploadItemDeleteTrigger />
                </FileUploadItem>
              )}
            </For>
          </FileUploadItemGroup>
          <FileUploadClearTrigger />
        </FileUpload>
      </div>

      <h2>With Trigger Button</h2>
      <p>Explicit upload button instead of dropzone.</p>
      <div class="showcase-demo-col">
        <FileUpload>
          <FileUploadLabel>Profile photo</FileUploadLabel>
          <FileUploadTrigger />
          <FileUploadItemGroup />
        </FileUpload>
      </div>

      <h2>Image Upload (Accept Filter)</h2>
      <p>Restrict to image files only with preview thumbnails.</p>
      <div class="showcase-demo-col">
        <FileUpload accept={{ 'image/*': [] }} maxFiles={5}>
          <FileUploadLabel>Upload images</FileUploadLabel>
          <FileUploadDropzone />
          <FileUploadItemGroup />
          <div style={{ display: 'flex', gap: '8px', 'margin-top': '8px' }}>
            <FileUploadTrigger />
            <FileUploadClearTrigger />
          </div>
        </FileUpload>
      </div>

      <h2>Max File Size (1 MB)</h2>
      <p>Files exceeding 1 MB will be rejected.</p>
      <div class="showcase-demo-col">
        <FileUpload maxFileSize={1024 * 1024} maxFiles={2}>
          <FileUploadLabel>Upload files (&lt; 1 MB)</FileUploadLabel>
          <FileUploadDropzone />
          <FileUploadItemGroup />
          <FileUploadClearTrigger />
        </FileUpload>
      </div>

      <h2>Rejected File Feedback (onFileReject)</h2>
      <p>
        Files rejected for size or format are reported via the{' '}
        <strong>onFileReject</strong> callback. Try uploading a non-image file
        or a file larger than 1 MB.
      </p>
      <div class="showcase-demo-col">
        <FileUpload
          accept={{ 'image/*': [], 'application/pdf': [] }}
          maxFileSize={1024 * 1024}
          maxFiles={3}
          onFileReject={({ files }) => setRejections(files)}
        >
          <FileUploadLabel>Upload images / PDFs (&lt; 1 MB)</FileUploadLabel>
          <FileUploadDropzone />
          <FileUploadItemGroup />
        </FileUpload>
        <Show when={rejections().length > 0}>
          <ul class="showcase-reject-list">
            <For each={rejections()}>
              {({ file, errors }) => (
                <li>
                  <strong>{file.name}</strong> — {rejectReason(errors)}
                </li>
              )}
            </For>
          </ul>
        </Show>
      </div>

      <h2>Disabled</h2>
      <p>Prevents all file upload interactions.</p>

      <h3 class="showcase-demo-label">Enabled</h3>
      <div class="showcase-demo-col">
        <FileUpload>
          <FileUploadLabel>Upload files</FileUploadLabel>
          <FileUploadDropzone />
        </FileUpload>
      </div>

      <h3 class="showcase-demo-label">Disabled</h3>
      <div class="showcase-demo-col">
        <FileUpload disabled>
          <FileUploadLabel>Upload files</FileUploadLabel>
          <FileUploadDropzone />
        </FileUpload>
      </div>

      <h2>Custom Dropzone Content</h2>
      <p>Custom children inside the dropzone area.</p>
      <div class="showcase-demo-col">
        <FileUpload>
          <FileUploadDropzone>
            <div style={{ textAlign: 'center' }}>
              <p style={{ 'font-size': '16px', 'font-weight': 600, 'margin-bottom': '4px' }}>
                Click or drag files here
              </p>
              <p style={{ 'font-size': '12px', color: 'var(--color-neutral-9)' }}>
                PNG, JPG, PDF up to 5 MB
              </p>
            </div>
          </FileUploadDropzone>
        </FileUpload>
      </div>
    </div>
  )
}
