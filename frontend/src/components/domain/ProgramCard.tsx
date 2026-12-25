import { ArrowRight, Building2, Calendar, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useLanguage } from '@/context/LanguageContext'
import { formatCurrency, formatDateDisplay, localizeCity } from '@/lib/utils'
import type { ProgramWithUniversity } from '@/types/domain'

interface ProgramCardProps {
  program: ProgramWithUniversity
}

export function ProgramCard({ program }: ProgramCardProps) {
  const { lang, pick, t } = useLanguage()
  const title = pick(program.nameEn, program.nameAr)
  const desc = pick(program.shortDescEn ?? '', program.shortDescAr ?? '')
  const uniName = pick(program.university.nameEn, program.university.nameAr)
  const durationLabel =
    pick(program.durationLabelEn ?? '', program.durationLabelAr ?? '') ||
    `${program.durationYears} ${t.programs.yearsUnit}`
  const facultyLabel = pick(program.facultyEn, program.facultyAr)
  const currency = program.currency ?? 'USD'
  const tuitionText = formatCurrency(
    program.annualTuition,
    currency,
    lang,
    t.common.notSpecified
  )
  const totalTuitionText = formatCurrency(
    program.totalTuition,
    currency,
    lang,
    t.common.notSpecified
  )
  const windowText =
    program.appOpenDate || program.appCloseDate
      ? `${formatDateDisplay(program.appOpenDate, lang, t.common.notSpecified)} — ${formatDateDisplay(program.appCloseDate, lang, t.common.notSpecified)}`
      : t.common.notSpecified

  return (
    <Card className="flex flex-col justify-between p-5 sm:p-6 transition-shadow duration-200 hover:shadow-md">
      <div className="text-start">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge tone="navy">{facultyLabel}</Badge>
          {program.university.city ? (
            <span className="text-xs font-medium text-[var(--text-muted)]">
              {localizeCity(program.university.city, lang)}
            </span>
          ) : null}
        </div>

        <h3 className="font-display mt-3 text-lg font-bold leading-snug text-[var(--text-primary)]">
          <Link to={`/programs/${program.slug}`} className="hover:underline">
            {title}
          </Link>
        </h3>

        <div className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)]">
          <Building2 className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
          <Link to={`/universities/${program.university.slug}`} className="hover:underline">
            {uniName}
          </Link>
        </div>

        {desc ? (
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {desc}
          </p>
        ) : null}

        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 rounded-lg bg-[var(--bg-subtle)]/70 p-3.5 text-xs sm:grid-cols-3">
          <div className="min-w-0">
            <dt className="text-xs font-medium leading-4 text-[var(--text-muted)]">
              {t.programs.annualTuition}
            </dt>
            <dd className="mt-1 text-sm font-bold leading-5 text-[var(--text-primary)]">
              {program.annualTuition != null ? (
                <span dir="ltr" className="font-numeric inline-block">
                  {tuitionText}
                </span>
              ) : (
                <span>{tuitionText}</span>
              )}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="text-xs font-medium leading-4 text-[var(--text-muted)]">
              {t.programs.totalTuition}
            </dt>
            <dd className="mt-1 text-sm font-bold leading-5 text-[var(--text-primary)]">
              {program.totalTuition != null ? (
                <span dir="ltr" className="font-numeric inline-block">
                  {totalTuitionText}
                </span>
              ) : (
                <span>{totalTuitionText}</span>
              )}
            </dd>
          </div>
          <div className="col-span-2 min-w-0 sm:col-span-1">
            <dt className="text-xs font-medium leading-4 text-[var(--text-muted)]">
              {t.programs.duration}
            </dt>
            <dd className="mt-1 flex items-center gap-1.5 text-sm font-semibold leading-5 text-[var(--text-primary)]">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
              <span>{durationLabel}</span>
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
          <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{windowText}</span>
        </span>
        <ButtonLink to={`/programs/${program.slug}`} variant="primary" size="sm">
          <span>{t.common.viewDetails}</span>
          <ArrowRight className="rtl-flip h-3.5 w-3.5" aria-hidden="true" />
        </ButtonLink>
      </div>
    </Card>
  )
}
