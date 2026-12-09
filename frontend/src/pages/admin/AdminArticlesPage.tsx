import { Edit2, Heading2, ImagePlus, List, Plus, Trash2 } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PublishStatusBadge } from '@/components/domain/AdminBadges'
import { MediaPickerDialog } from '@/components/domain/MediaPickerDialog'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { FieldWrapper, Input, SearchField, Select, Textarea } from '@/components/ui/FormControls'
import { Modal } from '@/components/ui/Modal'
import { EmptyState, ErrorState, TableSkeleton } from '@/components/ui/States'
import { Table } from '@/components/ui/Table'
import { Tabs } from '@/components/ui/Tabs'
import { useLanguage } from '@/context/LanguageContext'
import { useToast } from '@/context/ToastContext'
import { ApiError } from '@/lib/api'
import { formatDateDisplay, slugify } from '@/lib/utils'
import { adminService } from '@/services/adminService'
import { extractValidationFeedback, isValidBackendUrl } from '@/services/catalogMappers'
import type { Article, PublishStatus } from '@/types/domain'

type ArticleFormState = Omit<Article, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }

function createEmptyArticle(): ArticleFormState {
  return {
    slug: '',
    titleEn: '',
    titleAr: '',
    excerptEn: '',
    excerptAr: '',
    contentEn: '',
    contentAr: '',
    categoryEn: 'Student Life',
    categoryAr: 'الحياة الطلابية',
    coverImageUrl: null,
    status: 'DRAFT',
    publishedAt: null,
  }
}

export function AdminArticlesPage() {
  const { lang, pick, t } = useLanguage()
  const { notify } = useToast()
  const [searchParams, setSearchParams] = useSearchParams()

  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<PublishStatus | 'ALL'>('ALL')
  const [reloadKey, setReloadKey] = useState(0)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [articles, setArticles] = useState<Article[]>([])

  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState<ArticleFormState>(createEmptyArticle)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [mediaOpen, setMediaOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Article | null>(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    let active = true
    setLoading(true)
    setLoadError(null)
    adminService
      .listArticles({ q: query, status: statusFilter })
      .then((list) => {
        if (active) setArticles(list)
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
  }, [query, statusFilter, reloadKey, t.admin.common.errSaveFailed])

  useEffect(() => {
    if (searchParams.get('new') === '1') {
      setForm(createEmptyArticle())
      setErrors({})
      setModalOpen(true)
      setSearchParams({}, { replace: true })
    }
  }, [searchParams, setSearchParams])

  const openCreate = () => {
    setForm(createEmptyArticle())
    setErrors({})
    setModalOpen(true)
  }

  const openEdit = (article: Article) => {
    setForm({ ...article })
    setErrors({})
    setModalOpen(true)
  }

  const insertSnippet = (field: 'contentEn' | 'contentAr', snippet: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: `${prev[field]}${prev[field] ? '\n\n' : ''}${snippet}`,
    }))
  }

  const handleSave = async (e: FormEvent) => {
    e.preventDefault()
    const nextErrors: Record<string, string> = {}
    const normalizedSlug = form.slug.trim().toLowerCase()
    const effectiveExcerptAr = form.excerptAr.trim() || form.excerptEn.trim()
    const effectiveContentEn = form.contentEn.trim() || form.excerptEn.trim()
    const effectiveContentAr = form.contentAr.trim() || effectiveExcerptAr

    if (form.titleEn.trim().length < 3) nextErrors.titleEn = t.admin.common.errTitleEn
    if (form.titleAr.trim().length < 3) nextErrors.titleAr = t.admin.common.errTitleAr
    if (normalizedSlug.length < 2 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(normalizedSlug)) {
      nextErrors.slug = t.admin.common.errSlug
    }
    if (form.categoryEn.trim().length < 2) nextErrors.categoryEn = t.admin.common.errCategoryEn
    if (form.categoryAr.trim().length < 2) nextErrors.categoryAr = t.admin.common.errCategoryAr
    if (form.excerptEn.trim().length < 10) nextErrors.excerptEn = t.admin.common.errExcerptEn
    if (effectiveExcerptAr.length < 10) nextErrors.excerptAr = t.admin.common.errExcerptAr
    if (effectiveContentEn.length < 20) nextErrors.contentEn = t.admin.common.errContentEn
    if (effectiveContentAr.length < 20) nextErrors.contentAr = t.admin.common.errContentAr
    if (form.coverImageUrl && !isValidBackendUrl(form.coverImageUrl)) {
      nextErrors.coverImageUrl = t.admin.common.errMockMediaUrl
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      notify(t.admin.common.validationError, 'error')
      return
    }

    setSaving(true)
    try {
      await adminService.saveArticle({
        ...form,
        slug: normalizedSlug,
        titleEn: form.titleEn.trim(),
        titleAr: form.titleAr.trim(),
        categoryEn: form.categoryEn.trim(),
        categoryAr: form.categoryAr.trim(),
        excerptEn: form.excerptEn.trim(),
        excerptAr: effectiveExcerptAr,
        contentEn: effectiveContentEn,
        contentAr: effectiveContentAr,
        coverImageUrl: form.coverImageUrl?.trim() || null,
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
          const { fieldErrors, summary } = extractValidationFeedback(err)
          if (Object.keys(fieldErrors).length > 0) {
            setErrors((prev) => ({ ...prev, ...fieldErrors }))
          }
          notify(summary || t.admin.common.errSaveFailed, 'error')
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
      await adminService.deleteArticle(deleteTarget.id)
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
          <span>{t.admin.dashboard.newArticle}</span>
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
      ) : articles.length === 0 ? (
        <EmptyState
          title={t.articles.emptyTitle}
          description={t.articles.emptyDesc}
          action={
            <Button variant="primary" size="sm" onClick={openCreate}>
              {t.admin.dashboard.newArticle}
            </Button>
          }
        />
      ) : (
        <Table.Root>
          <Table.Header>
            <Table.Row>
              <Table.Head>{t.admin.common.coverCol}</Table.Head>
              <Table.Head>{t.admin.common.titleCol}</Table.Head>
              <Table.Head>{t.admin.common.pubDateCol}</Table.Head>
              <Table.Head>{t.admin.common.status}</Table.Head>
              <Table.Head>{t.admin.common.actions}</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {articles.map((art) => (
              <Table.Row key={art.id}>
                <Table.Cell>
                  <div className="h-12 w-20 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
                    {art.coverImageUrl ? (
                      <img src={art.coverImageUrl} alt="" className="h-full w-full object-cover" />
                    ) : null}
                  </div>
                </Table.Cell>
                <Table.Cell>
                  <p className="font-semibold text-[var(--text-primary)]">{pick(art.titleEn, art.titleAr)}</p>
                  <p dir={lang === 'ar' ? 'ltr' : 'rtl'} className="text-xs text-[var(--text-muted)] text-start">
                    {lang === 'ar' ? art.titleEn : art.titleAr}
                  </p>
                </Table.Cell>
                <Table.Cell className="text-xs text-[var(--text-secondary)]">
                  {formatDateDisplay(art.publishedAt, lang, t.common.notSpecified)}
                </Table.Cell>
                <Table.Cell>
                  <PublishStatusBadge status={art.status} />
                </Table.Cell>
                <Table.Cell>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => openEdit(art)}>
                      <Edit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.common.edit}</span>
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      aria-label={`${t.common.delete} ${pick(art.titleEn, art.titleAr)}`}
                      onClick={() => setDeleteTarget(art)}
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
            ? t.admin.articles.editTitle.replace('{name}', pick(form.titleEn, form.titleAr))
            : t.admin.dashboard.newArticle
        }
        size="xl"
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              {t.common.cancel}
            </Button>
            <Button type="submit" form="article-form" variant="primary" isLoading={saving}>
              {t.common.save}
            </Button>
          </>
        }
      >
        <form id="article-form" onSubmit={handleSave} className="space-y-5 text-start">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FieldWrapper label={t.admin.articles.titleEn} error={errors.titleEn} required>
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
            <FieldWrapper label={t.admin.articles.titleAr} error={errors.titleAr} required>
              <Input
                dir="rtl"
                value={form.titleAr}
                hasError={Boolean(errors.titleAr)}
                onChange={(e) => setForm((prev) => ({ ...prev, titleAr: e.target.value }))}
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.articles.slug} error={errors.slug} required>
              <Input
                dir="ltr"
                value={form.slug}
                onChange={(e) => setForm((prev) => ({ ...prev, slug: e.target.value }))}
              />
            </FieldWrapper>
            <div className="grid grid-cols-2 gap-3">
              <FieldWrapper label={t.admin.articles.categoryEn} error={errors.categoryEn} required>
                <Input
                  dir="ltr"
                  value={form.categoryEn}
                  hasError={Boolean(errors.categoryEn)}
                  onChange={(e) => setForm((prev) => ({ ...prev, categoryEn: e.target.value }))}
                />
              </FieldWrapper>
              <FieldWrapper label={t.admin.articles.categoryAr} error={errors.categoryAr} required>
                <Input
                  dir="rtl"
                  value={form.categoryAr}
                  hasError={Boolean(errors.categoryAr)}
                  onChange={(e) => setForm((prev) => ({ ...prev, categoryAr: e.target.value }))}
                />
              </FieldWrapper>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FieldWrapper label={t.admin.articles.excerptEn} error={errors.excerptEn} required>
              <Textarea
                dir="ltr"
                rows={2}
                value={form.excerptEn}
                hasError={Boolean(errors.excerptEn)}
                onChange={(e) => setForm((prev) => ({ ...prev, excerptEn: e.target.value }))}
              />
            </FieldWrapper>
            <FieldWrapper label={t.admin.articles.excerptAr} error={errors.excerptAr} required>
              <Textarea
                dir="rtl"
                rows={2}
                value={form.excerptAr}
                hasError={Boolean(errors.excerptAr)}
                onChange={(e) => setForm((prev) => ({ ...prev, excerptAr: e.target.value }))}
              />
            </FieldWrapper>
          </div>

          <Tabs.Root defaultValue={lang === 'ar' ? 'ar' : 'en'}>
            <Tabs.List className="mb-3">
              <Tabs.Trigger value="ar">{t.admin.articles.bodyArTab}</Tabs.Trigger>
              <Tabs.Trigger value="en">{t.admin.articles.bodyEnTab}</Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value="en" className="space-y-2">
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => insertSnippet('contentEn', '## Section Heading')}
                >
                  <Heading2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.admin.articles.addHeading}</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => insertSnippet('contentEn', '- Key item one\n- Key item two')}
                >
                  <List className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.admin.articles.addBulletList}</span>
                </Button>
              </div>
              <Textarea
                dir="ltr"
                rows={8}
                value={form.contentEn}
                hasError={Boolean(errors.contentEn)}
                onChange={(e) => setForm((prev) => ({ ...prev, contentEn: e.target.value }))}
                placeholder={t.admin.articles.bodyEnPlaceholder}
              />
              {errors.contentEn ? (
                <p className="text-xs font-medium text-[var(--status-danger-text)]">
                  {errors.contentEn}
                </p>
              ) : null}
            </Tabs.Content>

            <Tabs.Content value="ar" className="space-y-2">
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => insertSnippet('contentAr', '## عنوان فرعي')}
                >
                  <Heading2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.admin.articles.addHeading}</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => insertSnippet('contentAr', '- عنصر أول\n- عنصر ثانٍ')}
                >
                  <List className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.admin.articles.addBulletList}</span>
                </Button>
              </div>
              <Textarea
                dir="rtl"
                rows={8}
                value={form.contentAr}
                hasError={Boolean(errors.contentAr)}
                onChange={(e) => setForm((prev) => ({ ...prev, contentAr: e.target.value }))}
                placeholder={t.admin.articles.bodyArPlaceholder}
              />
              {errors.contentAr ? (
                <p className="text-xs font-medium text-[var(--status-danger-text)]">
                  {errors.contentAr}
                </p>
              ) : null}
            </Tabs.Content>
          </Tabs.Root>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <span className="text-sm font-semibold text-[var(--text-primary)]">
                {t.admin.articles.coverImage}
              </span>
              <div className="flex flex-wrap items-center gap-3">
                {form.coverImageUrl ? (
                  <img
                    src={form.coverImageUrl}
                    alt=""
                    className="h-14 w-24 rounded-lg border border-[var(--border-default)] object-cover"
                  />
                ) : null}
                <Button type="button" variant="outline" size="sm" onClick={() => setMediaOpen(true)}>
                  <ImagePlus className="h-4 w-4" aria-hidden="true" />
                  <span>{t.admin.common.pickFromMedia}</span>
                </Button>
                {form.coverImageUrl ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setForm((prev) => ({ ...prev, coverImageUrl: null }))}
                  >
                    {t.admin.common.clearImage}
                  </Button>
                ) : null}
              </div>
              {errors.coverImageUrl ? (
                <p className="text-xs font-medium text-[var(--status-danger-text)]">
                  {errors.coverImageUrl}
                </p>
              ) : null}
            </div>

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
        open={mediaOpen}
        onClose={() => setMediaOpen(false)}
        defaultFolder="articles"
        selectedUrl={form.coverImageUrl}
        onSelect={(url) => setForm((prev) => ({ ...prev, coverImageUrl: url }))}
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
