import { RotateCcw, Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { UniversityCard } from '@/components/domain/UniversityCard'
import { Button } from '@/components/ui/Button'
import { FilterChip, SearchField, Select } from '@/components/ui/FormControls'
import { Pagination } from '@/components/ui/Pagination'
import { CardGridSkeleton, EmptyState, ErrorState } from '@/components/ui/States'
import { useCms } from '@/context/CmsContext'
import { useLanguage } from '@/context/LanguageContext'
import { localizeCity } from '@/lib/utils'
import { publicService } from '@/services/publicService'
import type { University } from '@/types/domain'

export function UniversitiesPage() {
  const { dbRevision } = useCms()
  const { lang, t } = useLanguage()
  const [searchParams, setSearchParams] = useSearchParams()

  const [query, setQuery] = useState(() => searchParams.get('q') ?? '')
  const [city, setCity] = useState(() => searchParams.get('city') ?? 'ALL')
  const [featuredOnly, setFeaturedOnly] = useState(() => searchParams.get('featured') === 'true')
  const [page, setPage] = useState(1)
  const [simulateError, setSimulateError] = useState(false)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [items, setItems] = useState<Array<University & { programCount: number }>>([])
  const [total, setTotal] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [cities, setCities] = useState<string[]>(['Kigali', 'Huye', 'Musanze'])

  useEffect(() => {
    publicService.listUniversities({ limit: 50 }).then((res) => {
      const uniqueCities = Array.from(new Set(res.items.map((u) => u.city))).sort()
      if (uniqueCities.length) setCities(uniqueCities)
    })
  }, [dbRevision])

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    if (simulateError) {
      const timer = window.setTimeout(() => {
        if (!active) return
        setError(t.universities.errorDesc)
        setLoading(false)
      }, 220)
      return () => {
        active = false
        window.clearTimeout(timer)
      }
    }

    publicService
      .listUniversities({
        q: query,
        city: city === 'ALL' ? undefined : city,
        featured: featuredOnly ? true : undefined,
        page,
        limit: 6,
      })
      .then((res) => {
        if (!active) return
        setItems(res.items)
        setTotal(res.meta.total)
        setTotalPages(res.meta.totalPages)
      })
      .catch(() => {
        if (!active) return
        setError(t.universities.errorDesc)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [query, city, featuredOnly, page, simulateError, dbRevision, t.universities.errorDesc])

  const updateUrl = (nextQ: string, nextCity: string, nextFeatured: boolean) => {
    const params = new URLSearchParams()
    if (nextQ.trim()) params.set('q', nextQ.trim())
    if (nextCity !== 'ALL') params.set('city', nextCity)
    if (nextFeatured) params.set('featured', 'true')
    setSearchParams(params, { replace: true })
  }

  const handleReset = () => {
    setQuery('')
    setCity('ALL')
    setFeaturedOnly(false)
    setPage(1)
    setSimulateError(false)
    setSearchParams({}, { replace: true })
  }

  return (
    <div className="container-page py-10 sm:py-12">
      <div className="max-w-3xl text-start">
        <h1 className="text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
          {t.universities.pageTitle}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          {t.universities.pageIntro}
        </p>
      </div>

      {/* Filter Bar */}
      <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="md:col-span-6">
            <SearchField
              value={query}
              onChange={(val) => {
                setQuery(val)
                setPage(1)
                updateUrl(val, city, featuredOnly)
              }}
              placeholder={t.universities.searchPlaceholder}
            />
          </div>
          <div className="md:col-span-3">
            <Select
              aria-label={t.universities.cityFilter}
              value={city}
              onChange={(e) => {
                const next = e.target.value
                setCity(next)
                setPage(1)
                updateUrl(query, next, featuredOnly)
              }}
            >
              <option value="ALL">{t.universities.allCities}</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {localizeCity(c, lang)}
                </option>
              ))}
            </Select>
          </div>
          <div className="flex flex-wrap items-center gap-2 md:col-span-3 md:justify-end">
            <FilterChip
              label={t.universities.featuredOnly}
              active={featuredOnly}
              onClick={() => {
                const next = !featuredOnly
                setFeaturedOnly(next)
                setPage(1)
                updateUrl(query, city, next)
              }}
            />
            {(query || city !== 'ALL' || featuredOnly) ? (
              <Button variant="ghost" size="sm" onClick={handleReset}>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.common.resetFilters}</span>
              </Button>
            ) : null}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)]">
          <span className="font-semibold text-[var(--text-secondary)]">
            {t.common.resultsCount.replace('{count}', String(total))}
          </span>
          <button
            type="button"
            onClick={() => setSimulateError((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <Star className="h-3 w-3" aria-hidden="true" />
            <span>{t.common.simulateError}</span>
          </button>
        </div>
      </div>

      {/* Results Area */}
      <div className="mt-8">
        {loading ? (
          <CardGridSkeleton count={6} />
        ) : error ? (
          <ErrorState
            title={t.universities.errorTitle}
            description={error}
            retryLabel={t.common.retry}
            onRetry={() => setSimulateError(false)}
          />
        ) : items.length === 0 ? (
          <EmptyState
            title={t.universities.emptyTitle}
            description={t.universities.emptyDesc}
            action={
              <Button variant="primary" size="sm" onClick={handleReset}>
                {t.common.resetFilters}
              </Button>
            }
          />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((uni) => (
                <UniversityCard key={uni.id} university={uni} />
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
