import { Edit2, Plus, Trash2 } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PublishStatusBadge } from '@/components/domain/AdminBadges'
import { ListBuilderField } from '@/components/domain/ListBuilderField'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import {
  FieldWrapper,
  Input,
  SearchField,
  Select,
  Textarea,
} from '@/components/ui/FormControls'
import { Modal } from '@/components/ui/Modal'
import { EmptyState, ErrorState, TableSkeleton } from '@/components/ui/States'
import { Table } from '@/components/ui/Table'
import { useLanguage } from '@/context/LanguageContext'
import { useToast } from '@/context/ToastContext'
import { ApiError } from '@/lib/api'
import { formatCurrency, slugify } from '@/lib/utils'
import { adminService } from '@/services/adminService'
import type {
  Program,
  ProgramWithUniversity,
  PublishStatus,
  University,
} from '@/types/domain'

type ProgramFormState = Omit<Program, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }

function createEmptyProgram(defaultUniversityId = ''): ProgramFormState {
  return {
    universityId: defaultUniversityId,
    slug: '',
    nameEn: '',
    nameAr: '',
    descriptionEn: '',
    descriptionAr: '',
    facultyEn: '',
    facultyAr: '',
    durationYears: 4,
    annualTuition: null,
    totalTuition: null,
    currency: 'USD',
    admissionRequirementsEn: [],
    admissionRequirementsAr: [],
    requiredDocumentsEn: [],
    requiredDocumentsAr: [],
    additionalInfoEn: '',
    additionalInfoAr: '',
    appOpenDate: null,
    appCloseDate: null,
    status: 'DRAFT',
  }
}

export function AdminProgramsPage() {
  const { lang, pick, t } = useLanguage()
  const { notify } = useToast()
  const [searchParams, setSearchParams] = useSearchParams()

  const [query, setQuery] = useState('')
  const [universityFilter, setUniversityFilter] = useState('ALL')
  const [statusFilter, setStatusFilter] = useState<PublishStatus | 'ALL'>('ALL')
  const [reloadKey, setReloadKey] = useState(0)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [items, setItems] = useState<ProgramWithUniversity[]>([])
  const [universities, setUniversities] = useState<University[]>([])

  const [modalOpen, setModalOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState<ProgramFormState>(() => createEmptyProgram())
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [deleteTarget, setDeleteTarget] = useState<ProgramWithUniversity | null>(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    adminService
      .listUniversities()
      .then(setUniversities)
      .catch(() => {
        // Handled cleanly if university dropdown cannot load
      })
  }, [reloadKey])

  useEffect(() => {
    let active = true
    setLoading(true)
    setLoadError(null)
    adminService
      .listPrograms({ q: query, universityId: universityFilter, status: statusFilter })
      .then((list) => {
        if (active) setItems(list)
      })
      .catch(() => {
        if (active) setLoadError(t.programs.errorDesc)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [query, universityFilter, statusFilter, reloadKey, t.programs.errorDesc])

  useEffect(() => {
    if (searchParams.get('new') === '1') {
      setForm(createEmptyProgram(universities[0]?.id ?? ''))
      setErrors({})
      setModalOpen(true)
      setSearchParams({}, { replace: true })
    }
  }, [searchParams, setSearchParams, universities])

  useEffect(() => {
    if (modalOpen && !form.id && !form.universityId && universities.length > 0) {
      setForm((prev) => ({ ...prev, universityId: universities[0].id }))
    }
  }, [modalOpen, form.id, form.universityId, universities])

  const openCreate = () => {
    setForm(createEmptyProgram(universities[0]?.id ?? ''))
    setErrors({})
    setModalOpen(true)
  }

  const openEdit = (p: ProgramWithUniversity) => {
    const { university: _uni, ...rest } = p
    void _uni
    setForm({
      ...rest,
      additionalInfoEn: rest.additionalInfoEn ?? '',
      additionalInfoAr: rest.additionalInfoAr ?? '',
    })
    setErrors({})
    setModalOpen(true)
  }

  const handleSave = async (e: FormEvent) => {
    e.preventDefault()
    const nextErrors: Record<string, string> = {}
    const reqEnText = form.admissionRequirementsEn.map((s) => s.trim()).filter(Boolean).join('\n')
    const reqArText = form.admissionRequirementsAr.map((s) => s.trim()).filter(Boolean).join('\n')
    const docsEnText = form.requiredDocumentsEn.map((s) => s.trim()).filter(Boolean).join('\n')
    const docsArText = form.requiredDocumentsAr.map((s) => s.trim()).filter(Boolean).join('\n')

    if (!form.universityId) nextErrors.universityId = t.admin.common.errSelectUni
    if (form.nameEn.trim().length < 2) nextErrors.nameEn = t.admin.common.errTitleEn
    if (form.nameAr.trim().length < 2) nextErrors.nameAr = t.admin.common.errTitleAr
    if (form.slug.trim().length < 2 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug.trim())) {
      nextErrors.slug = t.admin.common.errSlug
    }
    if (form.facultyEn.trim().length < 2) nextErrors.facultyEn = t.admin.common.errFacultyEn
    if (form.facultyAr.trim().length < 2) nextErrors.facultyAr = t.admin.common.errFacultyAr
    if (form.descriptionEn.trim().length < 10) nextErrors.descriptionEn = t.admin.common.errOverviewEn
    if (form.descriptionAr.trim().length < 10) nextErrors.descriptionAr = t.admin.common.errOverviewAr
    if (reqEnText.length < 5) nextErrors.admissionRequirementsEn = t.admin.common.errReqEn
    if (reqArText.length < 5) nextErrors.admissionRequirementsAr = t.admin.common.errReqAr
    if (docsEnText.length < 5) nextErrors.requiredDocumentsEn = t.admin.common.errDocsEn
    if (docsArText.length < 5) nextErrors.requiredDocumentsAr = t.admin.common.errDocsAr

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      notify(t.admin.common.validationError, 'error')
      return
    }

    setSaving(true)
    try {
      await adminService.saveProgram({
        ...form,
        slug: form.slug.trim().toLowerCase(),
        additionalInfoEn: form.additionalInfoEn?.trim() || null,
        additionalInfoAr: form.additionalInfoAr?.trim() || null,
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
      await adminService.deleteProgram(deleteTarget.id)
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <SearchField
            value={query}
            onChange={setQuery}
            placeholder={t.admin.common.searchPlaceholder}
            className="w-full sm:w-64"
          />
          <Select
            aria-label={t.programs.universityFilter}
            value={universityFilter}
            onChange={(e) => setUniversityFilter(e.target.value)}
            className="w-full sm:w-56"
          >
            <option value="ALL">{t.programs.allUniversities}</option>
            {universities.map((u) => (
              <option key={u.id} value={u.id}>
                {pick(u.nameEn, u.nameAr)}
              </option>
            ))}
          </Select>
          <Select
            aria-label={t.admin.common.status}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as PublishStatus | 'ALL')}
            className="w-full sm:w-40"
          >
            <option value="ALL">{t.admin.common.allStatuses}</option>
            <option value="PUBLISHED">{t.common.published}</option>
            <option value="DRAFT">{t.common.draft}</option>
          </Select>
        </div>
        <Button variant="primary" size="md" onClick={openCreate}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{t.admin.dashboard.newProgram}</span>
        </Button>
      </div>

      {loading ? (
        <TableSkeleton rows={5} />
      ) : loadError ? (
        <ErrorState
          title={t.programs.errorTitle}
          description={loadError}
          retryLabel={t.common.retry}
          onRetry={() => setReloadKey((k) => k + 1)}
        />
      ) : items.length === 0 ? (
        <EmptyState
          title={t.programs.emptyTitle}
          description={t.programs.emptyDesc}
          action={
            <Button variant="primary" size="sm" onClick={openCreate}>
              {t.admin.dashboard.newProgram}
            </Button>
          }
        />
      ) : (
        <Table.Root>
          <Table.Header>
            <Table.Row>
              <Table.Head>{t.admin.common.titleCol}</Table.Head>
              <Table.Head>{t.programs.universityFilter}</Table.Head>
              <Table.Head>{t.admin.programs.facultyCol}</Table.Head>
              <Table.Head>{t.programs.annualTuition}</Table.Head>
              <Table.Head>{t.admin.common.status}</Table.Head>
              <Table.Head>{t.admin.common.actions}</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {items.map((p) => (
              <Table.Row key={p.id}>
                <Table.Cell>
                  <p className="font-semibold text-[var(--text-primary)]">{pick(p.nameEn, p.nameAr)}</p>
                  <p dir={lang === 'ar' ? 'ltr' : 'rtl'} className="text-xs text-[var(--text-muted)] text-start">
                    {lang === 'ar' ? p.nameEn : p.nameAr}
                  </p>
                </Table.Cell>
                <Table.Cell className="text-xs font-medium text-[var(--text-secondary)]">
                  {pick(p.university.nameEn, p.university.nameAr)}
                </Table.Cell>
                <Table.Cell>
                  <Badge tone="navy">{pick(p.facultyEn, p.facultyAr)}</Badge>
                </Table.Cell>
                <Table.Cell dir="ltr" className="font-numeric font-bold text-start">
                  {formatCurrency(p.annualTuition, p.currency ?? 'USD', lang, t.common.notSpecified)}
                </Table.Cell>
                <Table.Cell>
                  <PublishStatusBadge status={p.status} />
                </Table.Cell>
                <Table.Cell>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => openEdit(p)}>
                      <Edit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.common.edit}</span>
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      aria-label={`${t.common.delete} ${pick(p.nameEn, p.nameAr)}`}
                      onClick={() => setDeleteTarget(p)}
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
            ? t.admin.programs.editTitle.replace('{name}', pick(form.nameEn, form.nameAr))
            : t.admin.dashboard.newProgram
        }
        size="xl"
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              {t.common.cancel}
            </Button>
            <Button type="submit" form="prog-form" variant="primary" isLoading={saving}>
              {t.common.save}
            </Button>
          </>
        }
      >
        <form id="prog-form" onSubmit={handleSave} className="space-y-6 text-start">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FieldWrapper
              label={t.admin.programs.university}
              error={errors.universityId}
              required
            >
              <Select
                value={form.universityId}
                hasError={Boolean(errors.universityId)}
                onChange={(e) => setForm((prev) => ({ ...prev, universityId: e.target.value }))}
              >
                {universities.map((u) => (
                  <option key={u.id} value={u.id}>
                    {pick(u.nameEn, u.nameAr)}
                  </option>
                ))}
              </Select>
            </FieldWrapper>

            <FieldWrapper label={t.admin.programs.slug} error={errors.slug} required>
              <Input
                dir="ltr"
                value={form.slug}
                hasError={Boolean(errors.slug)}
                onChange={(e) => setForm((prev) => ({ ...prev, slug: e.target.value }))}
                placeholder="bsc-software-engineering"
              />
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FieldWrapper label={t.admin.programs.titleEn} error={errors.nameEn} required>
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
            <FieldWrapper label={t.admin.programs.titleAr} error={errors.nameAr} required>
              <Input
                dir="rtl"
                value={form.nameAr}
                hasError={Boolean(errors.nameAr)}
                onChange={(e) => setForm((prev) => ({ ...prev, nameAr: e.target.value }))}
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.programs.facultyEn} error={errors.facultyEn} required>
              <Input
                dir="ltr"
                value={form.facultyEn}
                hasError={Boolean(errors.facultyEn)}
                onChange={(e) => setForm((prev) => ({ ...prev, facultyEn: e.target.value }))}
                placeholder="Information Technology"
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.programs.facultyAr} error={errors.facultyAr} required>
              <Input
                dir="rtl"
                value={form.facultyAr}
                hasError={Boolean(errors.facultyAr)}
                onChange={(e) => setForm((prev) => ({ ...prev, facultyAr: e.target.value }))}
                placeholder="تكنولوجيا المعلومات"
              />
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <FieldWrapper label={t.admin.programs.durationYears} required>
              <Input
                dir="ltr"
                type="number"
                step="0.5"
                min="0.5"
                max="20"
                value={form.durationYears}
                onChange={(e) => {
                  const years = Number(e.target.value) || 1
                  setForm((prev) => ({
                    ...prev,
                    durationYears: years,
                  }))
                }}
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.programs.annualTuition}>
              <Input
                dir="ltr"
                type="number"
                min="0"
                value={form.annualTuition ?? ''}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    annualTuition: e.target.value === '' ? null : Number(e.target.value),
                  }))
                }
                placeholder={t.admin.programs.optionalBlank}
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.programs.totalTuition}>
              <Input
                dir="ltr"
                type="number"
                min="0"
                value={form.totalTuition ?? ''}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    totalTuition: e.target.value === '' ? null : Number(e.target.value),
                  }))
                }
                placeholder={t.common.optional}
              />
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FieldWrapper label={t.admin.programs.appOpenDate}>
              <Input
                dir="ltr"
                type="date"
                value={form.appOpenDate ?? ''}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, appOpenDate: e.target.value || null }))
                }
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.programs.appCloseDate}>
              <Input
                dir="ltr"
                type="date"
                value={form.appCloseDate ?? ''}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, appCloseDate: e.target.value || null }))
                }
              />
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FieldWrapper label={t.admin.programs.overviewEn} error={errors.descriptionEn} required>
              <Textarea
                dir="ltr"
                rows={4}
                value={form.descriptionEn}
                hasError={Boolean(errors.descriptionEn)}
                onChange={(e) => setForm((prev) => ({ ...prev, descriptionEn: e.target.value }))}
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.programs.overviewAr} error={errors.descriptionAr} required>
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
            <ListBuilderField
              label={t.admin.programs.reqEn}
              dir="ltr"
              items={form.admissionRequirementsEn}
              onChange={(next) =>
                setForm((prev) => ({ ...prev, admissionRequirementsEn: next }))
              }
            />
            <ListBuilderField
              label={t.admin.programs.reqAr}
              dir="rtl"
              items={form.admissionRequirementsAr}
              onChange={(next) =>
                setForm((prev) => ({ ...prev, admissionRequirementsAr: next }))
              }
            />
            <ListBuilderField
              label={t.admin.programs.docsEn}
              dir="ltr"
              items={form.requiredDocumentsEn}
              onChange={(next) => setForm((prev) => ({ ...prev, requiredDocumentsEn: next }))}
            />
            <ListBuilderField
              label={t.admin.programs.docsAr}
              dir="rtl"
              items={form.requiredDocumentsAr}
              onChange={(next) => setForm((prev) => ({ ...prev, requiredDocumentsAr: next }))}
            />
          </div>

          {(errors.admissionRequirementsEn ||
            errors.admissionRequirementsAr ||
            errors.requiredDocumentsEn ||
            errors.requiredDocumentsAr) ? (
            <p className="text-xs font-medium text-[var(--status-danger-text)]">
              {errors.admissionRequirementsEn ||
                errors.admissionRequirementsAr ||
                errors.requiredDocumentsEn ||
                errors.requiredDocumentsAr}
            </p>
          ) : null}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FieldWrapper label={t.admin.programs.confirmationNoteEn}>
              <Textarea
                dir="ltr"
                rows={2}
                value={form.additionalInfoEn ?? ''}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, additionalInfoEn: e.target.value }))
                }
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.programs.confirmationNoteAr}>
              <Textarea
                dir="rtl"
                rows={2}
                value={form.additionalInfoAr ?? ''}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, additionalInfoAr: e.target.value }))
                }
              />
            </FieldWrapper>
          </div>

          <FieldWrapper label={t.admin.common.status} className="sm:max-w-xs">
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
        </form>
      </Modal>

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
