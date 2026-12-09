import { Edit2, Plus, Trash2 } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { PublishStatusBadge } from '@/components/domain/AdminBadges'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { FieldWrapper, Input, Select, Textarea } from '@/components/ui/FormControls'
import { Modal } from '@/components/ui/Modal'
import { EmptyState, ErrorState, TableSkeleton } from '@/components/ui/States'
import { Table } from '@/components/ui/Table'
import { useLanguage } from '@/context/LanguageContext'
import { useToast } from '@/context/ToastContext'
import { ApiError } from '@/lib/api'
import { adminService } from '@/services/adminService'
import { extractValidationFeedback } from '@/services/catalogMappers'
import type { Faq, FaqCategoryKey, PublishStatus } from '@/types/domain'

const CATEGORY_OPTIONS: Array<{ key: FaqCategoryKey; en: string; ar: string }> = [
  { key: 'admissions', en: 'Admissions', ar: 'القبول والتسجيل' },
  { key: 'visas', en: 'Visas & Student Pass', ar: 'التأشيرات وتصريح الطالب' },
  { key: 'tuition', en: 'Tuition & Living', ar: 'الرسوم والمعيشة' },
  { key: 'universities', en: 'Universities & Programs', ar: 'الجامعات والبرامج' },
]

type FaqFormState = Omit<Faq, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }

function createEmptyFaq(nextOrder = 1): FaqFormState {
  return {
    questionEn: '',
    questionAr: '',
    answerEn: '',
    answerAr: '',
    categoryKey: 'admissions',
    categoryEn: 'Admissions',
    categoryAr: 'القبول والتسجيل',
    displayOrder: nextOrder,
    status: 'DRAFT',
  }
}

export function AdminFaqsPage() {
  const { lang, pick, t } = useLanguage()
  const { notify } = useToast()

  const [reloadKey, setReloadKey] = useState(0)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [faqs, setFaqs] = useState<Faq[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState<FaqFormState>(() => createEmptyFaq(1))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Faq | null>(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    let active = true
    setLoading(true)
    setLoadError(null)
    adminService
      .listFaqs()
      .then((list) => {
        if (active) setFaqs(list)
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
    setForm(createEmptyFaq(faqs.length + 1))
    setErrors({})
    setModalOpen(true)
  }

  const openEdit = (faq: Faq) => {
    setForm({ ...faq })
    setErrors({})
    setModalOpen(true)
  }

  const handleSave = async (e: FormEvent) => {
    e.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (form.questionEn.trim().length < 5) nextErrors.questionEn = t.admin.common.errQuestionEn
    if (form.questionAr.trim().length < 5) nextErrors.questionAr = t.admin.common.errQuestionAr
    if (form.answerEn.trim().length < 5) nextErrors.answerEn = t.admin.common.errAnswerEn
    if (form.answerAr.trim().length < 5) nextErrors.answerAr = t.admin.common.errAnswerAr
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      notify(t.admin.common.validationError, 'error')
      return
    }

    setSaving(true)
    try {
      await adminService.saveFaq(form)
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
      await adminService.deleteFaq(deleteTarget.id)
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
      ) : faqs.length === 0 ? (
        <EmptyState
          title={t.faqs.emptyTitle}
          description={t.faqs.emptyDesc}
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
              <Table.Head>{t.admin.common.questionCol}</Table.Head>
              <Table.Head>{t.admin.common.categoryCol}</Table.Head>
              <Table.Head>{t.admin.common.sortOrderCol}</Table.Head>
              <Table.Head>{t.admin.common.status}</Table.Head>
              <Table.Head>{t.admin.common.actions}</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {faqs.map((f) => (
              <Table.Row key={f.id}>
                <Table.Cell className="max-w-md">
                  <p className="font-semibold text-[var(--text-primary)]">
                    {pick(f.questionEn, f.questionAr)}
                  </p>
                  <p
                    dir={lang === 'ar' ? 'ltr' : 'rtl'}
                    className="mt-0.5 text-xs text-[var(--text-muted)] text-start"
                  >
                    {lang === 'ar' ? f.questionEn : f.questionAr}
                  </p>
                </Table.Cell>
                <Table.Cell>
                  <Badge tone="neutral">{pick(f.categoryEn, f.categoryAr)}</Badge>
                </Table.Cell>
                <Table.Cell className="font-numeric font-bold">{f.displayOrder}</Table.Cell>
                <Table.Cell>
                  <PublishStatusBadge status={f.status} />
                </Table.Cell>
                <Table.Cell>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => openEdit(f)}>
                      <Edit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.common.edit}</span>
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      aria-label={`${t.common.delete} ${pick(f.questionEn, f.questionAr)}`}
                      onClick={() => setDeleteTarget(f)}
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
        title={form.id ? t.admin.faqs.editTitle : t.admin.faqs.addTitle}
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              {t.common.cancel}
            </Button>
            <Button type="submit" form="faq-form" variant="primary" isLoading={saving}>
              {t.common.save}
            </Button>
          </>
        }
      >
        <form id="faq-form" onSubmit={handleSave} className="space-y-4 text-start">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <FieldWrapper label={t.admin.faqs.category}>
              <Select
                value={form.categoryKey}
                onChange={(e) => {
                  const key = e.target.value as FaqCategoryKey
                  const found = CATEGORY_OPTIONS.find((c) => c.key === key)!
                  setForm((prev) => ({
                    ...prev,
                    categoryKey: key,
                    categoryEn: found.en,
                    categoryAr: found.ar,
                  }))
                }}
              >
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c.key} value={c.key}>
                    {pick(c.en, c.ar)}
                  </option>
                ))}
              </Select>
            </FieldWrapper>
            <FieldWrapper label={t.admin.faqs.sortOrder}>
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

          <FieldWrapper label={t.admin.faqs.questionEn} error={errors.questionEn} required>
            <Input
              dir="ltr"
              value={form.questionEn}
              hasError={Boolean(errors.questionEn)}
              onChange={(e) => setForm((prev) => ({ ...prev, questionEn: e.target.value }))}
            />
          </FieldWrapper>
          <FieldWrapper label={t.admin.faqs.questionAr} error={errors.questionAr} required>
            <Input
              dir="rtl"
              value={form.questionAr}
              hasError={Boolean(errors.questionAr)}
              onChange={(e) => setForm((prev) => ({ ...prev, questionAr: e.target.value }))}
            />
          </FieldWrapper>
          <FieldWrapper label={t.admin.faqs.answerEn} error={errors.answerEn} required>
            <Textarea
              dir="ltr"
              rows={3}
              value={form.answerEn}
              hasError={Boolean(errors.answerEn)}
              onChange={(e) => setForm((prev) => ({ ...prev, answerEn: e.target.value }))}
            />
          </FieldWrapper>
          <FieldWrapper label={t.admin.faqs.answerAr} error={errors.answerAr} required>
            <Textarea
              dir="rtl"
              rows={3}
              value={form.answerAr}
              hasError={Boolean(errors.answerAr)}
              onChange={(e) => setForm((prev) => ({ ...prev, answerAr: e.target.value }))}
            />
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
          deleteTarget ? pick(deleteTarget.questionEn, deleteTarget.questionAr) : ''
        )}
      />
    </div>
  )
}
