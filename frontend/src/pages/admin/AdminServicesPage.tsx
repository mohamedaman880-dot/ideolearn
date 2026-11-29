import { Edit2, ImagePlus, Plus, Trash2 } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { PublishStatusBadge } from '@/components/domain/AdminBadges'
import { ListBuilderField } from '@/components/domain/ListBuilderField'
import { MediaPickerDialog } from '@/components/domain/MediaPickerDialog'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { FieldWrapper, Input, Select, Textarea } from '@/components/ui/FormControls'
import { Modal } from '@/components/ui/Modal'
import { EmptyState, TableSkeleton } from '@/components/ui/States'
import { Table } from '@/components/ui/Table'
import { useCms } from '@/context/CmsContext'
import { useLanguage } from '@/context/LanguageContext'
import { useToast } from '@/context/ToastContext'
import { slugify } from '@/lib/utils'
import { adminService } from '@/services/adminService'
import type { PublishStatus, Service } from '@/types/domain'

type ServiceFormState = Omit<Service, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }

function createEmptyService(nextOrder = 1): ServiceFormState {
  return {
    slug: '',
    titleEn: '',
    titleAr: '',
    shortDescEn: '',
    shortDescAr: '',
    descriptionEn: '',
    descriptionAr: '',
    featuresEn: [],
    featuresAr: [],
    imageUrl: null,
    whatsappMessageEn: 'Hello IdeoLearn, I would like information about this student service.',
    whatsappMessageAr: 'مرحباً ايديو ليرن، أرغب في معرفة تفاصيل هذه الخدمة الطلابية.',
    displayOrder: nextOrder,
    isFeatured: false,
    status: 'DRAFT',
    internalFeeNote: '',
  }
}

export function AdminServicesPage() {
  const { dbRevision } = useCms()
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
    adminService
      .listServices()
      .then((list) => {
        if (active) setServices(list)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [dbRevision])

  const openCreate = () => {
    setForm(createEmptyService(services.length + 1))
    setErrors({})
    setModalOpen(true)
  }

  const openEdit = (srv: Service) => {
    setForm({ ...srv, internalFeeNote: srv.internalFeeNote ?? '' })
    setErrors({})
    setModalOpen(true)
  }

  const handleSave = async (e: FormEvent) => {
    e.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (!form.titleEn.trim()) nextErrors.titleEn = t.admin.common.errTitleEn
    if (!form.titleAr.trim()) nextErrors.titleAr = t.admin.common.errTitleAr
    if (!form.slug.trim()) nextErrors.slug = t.admin.common.errSlug
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      notify(t.admin.common.validationError, 'error')
      return
    }

    setSaving(true)
    try {
      await adminService.saveService({
        ...form,
        slug: slugify(form.slug),
        descriptionEn: form.descriptionEn.trim() || form.shortDescEn.trim(),
        descriptionAr: form.descriptionAr.trim() || form.shortDescAr.trim(),
        internalFeeNote: form.internalFeeNote?.trim() || null,
      })
      notify(form.id ? t.admin.common.savedToast : t.admin.common.createdToast, 'success')
      setModalOpen(false)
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
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="space-y-6 text-start">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Alert tone="info" className="flex-1">
          {t.admin.services.cmsOnlyAlert}
        </Alert>
        <Button variant="primary" size="md" onClick={openCreate}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{t.admin.common.addNew}</span>
        </Button>
      </div>

      {loading ? (
        <TableSkeleton rows={5} />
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
                onChange={(e) => {
                  const val = e.target.value
                  setForm((prev) => ({
                    ...prev,
                    titleEn: val,
                    slug: prev.id || prev.slug ? prev.slug : slugify(val),
                  }))
                }}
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
            <FieldWrapper label={t.admin.services.slug} error={errors.slug} required>
              <Input
                dir="ltr"
                value={form.slug}
                onChange={(e) => setForm((prev) => ({ ...prev, slug: e.target.value }))}
              />
            </FieldWrapper>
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FieldWrapper label={t.admin.services.shortDescEn}>
              <Textarea
                dir="ltr"
                rows={2}
                value={form.shortDescEn}
                onChange={(e) => setForm((prev) => ({ ...prev, shortDescEn: e.target.value }))}
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.services.shortDescAr}>
              <Textarea
                dir="rtl"
                rows={2}
                value={form.shortDescAr}
                onChange={(e) => setForm((prev) => ({ ...prev, shortDescAr: e.target.value }))}
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.services.fullDescEn}>
              <Textarea
                dir="ltr"
                rows={3}
                value={form.descriptionEn}
                onChange={(e) => setForm((prev) => ({ ...prev, descriptionEn: e.target.value }))}
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.services.fullDescAr}>
              <Textarea
                dir="rtl"
                rows={3}
                value={form.descriptionAr}
                onChange={(e) => setForm((prev) => ({ ...prev, descriptionAr: e.target.value }))}
              />
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <ListBuilderField
              label={t.admin.services.featuresEn}
              dir="ltr"
              items={form.featuresEn}
              onChange={(next) => setForm((prev) => ({ ...prev, featuresEn: next }))}
            />
            <ListBuilderField
              label={t.admin.services.featuresAr}
              dir="rtl"
              items={form.featuresAr}
              onChange={(next) => setForm((prev) => ({ ...prev, featuresAr: next }))}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FieldWrapper label={t.admin.services.whatsappEn}>
              <Input
                dir="ltr"
                value={form.whatsappMessageEn}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, whatsappMessageEn: e.target.value }))
                }
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.services.whatsappAr}>
              <Input
                dir="rtl"
                value={form.whatsappMessageAr}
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
              <div className="flex items-center gap-3">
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
              </div>
            </div>
            <FieldWrapper
              label={t.admin.services.internalNote}
              hint={t.admin.services.internalNoteHint}
            >
              <Input
                value={form.internalFeeNote ?? ''}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, internalFeeNote: e.target.value }))
                }
              />
            </FieldWrapper>
          </div>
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
