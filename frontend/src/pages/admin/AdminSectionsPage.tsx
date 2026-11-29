import { ImagePlus, Save } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { PublishStatusBadge } from '@/components/domain/AdminBadges'
import { MediaPickerDialog } from '@/components/domain/MediaPickerDialog'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { FieldWrapper, Input, Select, Textarea } from '@/components/ui/FormControls'
import { TableSkeleton } from '@/components/ui/States'
import { useCms } from '@/context/CmsContext'
import { useLanguage } from '@/context/LanguageContext'
import { useToast } from '@/context/ToastContext'
import { adminService } from '@/services/adminService'
import type { PageSection, PublishStatus } from '@/types/domain'

export function AdminSectionsPage() {
  const { dbRevision } = useCms()
  const { t } = useLanguage()
  const { notify } = useToast()

  const [loading, setLoading] = useState(true)
  const [sections, setSections] = useState<PageSection[]>([])
  const [savingId, setSavingId] = useState<string | null>(null)
  const [pickerSectionId, setPickerSectionId] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    adminService
      .listPageSections()
      .then((list) => {
        if (active) setSections(list)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [dbRevision])

  const updateField = (id: string, patch: Partial<PageSection>) => {
    setSections((prev) => prev.map((sec) => (sec.id === id ? { ...sec, ...patch } : sec)))
  }

  const handleSave = async (e: FormEvent, section: PageSection) => {
    e.preventDefault()
    setSavingId(section.id)
    try {
      await adminService.savePageSection(section)
      notify(t.admin.common.savedToast, 'success')
    } finally {
      setSavingId(null)
    }
  }

  if (loading) return <TableSkeleton rows={6} />

  const activePickerSection = sections.find((s) => s.id === pickerSectionId)

  const sectionLabels: Record<PageSection['sectionKey'], string> = {
    home_hero: t.admin.sections.home_hero,
    home_steps: t.admin.sections.home_steps,
    about_intro: t.admin.sections.about_intro,
  }

  return (
    <div className="space-y-6 text-start">
      {sections.map((section) => (
        <Card key={section.id} className="p-5 sm:p-6">
          <form onSubmit={(e) => handleSave(e, section)} className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <h2 className="text-lg font-bold text-[var(--text-primary)]">
                  {sectionLabels[section.sectionKey]}
                </h2>
                <p dir="ltr" className="font-mono text-xs text-[var(--text-muted)] text-start">
                  {section.pageKey} / {section.sectionKey}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <PublishStatusBadge status={section.status} />
                <Select
                  aria-label={t.admin.sections.statusAria}
                  value={section.status}
                  onChange={(e) =>
                    updateField(section.id, { status: e.target.value as PublishStatus })
                  }
                  className="w-36"
                >
                  <option value="PUBLISHED">{t.common.published}</option>
                  <option value="DRAFT">{t.common.draft}</option>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FieldWrapper label={t.admin.sections.titleEn}>
                <Input
                  dir="ltr"
                  value={section.titleEn}
                  onChange={(e) => updateField(section.id, { titleEn: e.target.value })}
                />
              </FieldWrapper>
              <FieldWrapper label={t.admin.sections.titleAr}>
                <Input
                  dir="rtl"
                  value={section.titleAr}
                  onChange={(e) => updateField(section.id, { titleAr: e.target.value })}
                />
              </FieldWrapper>
              <FieldWrapper label={t.admin.sections.subtitleEn}>
                <Textarea
                  dir="ltr"
                  rows={2}
                  value={section.subtitleEn}
                  onChange={(e) => updateField(section.id, { subtitleEn: e.target.value })}
                />
              </FieldWrapper>
              <FieldWrapper label={t.admin.sections.subtitleAr}>
                <Textarea
                  dir="rtl"
                  rows={2}
                  value={section.subtitleAr}
                  onChange={(e) => updateField(section.id, { subtitleAr: e.target.value })}
                />
              </FieldWrapper>
            </div>

            {section.sectionKey === 'about_intro' ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FieldWrapper label={t.admin.sections.bodyEn}>
                  <Textarea
                    dir="ltr"
                    rows={3}
                    value={section.bodyEn}
                    onChange={(e) => updateField(section.id, { bodyEn: e.target.value })}
                  />
                </FieldWrapper>
                <FieldWrapper label={t.admin.sections.bodyAr}>
                  <Textarea
                    dir="rtl"
                    rows={3}
                    value={section.bodyAr}
                    onChange={(e) => updateField(section.id, { bodyAr: e.target.value })}
                  />
                </FieldWrapper>
              </div>
            ) : null}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <FieldWrapper label={t.admin.sections.ctaLabelEn}>
                <Input
                  dir="ltr"
                  value={section.ctaLabelEn}
                  onChange={(e) => updateField(section.id, { ctaLabelEn: e.target.value })}
                />
              </FieldWrapper>
              <FieldWrapper label={t.admin.sections.ctaLabelAr}>
                <Input
                  dir="rtl"
                  value={section.ctaLabelAr}
                  onChange={(e) => updateField(section.id, { ctaLabelAr: e.target.value })}
                />
              </FieldWrapper>
              <FieldWrapper label={t.admin.sections.ctaLink}>
                <Input
                  dir="ltr"
                  value={section.ctaLink}
                  onChange={(e) => updateField(section.id, { ctaLink: e.target.value })}
                />
              </FieldWrapper>
            </div>

            {section.steps && section.steps.length > 0 ? (
              <div className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/40 p-4">
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  {t.admin.sections.stepsHeading.replace('{count}', String(section.steps.length))}
                </h3>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {section.steps.map((step, idx) => (
                    <div
                      key={idx}
                      className="space-y-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"
                    >
                      <span className="font-numeric text-xs font-bold text-[var(--text-muted)]">
                        {t.admin.sections.stepLabel.replace('{num}', String(idx + 1))}
                      </span>
                      <Input
                        dir="ltr"
                        value={step.titleEn}
                        onChange={(e) => {
                          const next = [...(section.steps ?? [])]
                          next[idx] = { ...step, titleEn: e.target.value }
                          updateField(section.id, { steps: next })
                        }}
                        placeholder={t.admin.sections.stepTitleEnPlaceholder}
                      />
                      <Input
                        dir="rtl"
                        value={step.titleAr}
                        onChange={(e) => {
                          const next = [...(section.steps ?? [])]
                          next[idx] = { ...step, titleAr: e.target.value }
                          updateField(section.id, { steps: next })
                        }}
                        placeholder={t.admin.sections.stepTitleArPlaceholder}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
              <div className="flex items-center gap-3">
                {section.imageUrl ? (
                  <img
                    src={section.imageUrl}
                    alt=""
                    className="h-14 w-24 rounded-lg border border-[var(--border-default)] object-cover"
                  />
                ) : null}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPickerSectionId(section.id)}
                >
                  <ImagePlus className="h-4 w-4" aria-hidden="true" />
                  <span>{t.admin.common.pickFromMedia}</span>
                </Button>
              </div>
              <Button
                type="submit"
                variant="primary"
                size="md"
                isLoading={savingId === section.id}
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                <span>{t.admin.sections.saveSection}</span>
              </Button>
            </div>
          </form>
        </Card>
      ))}

      <MediaPickerDialog
        open={pickerSectionId !== null}
        onClose={() => setPickerSectionId(null)}
        selectedUrl={activePickerSection?.imageUrl}
        onSelect={(url) => {
          if (pickerSectionId) updateField(pickerSectionId, { imageUrl: url })
        }}
      />
    </div>
  )
}
