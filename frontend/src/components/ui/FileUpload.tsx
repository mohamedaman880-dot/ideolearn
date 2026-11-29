import { UploadCloud, X } from 'lucide-react'
import { useRef, useState, type DragEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { useLanguage } from '@/context/LanguageContext'
import { cn, formatBytes } from '@/lib/utils'

const ACCEPTED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/svg+xml',
])

const MAX_BYTES = 5 * 1024 * 1024 // 5 MB

export interface SelectedUploadFile {
  file: File
  dataUrl: string
}

interface FileUploadProps {
  selected: SelectedUploadFile | null
  onSelect: (next: SelectedUploadFile | null) => void
  onValidationError: (msg: string) => void
  label?: string
  helperText?: string
  selectButtonLabel?: string
}

export function FileUpload({
  selected,
  onSelect,
  onValidationError,
  label,
  helperText,
  selectButtonLabel,
}: FileUploadProps) {
  const { lang, t } = useLanguage()
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  const processFile = (file: File) => {
    if (!ACCEPTED_MIME_TYPES.has(file.type)) {
      onValidationError(t.admin.media.invalidType)
      return
    }
    if (file.size > MAX_BYTES) {
      onValidationError(t.admin.media.fileTooLarge)
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onSelect({ file, dataUrl: reader.result })
      }
    }
    reader.onerror = () => {
      onValidationError(t.admin.media.readError)
    }
    reader.readAsDataURL(file)
  }

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) processFile(file)
  }

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          'flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors',
          isDragging
            ? 'border-[var(--brand-gold)] bg-[var(--brand-gold-soft)]/40'
            : 'border-[var(--border-default)] bg-[var(--bg-subtle)]/40 hover:border-[var(--border-strong)]'
        )}
      >
        <UploadCloud
          className="mb-3 h-8 w-8 text-[var(--brand-navy)] dark:text-[var(--brand-gold)]"
          aria-hidden="true"
        />
        <p className="text-sm font-semibold text-[var(--text-primary)]">
          {label ?? t.admin.media.dragDropLabel}
        </p>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          {helperText ?? t.admin.media.uploadHelper}
        </p>
        <input
          ref={inputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp,.svg,image/jpeg,image/png,image/webp,image/svg+xml"
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) processFile(file)
            e.target.value = ''
          }}
        />
        <Button
          variant="outline"
          size="sm"
          className="mt-4"
          onClick={() => inputRef.current?.click()}
        >
          {selectButtonLabel ?? t.admin.media.selectFile}
        </Button>
      </div>

      {selected ? (
        <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-3">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={selected.dataUrl}
              alt={selected.file.name}
              className="h-14 w-14 shrink-0 rounded-lg border border-[var(--border-subtle)] bg-white object-cover"
            />
            <div className="min-w-0 text-start">
              <p dir="ltr" className="truncate text-sm font-semibold text-[var(--text-primary)] text-start">
                {selected.file.name}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                {selected.file.type} · {formatBytes(selected.file.size, lang)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onSelect(null)}
            aria-label={t.admin.media.removeSelected}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  )
}
