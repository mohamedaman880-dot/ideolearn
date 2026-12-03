import { ArrowRight, ExternalLink, GraduationCap, MapPin } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Alert } from '@/components/ui/Alert'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { ButtonLink } from '@/components/ui/Button'
import { Card, Panel } from '@/components/ui/Card'
import { ImageGallery } from '@/components/ui/ImageGallery'
import { EmptyState, Skeleton } from '@/components/ui/States'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { useCms } from '@/context/CmsContext'
import { useLanguage } from '@/context/LanguageContext'
import { formatCurrency, localizeCity, localizeCountry } from '@/lib/utils'
import { publicService } from '@/services/publicService'
import type { Program, University } from '@/types/domain'

export function UniversityDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { siteSettings } = useCms()
  const { lang, pick, t } = useLanguage()

  const [loading, setLoading] = useState(true)
  const [university, setUniversity] = useState<University | null>(null)
  const [programs, setPrograms] = useState<Program[]>([])

  useEffect(() => {
    let active = true
    setLoading(true)
    publicService
      .getUniversityBySlug(slug ?? '')
      .then((res) => {
        if (!active) return
        setUniversity(res?.university ?? null)
        setPrograms(res?.programs ?? [])
      })
      .catch(() => {
        if (!active) return
        setUniversity(null)
        setPrograms([])
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [slug])

  if (loading) {
    return (
      <div className="container-page space-y-6 py-10">
        <Skeleton className="h-5 w-64" />
        <Skeleton className="h-64 w-full rounded-2xl" />
        <Skeleton className="h-40 w-full rounded-xl" />
      </div>
    )
  }

  if (!university) {
    return (
      <div className="container-page py-16">
        <EmptyState
          title={t.universities.notFoundTitle}
          description={t.universities.notFoundDesc}
          action={
            <ButtonLink to="/universities" variant="primary" size="md">
              {t.home.exploreUniversities}
            </ButtonLink>
          }
        />
      </div>
    )
  }

  const name = pick(university.nameEn, university.nameAr)
  const fullDesc = pick(university.fullDescEn, university.fullDescAr)
  const faculties = (
    lang === 'ar' && university.facultiesAr.length ? university.facultiesAr : university.facultiesEn
  ).filter(Boolean)
  const generalAdmission = pick(
    university.generalAdmissionEn ?? '',
    university.generalAdmissionAr ?? ''
  )

  return (
    <div className="container-page py-8 sm:py-10">
      <Breadcrumbs
        items={[
          { label: t.nav.home, to: '/' },
          { label: t.nav.universities, to: '/universities' },
          { label: name },
        ]}
        className="mb-6"
      />

      {/* Cover Header */}
      <Card className="overflow-hidden">
        <div className="relative h-56 bg-[#211D43] sm:h-72">
          {(university.coverImageUrl ?? university.galleryUrls[0]) ? (
            <img
              src={university.coverImageUrl ?? university.galleryUrls[0]}
              alt={name}
              className="h-full w-full object-cover opacity-90"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-[#161332]/90 via-[#161332]/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-8">
            <div className="flex items-end gap-4 text-start">
              {university.logoUrl ? (
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 border-white bg-white p-1.5 shadow-md sm:h-20 sm:w-20">
                  <img src={university.logoUrl} alt="" className="h-full w-full object-contain" />
                </div>
              ) : null}
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {university.isFeatured ? <Badge tone="gold">{t.common.featured}</Badge> : null}
                  <span className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2.5 py-0.5 text-xs font-semibold text-white backdrop-blur-xs">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {localizeCity(university.city, lang)}
                    {lang === 'ar' ? '، ' : ', '}
                    {localizeCountry(university.country, lang)}
                  </span>
                </div>
                <h1 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">{name}</h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {university.officialWebsiteUrl ? (
                <a
                  href={university.officialWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xs hover:bg-white/20"
                >
                  <span>{t.universities.officialWebsite}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
              <WhatsAppButton
                size="sm"
                variant="accent"
                label={t.universities.inquireUniversity}
                message={
                  lang === 'ar'
                    ? `مرحباً ايديو ليرن، أرغب في الاستفسار عن الدراسة في ${university.nameAr}.`
                    : `Hello IdeoLearn, I would like to inquire about studying at ${university.nameEn}.`
                }
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Main Grid */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-8 text-start lg:col-span-8">
          <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              {t.universities.aboutSection}
            </h2>
            <div className="mt-3 space-y-3 whitespace-pre-line text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {fullDesc}
            </div>
          </section>

          <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              {t.universities.facultiesSection}
            </h2>
            {faculties.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {faculties.map((fac) => (
                  <Link
                    key={fac}
                    to={`/programs?university=${encodeURIComponent(university.slug)}&faculty=${encodeURIComponent(fac)}`}
                  >
                    <Badge tone="info" className="px-3 py-1.5 text-sm hover:opacity-85">
                      {fac}
                    </Badge>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-[var(--text-muted)]">{t.common.notSpecified}</p>
            )}
          </section>

          <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="mb-4 text-xl font-bold text-[var(--text-primary)]">
              {t.universities.campusGallery}
            </h2>
            <ImageGallery
              images={university.galleryUrls}
              altPrefix={name}
              emptyLabel={t.universities.noGallery}
            />
          </section>

          <section>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                {t.universities.programsOffered} ({programs.length})
              </h2>
              <ButtonLink
                to={`/programs?university=${encodeURIComponent(university.slug)}`}
                variant="outline"
                size="sm"
              >
                {t.common.viewPrograms}
              </ButtonLink>
            </div>

            {programs.length === 0 ? (
              <EmptyState
                title={t.universities.noPrograms}
                description={t.universities.pageIntro}
                icon={<GraduationCap className="h-6 w-6" aria-hidden="true" />}
              />
            ) : (
              <div className="space-y-3">
                {programs.map((program) => (
                  <Card
                    key={program.id}
                    className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                  >
                    <div className="text-start">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone="navy">{pick(program.facultyEn, program.facultyAr)}</Badge>
                      </div>
                      <h3 className="mt-2 text-base font-bold text-[var(--text-primary)]">
                        <Link to={`/programs/${program.slug}`} className="hover:underline">
                          {pick(program.nameEn, program.nameAr)}
                        </Link>
                      </h3>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        {pick(program.durationLabelEn ?? '', program.durationLabelAr ?? '') ||
                          `${program.durationYears} ${t.programs.yearsUnit}`}{' '}
                        ·{' '}
                        <span dir="ltr">
                          {formatCurrency(
                            program.annualTuition,
                            program.currency ?? 'USD',
                            lang,
                            t.common.notSpecified
                          )}
                        </span>
                      </p>
                    </div>
                    <ButtonLink
                      to={`/programs/${program.slug}`}
                      variant="primary"
                      size="sm"
                      className="shrink-0"
                    >
                      <span>{t.common.viewDetails}</span>
                      <ArrowRight className="rtl-flip h-3.5 w-3.5" aria-hidden="true" />
                    </ButtonLink>
                  </Card>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6 lg:col-span-4">
          <Panel className="sticky top-24 space-y-5 text-start">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              {t.universities.generalAdmission}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {generalAdmission || t.common.notSpecified}
            </p>

            {university.referenceLinks.length > 0 ? (
              <div className="border-t border-[var(--border-subtle)] pt-4">
                <p className="mb-2 text-xs font-semibold text-[var(--text-muted)]">
                  {t.universities.officialWebsite}
                </p>
                <ul className="space-y-1.5">
                  {university.referenceLinks.map((ref, idx) => (
                    <li key={idx}>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-[var(--brand-navy)] dark:text-[var(--brand-gold)] hover:underline"
                      >
                        <span>{pick(ref.labelEn, ref.labelAr)}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="border-t border-[var(--border-subtle)] pt-4">
              <WhatsAppButton
                size="md"
                variant="whatsapp"
                label={t.universities.inquireUniversity}
                message={
                  lang === 'ar'
                    ? `مرحباً ايديو ليرن، أرغب في الاستفسار عن القبول في ${university.nameAr}.`
                    : `Hello IdeoLearn, I would like admission guidance for ${university.nameEn}.`
                }
                className="w-full"
              />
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
