import { ArrowRight, BookOpen, Building2, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useLanguage } from '@/context/LanguageContext'
import { localizeCity, localizeCountry } from '@/lib/utils'
import type { University } from '@/types/domain'

interface UniversityCardProps {
  university: University & { programCount?: number }
}

export function UniversityCard({ university }: UniversityCardProps) {
  const { lang, pick, t } = useLanguage()
  const name = pick(university.nameEn, university.nameAr)
  const desc = pick(university.shortDescEn, university.shortDescAr)
  const coverUrl = university.coverImageUrl ?? university.galleryUrls?.[0] ?? null
  const faculties = pick(
    university.facultiesEn.join('|||'),
    university.facultiesAr.join('|||')
  )
    .split('|||')
    .filter(Boolean)

  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-shadow duration-200 hover:shadow-md">
      <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-[#211D43] via-[#2D2758] to-[#161332]">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center opacity-20">
            <Building2 className="h-14 w-14 text-[#FFC301]" aria-hidden="true" />
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#161332]/70 to-transparent" />
        <div className="absolute top-3 start-3 flex flex-wrap items-center gap-1.5">
          {university.isFeatured ? <Badge tone="gold">{t.common.featured}</Badge> : null}
          {university.programCount !== undefined ? (
            <Badge tone="navy">
              {t.universities.programCount.replace('{count}', String(university.programCount))}
            </Badge>
          ) : null}
        </div>
        {university.logoUrl ? (
          <div className="absolute bottom-3 start-3 h-12 w-12 overflow-hidden rounded-lg border border-white/80 bg-white p-1 shadow-sm">
            <img src={university.logoUrl} alt="" className="h-full w-full object-contain" />
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5 text-start">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            {localizeCity(university.city, lang)}
            {lang === 'ar' ? '، ' : ', '}
            {localizeCountry(university.country, lang)}
          </span>
        </div>

        <h3 className="font-display text-lg font-bold leading-snug text-[var(--text-primary)]">
          <Link
            to={`/universities/${university.slug}`}
            className="hover:text-[var(--brand-navy)] dark:hover:text-[var(--brand-gold)] hover:underline"
          >
            {name}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {desc}
        </p>

        {faculties.length > 0 ? (
          <div className="mb-5 mt-4 flex flex-wrap gap-1.5">
            {faculties.slice(0, 3).map((fac) => (
              <Badge key={fac} tone="neutral">
                {fac}
              </Badge>
            ))}
          </div>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4">
          <ButtonLink to={`/universities/${university.slug}`} variant="primary" size="sm" className="flex-1">
            <span>{t.common.viewDetails}</span>
            <ArrowRight className="rtl-flip h-3.5 w-3.5" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink
            to={`/programs?university=${encodeURIComponent(university.slug)}`}
            variant="outline"
            size="sm"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.common.viewPrograms}</span>
          </ButtonLink>
        </div>
      </div>
    </Card>
  )
}

export function FeaturedUniversitySpotlight({ university }: UniversityCardProps) {
  const { lang, pick, t } = useLanguage()
  const name = pick(university.nameEn, university.nameAr)
  const desc = pick(university.shortDescEn, university.shortDescAr)
  const coverUrl = university.coverImageUrl ?? university.galleryUrls?.[0] ?? null
  const faculties = (university.facultiesEn.length ? pick(university.facultiesEn.join('|||'), university.facultiesAr.join('|||')).split('|||') : []).filter(Boolean)

  return (
    <Card className="overflow-hidden border-[var(--border-default)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative min-h-[240px] bg-gradient-to-br from-[#211D43] via-[#2D2758] to-[#161332] lg:col-span-6">
          {coverUrl ? (
            <img
              src={coverUrl}
              alt={name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full min-h-[240px] w-full items-center justify-center opacity-20">
              <Building2 className="h-20 w-20 text-[#FFC301]" aria-hidden="true" />
            </div>
          )}
          {university.logoUrl ? (
            <div className="absolute top-4 start-4 h-14 w-14 overflow-hidden rounded-xl border border-white bg-white p-1.5 shadow-sm">
              <img src={university.logoUrl} alt="" className="h-full w-full object-contain" />
            </div>
          ) : null}
        </div>
        <div className="flex flex-col justify-between p-6 sm:p-8 text-start lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="gold">{t.common.featured}</Badge>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {localizeCity(university.city, lang)}
                {lang === 'ar' ? '، ' : ', '}
                {localizeCountry(university.country, lang)}
              </span>
            </div>
            <h3 className="font-display mt-3 text-2xl font-bold text-[var(--text-primary)]">
              <Link to={`/universities/${university.slug}`} className="hover:underline">
                {name}
              </Link>
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {desc}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {faculties.map((fac) => (
                <Badge key={fac} tone="neutral">
                  {fac}
                </Badge>
              ))}
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
            <ButtonLink to={`/universities/${university.slug}`} variant="primary" size="md">
              <span>{t.common.viewUniversity}</span>
              <ArrowRight className="rtl-flip h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              to={`/programs?university=${encodeURIComponent(university.slug)}`}
              variant="outline"
              size="md"
            >
              {t.common.viewPrograms}
            </ButtonLink>
          </div>
        </div>
      </div>
    </Card>
  )
}
