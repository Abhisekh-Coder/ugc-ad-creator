import { useRef } from 'react'
import { cn } from '../../utils/cn'
import { useImageUpload } from '../../hooks/useImageUpload'

interface ImageUploadZoneProps {
  onUpload: (base64: string) => void
  onClear: () => void
  error?: string
}

export function ImageUploadZone({ onUpload, onClear, error }: ImageUploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const { preview, error: uploadError, isDragging, onDrop, onFileChange, onDragEnter, onDragOver, onDragLeave, clear } =
    useImageUpload()

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const result = await onFileChange(e)
    if (result) onUpload(result)
  }

  const handleDrop = async (e: React.DragEvent) => {
    const result = await onDrop(e)
    if (result) onUpload(result)
  }

  const handleClear = () => {
    clear()
    onClear()
    if (inputRef.current) inputRef.current.value = ''
  }

  const displayError = uploadError ?? error

  if (preview) {
    return (
      <div className="relative w-full rounded-xl overflow-hidden border border-border bg-surface-2 animate-fade-in">
        <img
          src={preview}
          alt="Product preview"
          className="w-full h-48 object-contain bg-surface"
        />
        <button
          type="button"
          onClick={handleClear}
          className="absolute top-2 right-2 h-7 w-7 rounded-full bg-black/60 backdrop-blur flex items-center justify-center text-white hover:bg-black/80 transition-colors"
          aria-label="Remove image"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M1 1l10 10M11 1L1 11" />
          </svg>
        </button>
        <div className="px-3 py-2 text-xs text-muted bg-surface border-t border-border">
          Image ready — click to replace
        </div>
      </div>
    )
  }

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
        onDrop={handleDrop}
        onDragEnter={onDragEnter}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        className={cn(
          'w-full rounded-xl border-2 border-dashed p-8 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
          isDragging
            ? 'border-accent bg-accent/5 scale-[1.01]'
            : displayError
              ? 'border-error/50 bg-error/5 hover:border-error'
              : 'border-border bg-surface-2 hover:border-border-focus hover:bg-surface'
        )}
      >
        <div className="h-12 w-12 rounded-xl bg-surface border border-border flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-muted">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-text">
            {isDragging ? 'Drop image here' : 'Upload product photo'}
          </p>
          <p className="text-xs text-muted mt-1">
            Drag & drop or click · JPEG, PNG, WebP · Max 5 MB
          </p>
        </div>
      </div>
      {displayError && (
        <p className="mt-1.5 text-xs text-error">{displayError}</p>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        onChange={handleFileChange}
        aria-hidden="true"
      />
    </div>
  )
}
