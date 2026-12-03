import { Edit2, ImagePlus, Plus, Star, Trash2, X } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PublishStatusBadge } from '@/components/domain/AdminBadges'
import { ListBuilderField } from '@/components/domain/ListBuilderField'
import { MediaPickerDialog } from '@/components/domain/MediaPickerDialog'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import {
  FieldWrapper,
  Input,
  SearchField,
  Select,
  SwitchToggle,
  Textarea,
} from '@/components/ui/FormControls'
import { Modal } from '@/components/ui/Modal'
import { EmptyState, ErrorState, TableSkeleton } from '@/components/ui/States'
import { Table } from '@/components/ui/Table'
import { useLanguage } from '@/context/LanguageContext'
import { useToast } from '@/context/ToastContext'
import { ApiError } from '@/lib/api'
import { localizeCity, slugify } from '@/lib/utils'
import { adminService } from '@/services/adminService'
import type { PublishStatus, University } from '@/types/domain'

type UniversityFormState = Omit<University, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }

function createEmptyUniversity(): UniversityFormState {
  return {
    slug: '',
    nameEn: '',
    nameAr: '',
    shortDescEn: '',
    shortDescAr: '',
    fullDescEn: '',
    fullDescAr: '',
    city: 'Kigali',
    country: 'Rwanda',
    officialWebsiteUrl: '',
    logoUrl: null,
    coverImageUrl: null,
    galleryUrls: [],
    facultiesEn: [],
    facultiesAr: [],
    generalAdmissionEn: '',
    generalAdmissionAr: '',
    referenceLinks: [],
    isFeatured: false,
    status: 'DRAFT',
  }
}

export function AdminUniversitiesPage() {
  const { lang, pick, t } = useLanguage()
  const { notify } = useToast()
  const [searchParams, setSearchParams] = useSearchParams()

  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<PublishStatus | 'ALL'>('ALL')
  const [reloadKey, setReloadKey] = useState(0)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [items, setItems] = useState<University[]>([])

  const [modalOpen, setModalOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState<UniversityFormState>(createEmptyUniversity)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const [mediaTarget, setMediaTarget] = useState<'logo' | 'gallery' | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<University | null>(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    let active = true
    setLoading(true)
    setLoadError(null)
    adminService
      .listUniversities({ q: query, status: statusFilter })
      .then((list) => {
        if (active) setItems(list)
      })
      .catch(() => {
        if (active) setLoadError(t.universities.errorDesc)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [query, statusFilter, reloadKey, t.universities.errorDesc])

  useEffect(() => {
    if (searchParams.get('new') === '1') {
      setForm(createEmptyUniversity())
      setErrors({})
      setModalOpen(true)
      setSearchParams({}, { replace: true })
    }
  }, [searchParams, setSearchParams])

  const openCreate = () => {
    setForm(createEmptyUniversity())
    setErrors({})
    setModalOpen(true)
  }

  const openEdit = (u: University) => {
    setForm({
      ...u,
      officialWebsiteUrl: u.officialWebsiteUrl ?? '',
      generalAdmissionEn: u.generalAdmissionEn ?? '',
      generalAdmissionAr: u.generalAdmissionAr ?? '',
    })
    setErrors({})
    setModalOpen(true)
  }

  const handleSave = async (e: FormEvent) => {
    e.preventDefault()
    const nextErrors: Record<string, string> = {}
    const effectiveFullEn = form.fullDescEn.trim() || form.shortDescEn.trim()
    const effectiveFullAr = form.fullDescAr.trim() || form.shortDescAr.trim()

    if (form.nameEn.trim().length < 2) nextErrors.nameEn = t.admin.common.errNameEn
    if (form.nameAr.trim().length < 2) nextErrors.nameAr = t.admin.common.errNameAr
    if (form.slug.trim().length < 2 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug.trim())) {
      nextErrors.slug = t.admin.common.errSlug
    }
    if (form.city.trim().length < 2) nextErrors.city = t.admin.common.errCity
    if (form.shortDescEn.trim().length < 5) nextErrors.shortDescEn = t.admin.common.errShortDescEn
    if (form.shortDescAr.trim().length < 5) nextErrors.shortDescAr = t.admin.common.errShortDescAr
    if (effectiveFullEn.length < 10) nextErrors.fullDescEn = t.admin.common.errFullDescEn
    if (effectiveFullAr.length < 10) nextErrors.fullDescAr = t.admin.common.errFullDescAr

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      notify(t.admin.common.validationError, 'error')
      return
    }

    setSaving(true)
    try {
      await adminService.saveUniversity({
        ...form,
        slug: form.slug.trim().toLowerCase(),
        officialWebsiteUrl: form.officialWebsiteUrl?.trim() || null,
        fullDescEn: effectiveFullEn,
        fullDescAr: effectiveFullAr,
        generalAdmissionEn: form.generalAdmissionEn?.trim() || null,
        generalAdmissionAr: form.generalAdmissionAr?.trim() || null,
      })
      notify(form.id ? t.admin.common.savedToast : t.admin.common.createdToast, 'success')
      setModalOpen(false)
      setReloadKey((k) => k + 1)
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.status === 409 || err.code === 'DUPLICATE_RECORD') {
          setErrors((prev) => ({ ...prev, slug: t.admin.common.errDuplicateSlug }))
          notify(t.admin.common.errDuplicateSlug, 'error')
        } else {
          notify(err.message || t.admin.common.errSaveFailed, 'error')
        }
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
      await adminService.deleteUniversity(deleteTarget.id)
      notify(t.admin.common.deletedToast, 'success')
      setDeleteTarget(null)
      setReloadKey((k) => k + 1)
    } catch (err) {
      const isConstraintError =
        (err instanceof ApiError &&
          (err.status === 409 || err.code === 'RELATION_CONSTRAINT')) ||
        (err instanceof Error && err.message.includes('programs reference it'))
      notify(
        isConstraintError
          ? t.admin.common.errUniversityHasPrograms
          : err instanceof ApiError
            ? err.message
            : t.admin.common.errDeleteFailed,
        'error'
      )
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="space-y-6 text-start">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <SearchField
            value={query}
            onChange={setQuery}
            placeholder={t.admin.common.searchPlaceholder}
            className="w-full sm:w-72"
          />
          <Select
            aria-label={t.admin.common.status}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as PublishStatus | 'ALL')}
            className="w-full sm:w-44"
          >
            <option value="ALL">{t.admin.common.allStatuses}</option>
            <option value="PUBLISHED">{t.common.published}</option>
            <option value="DRAFT">{t.common.draft}</option>
          </Select>
        </div>
        <Button variant="primary" size="md" onClick={openCreate}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{t.admin.dashboard.newUniversity}</span>
        </Button>
      </div>

      {loading ? (
        <TableSkeleton rows={5} />
      ) : loadError ? (
        <ErrorState
          title={t.universities.errorTitle}
          description={loadError}
          retryLabel={t.common.retry}
          onRetry={() => setReloadKey((k) => k + 1)}
        />
      ) : items.length === 0 ? (
        <EmptyState
          title={t.universities.emptyTitle}
          description={t.universities.emptyDesc}
          action={
            <Button variant="primary" size="sm" onClick={openCreate}>
              {t.admin.dashboard.newUniversity}
            </Button>
          }
        />
      ) : (
        <Table.Root>
          <Table.Header>
            <Table.Row>
              <Table.Head>{t.admin.common.logoCol}</Table.Head>
              <Table.Head>{t.admin.common.nameCol}</Table.Head>
              <Table.Head>{t.admin.common.slug}</Table.Head>
              <Table.Head>{t.universities.cityFilter}</Table.Head>
              <Table.Head>{t.admin.common.featured}</Table.Head>
              <Table.Head>{t.admin.common.status}</Table.Head>
              <Table.Head>{t.admin.common.actions}</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {items.map((u) => (
              <Table.Row key={u.id}>
                <Table.Cell>
                  <div className="h-10 w-10 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-white p-1">
                    {u.logoUrl ? (
                      <img src={u.logoUrl} alt="" className="h-full w-full object-contain" />
                    ) : null}
                  </div>
                </Table.Cell>
                <Table.Cell>
                  <p className="font-semibold text-[var(--text-primary)]">{pick(u.nameEn, u.nameAr)}</p>
                  <p dir={lang === 'ar' ? 'ltr' : 'rtl'} className="text-xs text-[var(--text-muted)] text-start">
                    {lang === 'ar' ? u.nameEn : u.nameAr}
                  </p>
                </Table.Cell>
                <Table.Cell dir="ltr" className="font-mono text-xs text-[var(--text-muted)] text-start">
                  {u.slug}
                </Table.Cell>
                <Table.Cell>{localizeCity(u.city, lang)}</Table.Cell>
                <Table.Cell>
                  {u.isFeatured ? (
                    <Badge tone="gold">
                      <Star className="h-3 w-3" aria-hidden="true" />
                      {t.common.featured}
                    </Badge>
                  ) : (
                    <span className="text-xs text-[var(--text-muted)]">—</span>
                  )}
                </Table.Cell>
                <Table.Cell>
                  <PublishStatusBadge status={u.status} />
                </Table.Cell>
                <Table.Cell>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => openEdit(u)}>
                      <Edit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.common.edit}</span>
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      aria-label={`${t.common.delete} ${pick(u.nameEn, u.nameAr)}`}
                      onClick={() => setDeleteTarget(u)}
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
            ? t.admin.universities.editTitle.replace('{name}', pick(form.nameEn, form.nameAr))
            : t.admin.dashboard.newUniversity
        }
        size="xl"
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              {t.common.cancel}
            </Button>
            <Button type="submit" form="uni-form" variant="primary" isLoading={saving}>
              {t.common.save}
            </Button>
          </>
        }
      >
        <form id="uni-form" onSubmit={handleSave} className="space-y-6 text-start">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FieldWrapper label={t.admin.universities.nameEn} error={errors.nameEn} required>
              <Input
                dir="ltr"
                value={form.nameEn}
                hasError={Boolean(errors.nameEn)}
                onChange={(e) => {
                  const val = e.target.value
                  setForm((prev) => ({
                    ...prev,
                    nameEn: val,
                    slug: prev.id || prev.slug ? prev.slug : slugify(val),
                  }))
                }}
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.universities.nameAr} error={errors.nameAr} required>
              <Input
                dir="rtl"
                value={form.nameAr}
                hasError={Boolean(errors.nameAr)}
                onChange={(e) => setForm((prev) => ({ ...prev, nameAr: e.target.value }))}
              />
            </FieldWrapper>
            <FieldWrapper
              label={t.admin.universities.slug}
              hint={t.admin.common.slugHelp}
              error={errors.slug}
              required
            >
              <Input
                dir="ltr"
                value={form.slug}
                hasError={Boolean(errors.slug)}
                onChange={(e) => setForm((prev) => ({ ...prev, slug: e.target.value }))}
                placeholder="example-university-slug"
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.universities.website}>
              <Input
                dir="ltr"
                value={form.officialWebsiteUrl ?? ''}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, officialWebsiteUrl: e.target.value }))
                }
                placeholder="https://example.edu"
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.universities.city} error={errors.city} required>
              <Input
                value={form.city}
                hasError={Boolean(errors.city)}
                onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.universities.country} required>
              <Input
                value={form.country}
                onChange={(e) => setForm((prev) => ({ ...prev, country: e.target.value }))}
              />
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FieldWrapper
              label={t.admin.universities.shortDescEn}
              error={errors.shortDescEn}
              required
            >
              <Textarea
                dir="ltr"
                rows={3}
                value={form.shortDescEn}
                hasError={Boolean(errors.shortDescEn)}
                onChange={(e) => setForm((prev) => ({ ...prev, shortDescEn: e.target.value }))}
              />
            </FieldWrapper>
            <FieldWrapper
              label={t.admin.universities.shortDescAr}
              error={errors.shortDescAr}
              required
            >
              <Textarea
                dir="rtl"
                rows={3}
                value={form.shortDescAr}
                hasError={Boolean(errors.shortDescAr)}
                onChange={(e) => setForm((prev) => ({ ...prev, shortDescAr: e.target.value }))}
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.universities.fullDescEn} error={errors.fullDescEn} required>
              <Textarea
                dir="ltr"
                rows={4}
                value={form.fullDescEn}
                hasError={Boolean(errors.fullDescEn)}
                onChange={(e) => setForm((prev) => ({ ...prev, fullDescEn: e.target.value }))}
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.universities.fullDescAr} error={errors.fullDescAr} required>
              <Textarea
                dir="rtl"
                rows={4}
                value={form.fullDescAr}
                hasError={Boolean(errors.fullDescAr)}
                onChange={(e) => setForm((prev) => ({ ...prev, fullDescAr: e.target.value }))}
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.universities.generalAdmissionEn}>
              <Textarea
                dir="ltr"
                rows={3}
                value={form.generalAdmissionEn ?? ''}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, generalAdmissionEn: e.target.value }))
                }
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.universities.generalAdmissionAr}>
              <Textarea
                dir="rtl"
                rows={3}
                value={form.generalAdmissionAr ?? ''}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, generalAdmissionAr: e.target.value }))
                }
              />
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <ListBuilderField
              label={t.admin.universities.facultiesEn}
              dir="ltr"
              items={form.facultiesEn}
              onChange={(next) => setForm((prev) => ({ ...prev, facultiesEn: next }))}
              placeholder={t.admin.universities.facultyPlaceholderEn}
            />
            <ListBuilderField
              label={t.admin.universities.facultiesAr}
              dir="rtl"
              items={form.facultiesAr}
              onChange={(next) => setForm((prev) => ({ ...prev, facultiesAr: next }))}
              placeholder={t.admin.universities.facultyPlaceholderAr}
            />
          </div>

          <div className="space-y-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/40 p-4">
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              {t.admin.universities.mediaAssets}
            </h3>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[var(--text-secondary)]">
                {t.admin.universities.logoLabel}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {form.logoUrl ? (
                  <img
                    src={form.logoUrl}
                    alt=""
                    className="h-14 w-14 rounded-lg border border-[var(--border-default)] bg-white object-contain p-1"
                  />
                ) : null}
                <Button type="button" variant="outline" size="sm" onClick={() => setMediaTarget('logo')}>
                  <ImagePlus className="h-4 w-4" aria-hidden="true" />
                  <span>{t.admin.common.pickFromMedia}</span>
                </Button>
                {form.logoUrl ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setForm((prev) => ({ ...prev, logoUrl: null }))}
                  >
                    {t.admin.common.clearImage}
                  </Button>
                ) : null}
              </div>
            </div>

            <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-[var(--text-secondary)]">
                  {t.admin.universities.galleryLabel.replace('{count}', String(form.galleryUrls.length))}
                </p>
                <Button type="button" variant="outline" size="sm" onClick={() => setMediaTarget('gallery')}>
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.admin.universities.addGalleryImage}</span>
                </Button>
              </div>
              {form.galleryUrls.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {form.galleryUrls.map((url, idx) => (
                    <div key={`${url}-${idx}`} className="relative">
                      <img
                        src={url}
                        alt=""
                        className="h-16 w-24 rounded-lg border border-[var(--border-default)] object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            galleryUrls: prev.galleryUrls.filter((_, i) => i !== idx),
                          }))
                        }
                        aria-label={t.admin.universities.removeGalleryPhoto}
                        className="absolute -top-1.5 -end-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--status-danger-text)] text-white"
                      >
                        <X className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SwitchToggle
              label={t.admin.universities.featuredLabel}
              description={t.admin.universities.featuredDesc}
              checked={form.isFeatured}
              onChange={(checked) => setForm((prev) => ({ ...prev, isFeatured: checked }))}
            />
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
        </form>
      </Modal>

      <MediaPickerDialog
        open={mediaTarget !== null}
        onClose={() => setMediaTarget(null)}
        defaultFolder="universities"
        selectedUrl={mediaTarget === 'logo' ? form.logoUrl : null}
        onSelect={(url) => {
          if (mediaTarget === 'logo') {
            setForm((prev) => ({ ...prev, logoUrl: url }))
          } else if (mediaTarget === 'gallery') {
            setForm((prev) => ({
              ...prev,
              galleryUrls: prev.galleryUrls.includes(url)
                ? prev.galleryUrls
                : [...prev.galleryUrls, url],
            }))
          }
        }}
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        isLoading={deleting}
        title={t.admin.common.deleteConfirmTitle}
        description={t.admin.common.deleteConfirmDesc.replace(
          '{name}',
          deleteTarget ? pick(deleteTarget.nameEn, deleteTarget.nameAr) : ''
        )}
      />
    </div>
  )
}
