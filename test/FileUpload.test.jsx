import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@solidjs/testing-library'
import {
  FileUpload,
  FileUploadLabel,
  FileUploadDropzone,
  FileUploadTrigger,
  FileUploadClearTrigger,
} from '../src/FileUpload/FileUpload.jsx'

afterEach(cleanup)

describe('FileUpload', () => {
  it('renders with default props', () => {
    render(() => (
      <FileUpload>
        <FileUploadLabel>Upload files</FileUploadLabel>
        <FileUploadDropzone />
      </FileUpload>
    ))
    expect(screen.getByText('Upload files')).toBeTruthy()
  })

  it('renders dropzone with default content', () => {
    render(() => (
      <FileUpload>
        <FileUploadDropzone />
      </FileUpload>
    ))
    expect(screen.getByText(/drag & drop/i)).toBeTruthy()
  })

  it('renders trigger button', () => {
    render(() => (
      <FileUpload>
        <FileUploadTrigger />
      </FileUpload>
    ))
    expect(screen.getByText('Upload')).toBeTruthy()
  })

  it('renders clear trigger', () => {
    render(() => (
      <FileUpload>
        <FileUploadClearTrigger />
      </FileUpload>
    ))
    expect(screen.getByText('Clear')).toBeTruthy()
  })

  it('merges custom className', () => {
    render(() => (
      <FileUpload class="custom-root">
        <FileUploadDropzone class="custom-dropzone" />
      </FileUpload>
    ))
    const dropzone = screen.getByText(/drag & drop/i).closest('div')
    expect(dropzone.className).toContain('custom-dropzone')
  })

  it('renders with disabled state', () => {
    render(() => (
      <FileUpload disabled>
        <FileUploadDropzone />
      </FileUpload>
    ))
    const dropzone = screen.getByText(/drag & drop/i).closest('div')
    expect(dropzone).toBeTruthy()
  })

  it('accepts custom accept prop', () => {
    render(() => (
      <FileUpload accept={{ 'image/*': [] }}>
        <FileUploadDropzone />
      </FileUpload>
    ))
    expect(screen.getByText(/drag & drop/i)).toBeTruthy()
  })

  it('renders with custom children in dropzone', () => {
    render(() => (
      <FileUpload>
        <FileUploadDropzone>
          <span>Custom dropzone</span>
        </FileUploadDropzone>
      </FileUpload>
    ))
    expect(screen.getByText('Custom dropzone')).toBeTruthy()
  })

  it('renders a hidden file input so the picker can open', () => {
    const { container } = render(() => (
      <FileUpload>
        <FileUploadDropzone />
      </FileUpload>
    ))
    const input = container.querySelector('input[type="file"]')
    expect(input).toBeTruthy()
    expect(input.getAttribute('aria-hidden')).toBe('true')
  })
})
