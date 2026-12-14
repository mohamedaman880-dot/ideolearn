import { Copy, Eye, Trash2 } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { FileUpload, type SelectedUploadFile } from '@/components/ui/FileUpload'
import { FieldWrapper, Input, Select } from '@/components/ui/FormControls'
import { Modal } from '@/components/ui/Modal'
import { CardGridSkeleton, EmptyState, ErrorState } from '@/components/ui/States'
import { useLanguage } from '@/context/LanguageContext'
import { useToast } from '@/context/ToastContext'
import { ApiError } from '@/lib/api'
import { formatBytes } from '@/lib/utils'
import { adminService } from '@/services/adminService'
import type { MediaAsset, MediaFolder } from '@/types/domain'

export function AdminMediaPage() {
  const { lang, t } = useLanguage()
  const { notify } = useToast()

  const [reloadKey, setReloadKey] = useState(0)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [assets, setAssets] = useState<MediaAsset[]>([])
  const [selectedFile, setSelectedFile] = useState<SelectedUploadFile | null>(null)
  const [folder, setFolder] = useState<MediaFolder>('general')
  const [altTextEn, setAltTextEn] = useState('')
  const [altTextAr, setAltTextAr] = useState('')
  const [uploading, setUploading] = useState(false)

  const [previewAsset, setPreviewAsset] = useState<MediaAsset | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<MediaAsset | null>(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    let active = true
    setLoading(true)
    setLoadError(null)
    adminService
      .listMedia()
      .then((list) => {
        if (active) setAssets(list)
      })
      .catch((err) => {
        if (active) {
          setLoadError(err instanceof ApiError ? err.message : t.admin.media.emptyDesc)
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [reloadKey, t.admin.media.emptyDesc])

  const handleUpload = async (e: FormEvent) => {
    e.preventDefault()
    if (!selectedFile) {
      notify(t.admin.media.selectBeforeUpload, 'warning')
      return
    }
    setUploading(true)
    try {
      await adminService.uploadMedia({
        file: selectedFile.file,
        folder,
        altTextEn,
        altTextAr,
        dataUrl: selectedFile.dataUrl,
      })
      setSelectedFile(null)
      setAltTextEn('')
      setAltTextAr('')
      notify(t.admin.media.addedToast, 'success')
      setReloadKey((k) => k + 1)
    } catch (err) {
      notify(err instanceof ApiError ? err.message : t.admin.common.errSaveFailed, 'error')
    } finally {
      setUploading(false)
    }
  }

  const handleCopyUrl = async (asset: MediaAsset) => {
    try {
      await navigator.clipboard.writeText(asset.publicUrl)
      notify(t.common.copied, 'success')
    } catch {
      notify(t.common.copiedReference, 'info')
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await adminService.deleteMedia(deleteTarget.id)
      notify(t.admin.common.deletedToast, 'success')
      setDeleteTarget(null)
      setReloadKey((k) => k + 1)
    } catch (err) {
      notify(err instanceof ApiError ? err.message : t.admin.common.errDeleteFailed, 'error')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="space-y-8 text-start">
      <Card className="p-5 sm:p-6">
        <h2 className="mb-4 text-lg font-bold text-[var(--text-primary)]">
          {t.admin.media.uploadTitle}
        </h2>
        <form onSubmit={handleUpload} className="space-y-4">
          <FileUpload
            selected={selectedFile}
            onSelect={setSelectedFile}
            onValidationError={(msg) => notify(msg, 'error')}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <FieldWrapper label={t.admin.media.folder}>
              <Select
                value={folder}
                onChange={(e) => setFolder(e.target.value as MediaFolder)}
              >
                <option value="universities">{t.admin.media.folders.universities}</option>
                <option value="programs">{t.admin.media.folders.programs}</option>
                <option value="services">{t.admin.media.folders.services}</option>
                <option value="articles">{t.admin.media.folders.articles}</option>
                <option value="general">{t.admin.media.folders.general}</option>
              </Select>
            </FieldWrapper>
            <FieldWrapper label={t.admin.media.altEn}>
              <Input
                dir="ltr"
                value={altTextEn}
                onChange={(e) => setAltTextEn(e.target.value)}
                placeholder={t.admin.media.altEnPlaceholder}
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.media.altAr}>
              <Input
                dir="rtl"
                value={altTextAr}
                onChange={(e) => setAltTextAr(e.target.value)}
                placeholder={t.admin.media.altArPlaceholder}
              />
            </FieldWrapper>
          </div>

          <div className="flex justify-end">
            <Button type="submit" variant="primary" disabled={!selectedFile} isLoading={uploading}>
              {t.admin.media.uploadSubmit}
            </Button>
          </div>
        </form>
      </Card>

      {loading ? (
        <CardGridSkeleton count={4} />
      ) : loadError ? (
        <ErrorState
          title={t.common.retry}
          description={loadError}
          retryLabel={t.common.retry}
          onRetry={() => setReloadKey((k) => k + 1)}
        />
      ) : assets.length === 0 ? (
        <EmptyState
          title={t.admin.media.emptyTitle}
          description={t.admin.media.emptyDesc}
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {assets.map((asset) => (
            <Card key={asset.id} className="flex flex-col overflow-hidden">
              <div className="relative aspect-[16/10] bg-[var(--bg-subtle)]">
                <img
                  src={asset.publicUrl}
                  alt={lang === 'ar' ? asset.altTextAr : asset.altTextEn}
                  className="h-full w-full object-cover"
                />
                <Badge tone="navy" className="absolute top-2.5 start-2.5">
                  {t.admin.media.folders[asset.folder]}
                </Badge>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p dir="ltr" className="truncate text-sm font-semibold text-[var(--text-primary)] text-start">
                  {asset.filename}
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {asset.mimeType} · {formatBytes(asset.sizeBytes, lang)}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopyUrl(asset)}
                    className="flex-1"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.admin.media.copyUrl}</span>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPreviewAsset(asset)}
                    aria-label={t.admin.media.inspectLabel}
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => setDeleteTarget(asset)}
                    aria-label={`${t.common.delete} ${asset.filename}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={previewAsset !== null}
        onClose={() => setPreviewAsset(null)}
        title={previewAsset?.filename ?? t.admin.media.previewTitle}
        size="lg"
      >
        {previewAsset ? (
          <div className="space-y-4 text-start">
            <img
              src={previewAsset.publicUrl}
              alt={lang === 'ar' ? previewAsset.altTextAr : previewAsset.altTextEn}
              className="max-h-[55vh] w-full rounded-xl bg-[var(--bg-subtle)] object-contain"
            />
            <dl className="grid grid-cols-1 gap-3 rounded-xl bg-[var(--bg-subtle)] p-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="text-[var(--text-muted)]">{t.admin.media.storagePath}</dt>
                <dd dir="ltr" className="font-mono font-semibold text-[var(--text-primary)] text-start">
                  {previewAsset.storagePath}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-muted)]">{t.admin.media.typeAndSize}</dt>
                <dd className="font-semibold text-[var(--text-primary)]">
                  {previewAsset.mimeType} · {formatBytes(previewAsset.sizeBytes, lang)}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-muted)]">{t.admin.media.altEn}</dt>
                <dd dir="ltr" className="font-medium text-[var(--text-primary)] text-start">
                  {previewAsset.altTextEn}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-muted)]">{t.admin.media.altAr}</dt>
                <dd dir="rtl" className="font-medium text-[var(--text-primary)]">
                  {previewAsset.altTextAr}
                </dd>
              </div>
            </dl>
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        isLoading={deleting}
        title={t.admin.common.deleteConfirmTitle}
        description={t.admin.common.deleteConfirmDesc.replace(
          '{name}',
          deleteTarget?.filename ?? ''
        )}
      />
    </div>
  )
}
