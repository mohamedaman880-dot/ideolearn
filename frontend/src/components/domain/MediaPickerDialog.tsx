import { Check } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { FileUpload, type SelectedUploadFile } from '@/components/ui/FileUpload'
import { FieldWrapper, Input, Select } from '@/components/ui/FormControls'
import { Modal } from '@/components/ui/Modal'
import { Tabs } from '@/components/ui/Tabs'
import { useLanguage } from '@/context/LanguageContext'
import { useToast } from '@/context/ToastContext'
import { ApiError } from '@/lib/api'
import { formatBytes } from '@/lib/utils'
import { adminService } from '@/services/adminService'
import type { MediaAsset, MediaFolder } from '@/types/domain'

interface MediaPickerDialogProps {
  open: boolean
  onClose: () => void
  onSelect: (assetUrl: string) => void
  selectedUrl?: string | null
  defaultFolder?: MediaFolder
}

export function MediaPickerDialog({
  open,
  onClose,
  onSelect,
  selectedUrl,
  defaultFolder = 'general',
}: MediaPickerDialogProps) {
  const { lang, t } = useLanguage()
  const { notify } = useToast()
  const [assets, setAssets] = useState<MediaAsset[]>([])
  const [loading, setLoading] = useState(false)
  const [tab, setTab] = useState('library')
  const [uploadFile, setUploadFile] = useState<SelectedUploadFile | null>(null)
  const [folder, setFolder] = useState<MediaFolder>(defaultFolder)
  const [altEn, setAltEn] = useState('')
  const [altAr, setAltAr] = useState('')
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    if (!open) return
    let active = true
    setLoading(true)
    adminService
      .listMedia()
      .then((list) => {
        if (active) setAssets(list)
      })
      .catch((err) => {
        if (active) {
          notify(err instanceof ApiError ? err.message : t.admin.common.errSaveFailed, 'error')
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [open, notify, t.admin.common.errSaveFailed])

  const handleUpload = async () => {
    if (!uploadFile) return
    setUploading(true)
    try {
      const created = await adminService.uploadMedia({
        file: uploadFile.file,
        folder,
        altTextEn: altEn,
        altTextAr: altAr,
        dataUrl: uploadFile.dataUrl,
      })
      setAssets((prev) => [created, ...prev])
      setUploadFile(null)
      setAltEn('')
      setAltAr('')
      notify(t.admin.media.addedToast, 'success')
      onSelect(created.publicUrl)
      onClose()
    } catch (err) {
      notify(err instanceof ApiError ? err.message : t.admin.common.errSaveFailed, 'error')
    } finally {
      setUploading(false)
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={t.admin.media.pickerTitle}
      description={t.admin.media.pickerDesc}
      size="xl"
    >
      <Tabs.Root value={tab} onValueChange={setTab} defaultValue="library">
        <Tabs.List className="mb-5">
          <Tabs.Trigger value="library">
            {t.admin.media.pickerLibraryTab.replace('{count}', String(assets.length))}
          </Tabs.Trigger>
          <Tabs.Trigger value="upload">{t.admin.media.pickerUploadTab}</Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="library">
          {loading ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="skeleton-pulse aspect-[4/3] rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {assets.map((asset) => {
                const isSelected = selectedUrl === asset.publicUrl
                return (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => {
                      onSelect(asset.publicUrl)
                      onClose()
                    }}
                    className="group relative flex flex-col overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] text-start transition-all hover:border-[var(--brand-navy)] dark:hover:border-[var(--brand-gold)] cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-subtle)]">
                      <img
                        src={asset.publicUrl}
                        alt={lang === 'ar' ? asset.altTextAr : asset.altTextEn}
                        className="h-full w-full object-cover"
                      />
                      {isSelected ? (
                        <span className="absolute top-2 end-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--brand-gold)] text-[var(--text-on-gold)] shadow-xs">
                          <Check className="h-4 w-4" aria-hidden="true" />
                        </span>
                      ) : null}
                    </div>
                    <div className="p-2.5">
                      <p dir="ltr" className="truncate text-xs font-semibold text-[var(--text-primary)] text-start">
                        {asset.filename}
                      </p>
                      <p className="text-[11px] text-[var(--text-muted)]">
                        {t.admin.media.folders[asset.folder]} · {formatBytes(asset.sizeBytes, lang)}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </Tabs.Content>

        <Tabs.Content value="upload">
          <div className="space-y-4">
            <FileUpload
              selected={uploadFile}
              onSelect={setUploadFile}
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
                  value={altEn}
                  onChange={(e) => setAltEn(e.target.value)}
                  placeholder={t.admin.media.altEnPlaceholder}
                />
              </FieldWrapper>
              <FieldWrapper label={t.admin.media.altAr}>
                <Input
                  dir="rtl"
                  value={altAr}
                  onChange={(e) => setAltAr(e.target.value)}
                  placeholder={t.admin.media.altArPlaceholder}
                />
              </FieldWrapper>
            </div>
            <div className="flex justify-end">
              <Button
                variant="primary"
                disabled={!uploadFile}
                isLoading={uploading}
                onClick={handleUpload}
              >
                {t.admin.media.pickerUploadBtn}
              </Button>
            </div>
          </div>
        </Tabs.Content>
      </Tabs.Root>
    </Modal>
  )
}
