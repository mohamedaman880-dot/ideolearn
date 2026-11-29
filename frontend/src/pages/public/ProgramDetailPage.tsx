import { Check, Copy, FileCheck2, GraduationCap } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Alert } from '@/components/ui/Alert'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Card, Panel } from '@/components/ui/Card'
import { EmptyState, Skeleton } from '@/components/ui/States'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { useCms } from '@/context/CmsContext'
import { useLanguage } from '@/context/LanguageContext'
import { useToast } from '@/context/ToastContext'
import {
  formatCurrency,
  formatDateDisplay,
  localizeCity,
  localizeCountry,
  localizeIntakeList,
} from '@/lib/utils'
import { publicService } from '@/services/publicService'
import type { ProgramWithUniversity } from '@/types/domain'

export function ProgramDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { dbRevision, siteSettings } = useCms()
  const { lang, pick, t } = useLanguage()
  const { notify } = useToast()

  const [loading, setLoading] = useState(true)
  const [program, setProgram] = useState<ProgramWithUniversity | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let active = true
    setLoading(true)
    publicService
      .getProgramBySlug(slug ?? '')
      .then((res) => {
        if (active) setProgram(res)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [slug, dbRevision])

  if (loading) {
    return (
      <div className="container-page space-y-6 py-10">
        <Skeleton className="h-5 w-72" />
        <Skeleton className="h-44 w-full rounded-2xl" />
        <Skeleton className="h-72 w-full rounded-2xl" />
      </div>
    )
  }

  if (!program) {
    return (
      <div className="container-page py-16">
        <EmptyState
          title={t.programs.notFoundTitle}
          description={t.programs.notFoundDesc}
          action={
            <ButtonLink to="/programs" variant="primary" size="md">
              {t.home.viewAllPrograms}
            </ButtonLink>
          }
        />
      </div>
    )
  }

  const title = pick(program.nameEn, program.nameAr)
  const uniName = pick(program.university.nameEn, program.university.nameAr)
  const degreeLabel = t.programs.degrees[program.degreeLevel]
  const description = pick(program.descriptionEn, program.descriptionAr)
  const requirements =
    lang === 'ar' && program.admissionRequirementsAr.length
      ? program.admissionRequirementsAr
      : program.admissionRequirementsEn
  const combinations =
    lang === 'ar' && program.acceptedSubjectCombinationsAr.length
      ? program.acceptedSubjectCombinationsAr
      : program.acceptedSubjectCombinationsEn
  const documents =
    lang === 'ar' && program.requiredDocumentsAr.length
      ? program.requiredDocumentsAr
      : program.requiredDocumentsEn
  const durationLabel = pick(program.durationLabelEn, program.durationLabelAr)
  const studyLang = pick(program.studyLanguageEn, program.studyLanguageAr)
  const additionalInfo = pick(program.additionalInfoEn ?? '', program.additionalInfoAr ?? '')

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      notify(t.common.copied, 'success')
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      notify(t.common.copied, 'info')
    }
  }

  return (
    <div className="container-page py-8 sm:py-10">
      <Breadcrumbs
        items={[
          { label: t.nav.home, to: '/' },
          { label: t.nav.programs, to: '/programs' },
          { label: title },
        ]}
        className="mb-6"
      />

      {/* Program Title Header */}
      <Card className="border-[var(--border-default)] p-6 sm:p-8 text-start">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge tone="navy">{degreeLabel}</Badge>
          <Badge tone="neutral">{pick(program.facultyEn, program.facultyAr)}</Badge>
          <Badge tone="info">{t.common.sampleNoticeBadge}</Badge>
        </div>

        <h1 className="mt-3 text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
          {title}
        </h1>

        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm font-semibold text-[var(--text-secondary)]">
          <GraduationCap className="h-4 w-4 text-[var(--brand-navy)] dark:text-[var(--brand-gold)]" aria-hidden="true" />
          <Link to={`/universities/${program.university.slug}`} className="hover:underline">
            {uniName}
          </Link>
          <span>·</span>
          <span>
            {localizeCity(program.university.city, lang)}
            {lang === 'ar' ? '، ' : ', '}
            {localizeCountry(program.university.country, lang)}
          </span>
        </div>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
          {pick(program.shortDescEn, program.shortDescAr)}
        </p>
      </Card>

      {/* Main Content + Side Panel */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 text-start lg:col-span-8">
          {/* 1. Program Overview */}
          <Card className="p-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              1. {t.programs.overview}
            </h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {description || t.common.notSpecified}
            </p>
          </Card>

          {/* 2. Admission Requirements */}
          <Card className="p-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              2. {t.programs.admissionRequirements}
            </h2>
            {requirements.length > 0 ? (
              <ul className="mt-4 space-y-2.5">
                {requirements.map((req, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 px-4 py-3 text-sm text-[var(--text-primary)]"
                  >
                    <span className="font-numeric mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--brand-navy)] text-[11px] font-bold text-[#FFC301]">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{req}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-[var(--text-muted)]">{t.common.notSpecified}</p>
            )}
          </Card>

          {/* 3. Accepted Subject Combinations */}
          <Card className="border-[var(--brand-navy)]/20 dark:border-[var(--brand-gold)]/30 p-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              3. {t.programs.subjectCombinations}
            </h2>
            <p className="mt-1.5 text-sm text-[var(--text-muted)]">
              {t.programs.subjectCombinationsHelp}
            </p>
            {combinations.length > 0 ? (
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {combinations.map((combo, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm font-semibold text-[var(--text-primary)]"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--brand-gold)]" aria-hidden="true" />
                    <span>{combo}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm font-medium text-[var(--text-muted)]">
                {t.common.notSpecified}
              </p>
            )}
          </Card>

          {/* 4. Required Documents */}
          <Card className="p-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              4. {t.programs.requiredDocuments}
            </h2>
            {documents.length > 0 ? (
              <ul className="mt-4 space-y-2">
                {documents.map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                    <FileCheck2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-navy)] dark:text-[var(--brand-gold)]"
                      aria-hidden="true"
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-[var(--text-muted)]">{t.common.notSpecified}</p>
            )}
          </Card>

          {/* 5 & 6. Duration & Study Language */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Card className="p-6">
              <h2 className="text-lg font-bold text-[var(--text-primary)]">
                5. {t.programs.duration}
              </h2>
              <p className="mt-2 text-base font-semibold text-[var(--text-secondary)]">
                {durationLabel || t.common.notSpecified}
              </p>
            </Card>
            <Card className="p-6">
              <h2 className="text-lg font-bold text-[var(--text-primary)]">
                6. {t.programs.language}
              </h2>
              <p className="mt-2 text-base font-semibold text-[var(--text-secondary)]">
                {studyLang || t.common.notSpecified}
              </p>
            </Card>
          </div>

          {/* 7. Additional Information */}
          <Card className="p-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              7. {t.programs.additionalInfo}
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              <p>{additionalInfo || t.common.notSpecified}</p>
              <p className="text-xs text-[var(--text-muted)]">
                <strong>{t.programs.applicationWindow}:</strong>{' '}
                {program.appOpenDate || program.appCloseDate
                  ? `${formatDateDisplay(program.appOpenDate, lang, t.common.notSpecified)} — ${formatDateDisplay(program.appCloseDate, lang, t.common.notSpecified)}`
                  : t.common.notSpecified}
              </p>
            </div>
          </Card>
        </div>

        {/* Sticky Side Panel */}
        <div className="lg:col-span-4">
          <Panel className="sticky top-24 space-y-5 text-start">
            <dl className="divide-y divide-[var(--border-subtle)] text-sm">
              <div className="flex items-start justify-between gap-4 py-3 first:pt-0">
                <dt className="text-[var(--text-muted)]">{t.programs.universityFilter}</dt>
                <dd className="text-end font-semibold text-[var(--text-primary)]">
                  <Link to={`/universities/${program.university.slug}`} className="hover:underline">
                    {uniName}
                  </Link>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[var(--text-muted)]">{t.programs.degreeFilter}</dt>
                <dd className="font-semibold text-[var(--text-primary)]">{degreeLabel}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[var(--text-muted)]">{t.programs.annualTuition}</dt>
                <dd dir="ltr" className="font-numeric text-base font-bold text-[var(--text-primary)]">
                  {formatCurrency(
                    program.annualTuition,
                    program.currency,
                    lang,
                    t.common.notSpecified
                  )}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[var(--text-muted)]">{t.programs.totalTuition}</dt>
                <dd dir="ltr" className="font-numeric font-bold text-[var(--text-primary)]">
                  {formatCurrency(
                    program.totalTuition,
                    program.currency,
                    lang,
                    t.common.notSpecified
                  )}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[var(--text-muted)]">{t.programs.duration}</dt>
                <dd className="font-semibold text-[var(--text-primary)]">
                  {durationLabel || t.common.notSpecified}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-[var(--text-muted)]">{t.programs.language}</dt>
                <dd className="font-semibold text-[var(--text-primary)]">
                  {studyLang || t.common.notSpecified}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4 py-3">
                <dt className="text-[var(--text-muted)]">{t.programs.intakeMonths}</dt>
                <dd className="text-end font-semibold text-[var(--text-primary)]">
                  {program.intakeMonths.length
                    ? localizeIntakeList(program.intakeMonths, lang)
                    : t.common.notSpecified}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3 last:pb-0">
                <dt className="text-[var(--text-muted)]">{t.programs.city}</dt>
                <dd className="font-semibold text-[var(--text-primary)]">
                  {program.university.city
                    ? localizeCity(program.university.city, lang)
                    : t.common.notSpecified}
                </dd>
              </div>
            </dl>

            <div className="space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
              <WhatsAppButton
                size="md"
                variant="whatsapp"
                label={t.programs.askProgramWhatsApp}
                message={
                  lang === 'ar'
                    ? `مرحباً ايديو ليرن، أرغب في الاستفسار عن برنامج "${program.nameAr}" في "${program.university.nameAr}".`
                    : `Hello IdeoLearn, I would like to ask about "${program.nameEn}" at "${program.university.nameEn}".`
                }
                className="w-full"
              />
              <Button variant="outline" size="md" className="w-full" onClick={handleCopyLink}>
                {copied ? (
                  <Check className="h-4 w-4 text-[var(--status-success-text)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{t.programs.copyProgramLink}</span>
              </Button>
            </div>

            <Alert tone="info">
              {pick(siteSettings.accuracyNoticeEn, siteSettings.accuracyNoticeAr)}
            </Alert>
          </Panel>
        </div>
      </div>
    </div>
  )
}
