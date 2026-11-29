import { RotateCcw, SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProgramCard } from '@/components/domain/ProgramCard'
import { Button } from '@/components/ui/Button'
import { FieldWrapper, SearchField, Select } from '@/components/ui/FormControls'
import { Pagination } from '@/components/ui/Pagination'
import { CardGridSkeleton, EmptyState } from '@/components/ui/States'
import { useCms } from '@/context/CmsContext'
import { useLanguage } from '@/context/LanguageContext'
import { localizeFaculty, localizeIntakeMonth } from '@/lib/utils'
import { publicService } from '@/services/publicService'
import type { DegreeLevel, ProgramWithUniversity, University } from '@/types/domain'
import type { PublicProgramsQuery } from '@/types/services'

const DEGREE_LEVELS: DegreeLevel[] = ['BACHELOR', 'MASTER', 'DIPLOMA', 'FOUNDATION']
const INTAKE_MONTHS = ['January', 'May', 'September']

export function ProgramsPage() {
  const { dbRevision } = useCms()
  const { lang, pick, t } = useLanguage()
  const [searchParams, setSearchParams] = useSearchParams()

  const [query, setQuery] = useState(() => searchParams.get('q') ?? '')
  const [universitySlug, setUniversitySlug] = useState(
    () => searchParams.get('university') ?? 'ALL'
  )
  const [degreeLevel, setDegreeLevel] = useState<DegreeLevel | 'ALL'>(
    () => (searchParams.get('degree') as DegreeLevel) || 'ALL'
  )
  const [intake, setIntake] = useState(() => searchParams.get('intake') ?? 'ALL')
  const [faculty, setFaculty] = useState(() => searchParams.get('faculty') ?? 'ALL')
  const [sort, setSort] = useState<NonNullable<PublicProgramsQuery['sort']>>('newest')
  const [page, setPage] = useState(1)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const [loading, setLoading] = useState(true)
  const [items, setItems] = useState<ProgramWithUniversity[]>([])
  const [total, setTotal] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [universities, setUniversities] = useState<University[]>([])

  useEffect(() => {
    publicService.listUniversities({ limit: 50 }).then((res) => setUniversities(res.items))
  }, [dbRevision])

  useEffect(() => {
    let active = true
    setLoading(true)
    publicService
      .listPrograms({
        q: query,
        universitySlug: universitySlug === 'ALL' ? undefined : universitySlug,
        degreeLevel: degreeLevel === 'ALL' ? undefined : degreeLevel,
        intake: intake === 'ALL' ? undefined : intake,
        faculty: faculty === 'ALL' ? undefined : faculty,
        sort,
        page,
        limit: 6,
      })
      .then((res) => {
        if (!active) return
        setItems(res.items)
        setTotal(res.meta.total)
        setTotalPages(res.meta.totalPages)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [query, universitySlug, degreeLevel, intake, faculty, sort, page, dbRevision])

  const syncParams = (next: {
    q?: string
    university?: string
    degree?: string
    intake?: string
    faculty?: string
  }) => {
    const params = new URLSearchParams()
    if (next.q?.trim()) params.set('q', next.q.trim())
    if (next.university && next.university !== 'ALL') params.set('university', next.university)
    if (next.degree && next.degree !== 'ALL') params.set('degree', next.degree)
    if (next.intake && next.intake !== 'ALL') params.set('intake', next.intake)
    if (next.faculty && next.faculty !== 'ALL') params.set('faculty', next.faculty)
    setSearchParams(params, { replace: true })
  }

  const clearAll = () => {
    setQuery('')
    setUniversitySlug('ALL')
    setDegreeLevel('ALL')
    setIntake('ALL')
    setFaculty('ALL')
    setSort('newest')
    setPage(1)
    setSearchParams({}, { replace: true })
  }

  const hasFilters =
    Boolean(query) ||
    universitySlug !== 'ALL' ||
    degreeLevel !== 'ALL' ||
    intake !== 'ALL' ||
    faculty !== 'ALL'

  const filterControls = (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <FieldWrapper label={t.programs.universityFilter}>
        <Select
          value={universitySlug}
          onChange={(e) => {
            const val = e.target.value
            setUniversitySlug(val)
            setPage(1)
            syncParams({ q: query, university: val, degree: degreeLevel, intake, faculty })
          }}
        >
          <option value="ALL">{t.programs.allUniversities}</option>
          {universities.map((u) => (
            <option key={u.id} value={u.slug}>
              {pick(u.nameEn, u.nameAr)}
            </option>
          ))}
        </Select>
      </FieldWrapper>

      <FieldWrapper label={t.programs.degreeFilter}>
        <Select
          value={degreeLevel}
          onChange={(e) => {
            const val = e.target.value as DegreeLevel | 'ALL'
            setDegreeLevel(val)
            setPage(1)
            syncParams({ q: query, university: universitySlug, degree: val, intake, faculty })
          }}
        >
          <option value="ALL">{t.programs.allDegrees}</option>
          {DEGREE_LEVELS.map((level) => (
            <option key={level} value={level}>
              {t.programs.degrees[level]}
            </option>
          ))}
        </Select>
      </FieldWrapper>

      <FieldWrapper label={t.programs.intakeFilter}>
        <Select
          value={intake}
          onChange={(e) => {
            const val = e.target.value
            setIntake(val)
            setPage(1)
            syncParams({ q: query, university: universitySlug, degree: degreeLevel, intake: val, faculty })
          }}
        >
          <option value="ALL">{t.programs.allIntakes}</option>
          {INTAKE_MONTHS.map((m) => (
            <option key={m} value={m}>
              {localizeIntakeMonth(m, lang)}
            </option>
          ))}
        </Select>
      </FieldWrapper>

      <FieldWrapper label={t.programs.sortBy}>
        <Select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value as NonNullable<PublicProgramsQuery['sort']>)
            setPage(1)
          }}
        >
          <option value="newest">{t.programs.sortNewest}</option>
          <option value="tuition-asc">{t.programs.sortTuitionAsc}</option>
          <option value="tuition-desc">{t.programs.sortTuitionDesc}</option>
          <option value="duration-asc">{t.programs.sortDurationAsc}</option>
          <option value="name-asc">{t.programs.sortNameAsc}</option>
        </Select>
      </FieldWrapper>
    </div>
  )

  return (
    <div className="container-page py-10 sm:py-12">
      <div className="max-w-3xl text-start">
        <h1 className="text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
          {t.programs.pageTitle}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          {t.programs.pageIntro}
        </p>
      </div>

      {/* Search + Desktop Filters + Mobile Filter Trigger */}
      <div className="mt-8 space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex-1">
            <SearchField
              value={query}
              onChange={(val) => {
                setQuery(val)
                setPage(1)
                syncParams({ q: val, university: universitySlug, degree: degreeLevel, intake, faculty })
              }}
              placeholder={t.programs.searchPlaceholder}
            />
          </div>
          <Button
            variant="outline"
            size="md"
            className="sm:hidden"
            onClick={() => setMobileFiltersOpen(true)}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>{t.programs.filtersButton}</span>
          </Button>
          {hasFilters ? (
            <Button variant="ghost" size="sm" onClick={clearAll}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.common.clearFilters}</span>
            </Button>
          ) : null}
        </div>

        <div className="hidden sm:block">{filterControls}</div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs">
          <span className="font-semibold text-[var(--text-secondary)]">
            {t.common.resultsCount.replace('{count}', String(total))}
          </span>
          {faculty !== 'ALL' ? (
            <button
              type="button"
              onClick={() => {
                setFaculty('ALL')
                syncParams({ q: query, university: universitySlug, degree: degreeLevel, intake, faculty: 'ALL' })
              }}
              className="inline-flex items-center gap-1 rounded-full bg-[var(--brand-gold-soft)] px-3 py-1 font-semibold text-[var(--text-primary)] cursor-pointer"
            >
              <span>{localizeFaculty(faculty, lang)}</span>
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen ? (
        <div className="fixed inset-0 z-[75] flex items-end sm:hidden">
          <div
            className="fixed inset-0 bg-[#100e24]/60"
            onClick={() => setMobileFiltersOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 max-h-[85vh] w-full overflow-y-auto rounded-t-2xl border-t border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-bold text-[var(--text-primary)]">{t.programs.pageTitle}</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label={t.common.close}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {filterControls}
            <div className="mt-5 flex gap-2">
              {hasFilters ? (
                <Button variant="outline" size="md" className="flex-1" onClick={clearAll}>
                  {t.common.clearFilters}
                </Button>
              ) : null}
              <Button
                variant="primary"
                size="md"
                className="flex-1"
                onClick={() => setMobileFiltersOpen(false)}
              >
                {t.common.resultsCount.replace('{count}', String(total))}
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Program List */}
      <div className="mt-8">
        {loading ? (
          <CardGridSkeleton count={6} />
        ) : items.length === 0 ? (
          <EmptyState
            title={t.programs.emptyTitle}
            description={t.programs.emptyDesc}
            action={
              <Button variant="primary" size="sm" onClick={clearAll}>
                {t.common.clearFilters}
              </Button>
            }
          />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {items.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>
            <div className="mt-8">
              <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
            </div>
          </>
        )}
      </div>
    </div>
  )
}
