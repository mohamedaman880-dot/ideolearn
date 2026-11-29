import { ChevronLeft, ChevronRight, Expand, Image as ImageIcon } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { useLanguage } from '@/context/LanguageContext'

interface ImageGalleryProps {
  images: string[]
  altPrefix: string
  emptyLabel: string
}

export function ImageGallery({ images, altPrefix, emptyLabel }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const { t } = useLanguage()

  if (!images.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-default)] bg-[var(--bg-subtle)]/50 px-6 py-10 text-center">
        <ImageIcon className="mb-2 h-7 w-7 text-[var(--text-muted)]" aria-hidden="true" />
        <p className="text-sm text-[var(--text-muted)]">{emptyLabel}</p>
      </div>
    )
  }

  const activeUrl = selectedIndex !== null ? images[selectedIndex] : null

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((url, idx) => (
          <button
            key={`${url}-${idx}`}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-start cursor-pointer"
          >
            <img
              src={url}
              alt={`${altPrefix} ${idx + 1}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-2.5 end-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#211D43]/80 text-white opacity-90 transition-opacity group-hover:opacity-100">
              <Expand className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      <Modal
        open={selectedIndex !== null}
        onClose={() => setSelectedIndex(null)}
        title={`${altPrefix} (${(selectedIndex ?? 0) + 1} / ${images.length})`}
        size="xl"
        footer={
          images.length > 1 ? (
            <div className="flex w-full items-center justify-between">
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setSelectedIndex((prev) =>
                    prev === null ? 0 : (prev - 1 + images.length) % images.length
                  )
                }
              >
                <ChevronLeft className="rtl-flip h-4 w-4" aria-hidden="true" />
                <span>{t.common.previous}</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % images.length))
                }
              >
                <span>{t.common.next}</span>
                <ChevronRight className="rtl-flip h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          ) : undefined
        }
      >
        {activeUrl ? (
          <div className="overflow-hidden rounded-xl bg-[var(--bg-subtle)]">
            <img
              src={activeUrl}
              alt={`${altPrefix} ${t.common.preview}`}
              className="max-h-[65vh] w-full object-contain"
            />
          </div>
        ) : null}
      </Modal>
    </>
  )
}
