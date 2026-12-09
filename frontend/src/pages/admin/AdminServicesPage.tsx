import { Edit2, ImagePlus, Plus, Trash2 } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { PublishStatusBadge } from '@/components/domain/AdminBadges'
import { MediaPickerDialog } from '@/components/domain/MediaPickerDialog'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { FieldWrapper, Input, Select, SwitchToggle, Textarea } from '@/components/ui/FormControls'
import { Modal } from '@/components/ui/Modal'
import { EmptyState, ErrorState, TableSkeleton } from '@/components/ui/States'
import { Table } from '@/components/ui/Table'
import { useLanguage } from '@/context/LanguageContext'
import { useToast } from '@/context/ToastContext'
import { ApiError } from '@/lib/api'
import { adminService } from '@/services/adminService'
import { extractValidationFeedback, isValidBackendUrl } from '@/services/catalogMappers'
import type { PublishStatus, Service } from '@/types/domain'

type ServiceFormState = Omit<Service, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }

function createEmptyService(nextOrder = 1): ServiceFormState {
  return {
    titleEn: '',
    titleAr: '',
    descriptionEn: '',
    descriptionAr: '',
    imageUrl: null,
    whatsappMessageEn: 'Hello IdeoLearn, I would like information about this student service.',
    whatsappMessageAr: 'مرحباً ايديو ليرن، أرغب في معرفة تفاصيل هذه الخدمة الطلابية.',
    displayOrder: nextOrder,
    isFeatured: false,
    status: 'DRAFT',
  }
}

export function AdminServicesPage() {
  const [reloadKey, setReloadKey] = useState(0)
  const [loadError, setLoadError] = useState<string | null>(null)

  const { lang, pick, t } = useLanguage()
  const { notify } = useToast()

  const [loading, setLoading] = useState(true)
  const [services, setServices] = useState<Service[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState<ServiceFormState>(() => createEmptyService(1))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [mediaOpen, setMediaOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Service | null>(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    let active = true
    setLoading(true)
    setLoadError(null)
    adminService
      .listServices()
      .then((list) => {
        if (active) setServices(list)
      })
      .catch((err) => {
        if (active) setLoadError(err instanceof Error ? err.message : t.admin.common.errSaveFailed)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [reloadKey, t.admin.common.errSaveFailed])

  const openCreate = () => {
    setForm(createEmptyService(services.length + 1))
    setErrors({})
    setModalOpen(true)
  }

  const openEdit = (srv: Service) => {
    setForm({ ...srv })
    setErrors({})
    setModalOpen(true)
  }

  const handleSave = async (e: FormEvent) => {
    e.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (form.titleEn.trim().length < 2) nextErrors.titleEn = t.admin.common.errTitleEn
    if (form.titleAr.trim().length < 2) nextErrors.titleAr = t.admin.common.errTitleAr
    if (form.descriptionEn.trim().length < 5) nextErrors.descriptionEn = t.admin.common.errShortDescEn
    if (form.descriptionAr.trim().length < 5) nextErrors.descriptionAr = t.admin.common.errShortDescAr
    if (form.whatsappMessageEn.trim().length < 2) {
      nextErrors.whatsappMessageEn = t.admin.common.errWhatsappEn
    }
    if (form.whatsappMessageAr.trim().length < 2) {
      nextErrors.whatsappMessageAr = t.admin.common.errWhatsappAr
    }
    if (form.imageUrl && !isValidBackendUrl(form.imageUrl)) {
      nextErrors.imageUrl = t.admin.common.errMockMediaUrl
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      notify(t.admin.common.validationError, 'error')
      return
    }

    setSaving(true)
    try {
      await adminService.saveService({
        ...form,
        titleEn: form.titleEn.trim(),
        titleAr: form.titleAr.trim(),
        descriptionEn: form.descriptionEn.trim(),
        descriptionAr: form.descriptionAr.trim(),
        whatsappMessageEn: form.whatsappMessageEn.trim(),
        whatsappMessageAr: form.whatsappMessageAr.trim(),
        imageUrl: form.imageUrl?.trim() || null,
      })
      notify(form.id ? t.admin.common.savedToast : t.admin.common.createdToast, 'success')
      setModalOpen(false)
      setReloadKey((k) => k + 1)
    } catch (err) {
      if (err instanceof ApiError) {
        const { fieldErrors, summary } = extractValidationFeedback(err)
        if (Object.keys(fieldErrors).length > 0) {
          setErrors((prev) => ({ ...prev, ...fieldErrors }))
        }
        notify(summary || t.admin.common.errSaveFailed, 'error')
      } else {
        notify(t.admin.common.errSaveFailed, 'error')
      }
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await adminService.deleteService(deleteTarget.id)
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
    <div className="space-y-6 text-start">
      <div className="flex justify-end">
        <Button variant="primary" size="md" onClick={openCreate}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{t.admin.common.addNew}</span>
        </Button>
      </div>

      {loading ? (
        <TableSkeleton rows={5} />
      ) : loadError ? (
        <ErrorState
          title={t.common.retry}
          description={loadError}
          retryLabel={t.common.retry}
          onRetry={() => setReloadKey((k) => k + 1)}
        />
      ) : services.length === 0 ? (
        <EmptyState
          title={t.services.emptyTitle}
          description={t.services.emptyDesc}
          action={
            <Button variant="primary" size="sm" onClick={openCreate}>
              {t.admin.common.addNew}
            </Button>
          }
        />
      ) : (
        <Table.Root>
          <Table.Header>
            <Table.Row>
              <Table.Head>{t.admin.common.titleCol}</Table.Head>
              <Table.Head>{t.admin.common.sortOrderCol}</Table.Head>
              <Table.Head>{t.admin.common.featured}</Table.Head>
              <Table.Head>{t.admin.common.status}</Table.Head>
              <Table.Head>{t.admin.common.actions}</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {services.map((srv) => (
              <Table.Row key={srv.id}>
                <Table.Cell>
                  <p className="font-semibold text-[var(--text-primary)]">{pick(srv.titleEn, srv.titleAr)}</p>
                  <p dir={lang === 'ar' ? 'ltr' : 'rtl'} className="text-xs text-[var(--text-muted)] text-start">
                    {lang === 'ar' ? srv.titleEn : srv.titleAr}
                  </p>
                </Table.Cell>
                <Table.Cell className="font-numeric font-bold">{srv.displayOrder}</Table.Cell>
                <Table.Cell>
                  {srv.isFeatured ? (
                    <Badge tone="gold">{t.common.featured}</Badge>
                  ) : (
                    <span className="text-xs text-[var(--text-muted)]">—</span>
                  )}
                </Table.Cell>
                <Table.Cell>
                  <PublishStatusBadge status={srv.status} />
                </Table.Cell>
                <Table.Cell>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => openEdit(srv)}>
                      <Edit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.common.edit}</span>
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      aria-label={`${t.common.delete} ${pick(srv.titleEn, srv.titleAr)}`}
                      onClick={() => setDeleteTarget(srv)}
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={
          form.id
            ? t.admin.services.editTitle.replace('{name}', pick(form.titleEn, form.titleAr))
            : t.admin.services.addTitle
        }
        size="xl"
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              {t.common.cancel}
            </Button>
            <Button type="submit" form="srv-form" variant="primary" isLoading={saving}>
              {t.common.save}
            </Button>
          </>
        }
      >
        <form id="srv-form" onSubmit={handleSave} className="space-y-5 text-start">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FieldWrapper label={t.admin.services.titleEn} error={errors.titleEn} required>
              <Input
                dir="ltr"
                value={form.titleEn}
                hasError={Boolean(errors.titleEn)}
                onChange={(e) => setForm((prev) => ({ ...prev, titleEn: e.target.value }))}
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.services.titleAr} error={errors.titleAr} required>
              <Input
                dir="rtl"
                value={form.titleAr}
                hasError={Boolean(errors.titleAr)}
                onChange={(e) => setForm((prev) => ({ ...prev, titleAr: e.target.value }))}
              />
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FieldWrapper label={t.admin.services.fullDescEn} error={errors.descriptionEn} required>
              <Textarea
                dir="ltr"
                rows={4}
                value={form.descriptionEn}
                hasError={Boolean(errors.descriptionEn)}
                onChange={(e) => setForm((prev) => ({ ...prev, descriptionEn: e.target.value }))}
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.services.fullDescAr} error={errors.descriptionAr} required>
              <Textarea
                dir="rtl"
                rows={4}
                value={form.descriptionAr}
                hasError={Boolean(errors.descriptionAr)}
                onChange={(e) => setForm((prev) => ({ ...prev, descriptionAr: e.target.value }))}
              />
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FieldWrapper label={t.admin.services.whatsappEn} error={errors.whatsappMessageEn} required>
              <Input
                dir="ltr"
                value={form.whatsappMessageEn}
                hasError={Boolean(errors.whatsappMessageEn)}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, whatsappMessageEn: e.target.value }))
                }
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.services.whatsappAr} error={errors.whatsappMessageAr} required>
              <Input
                dir="rtl"
                value={form.whatsappMessageAr}
                hasError={Boolean(errors.whatsappMessageAr)}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, whatsappMessageAr: e.target.value }))
                }
              />
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <span className="text-sm font-semibold text-[var(--text-primary)]">
                {t.admin.services.serviceImage}
              </span>
              <div className="flex flex-wrap items-center gap-3">
                {form.imageUrl ? (
                  <img
                    src={form.imageUrl}
                    alt=""
                    className="h-14 w-24 rounded-lg border border-[var(--border-default)] object-cover"
                  />
                ) : null}
                <Button type="button" variant="outline" size="sm" onClick={() => setMediaOpen(true)}>
                  <ImagePlus className="h-4 w-4" aria-hidden="true" />
                  <span>{t.admin.common.pickFromMedia}</span>
                </Button>
                {form.imageUrl ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setForm((prev) => ({ ...prev, imageUrl: null }))}
                  >
                    {t.admin.common.clearImage}
                  </Button>
                ) : null}
              </div>
              {errors.imageUrl ? (
                <p className="text-xs font-medium text-[var(--status-danger-text)]">
                  {errors.imageUrl}
                </p>
              ) : null}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <FieldWrapper label={t.admin.services.sortOrder}>
                <Input
                  dir="ltr"
                  type="number"
                  value={form.displayOrder}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, displayOrder: Number(e.target.value) || 0 }))
                  }
                />
              </FieldWrapper>
              <FieldWrapper label={t.admin.common.status}>
                <Select
                  value={form.status}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, status: e.target.value as PublishStatus }))
                  }
                >
                  <option value="DRAFT">{t.common.draft}</option>
                  <option value="PUBLISHED">{t.common.published}</option>
                </Select>
              </FieldWrapper>
            </div>
          </div>

          <SwitchToggle
            label={t.admin.common.featured}
            checked={form.isFeatured}
            onChange={(checked) => setForm((prev) => ({ ...prev, isFeatured: checked }))}
          />
        </form>
      </Modal>

      <MediaPickerDialog
        open={mediaOpen}
        onClose={() => setMediaOpen(false)}
        defaultFolder="services"
        selectedUrl={form.imageUrl}
        onSelect={(url) => setForm((prev) => ({ ...prev, imageUrl: url }))}
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        isLoading={deleting}
        title={t.admin.common.deleteConfirmTitle}
        description={t.admin.common.deleteConfirmDesc.replace(
          '{name}',
          deleteTarget ? pick(deleteTarget.titleEn, deleteTarget.titleAr) : ''
        )}
      />
    </div>
  )
}
