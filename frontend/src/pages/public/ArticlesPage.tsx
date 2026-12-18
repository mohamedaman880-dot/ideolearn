import { RotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ArticleCard } from '@/components/domain/ArticleCard'
import { Button, ButtonLink } from '@/components/ui/Button'
import { FilterChip, SearchField } from '@/components/ui/FormControls'
import { Pagination } from '@/components/ui/Pagination'
import { CardGridSkeleton, EmptyState ,ErrorState} from '@/components/ui/States'
import { useCms } from '@/context/CmsContext'
import { useLanguage } from '@/context/LanguageContext'
import { publicService } from '@/services/publicService'
import type { Article } from '@/types/domain'

export function ArticlesPage() {
  const { siteSettings } = useCms()
  const { pick, t } = useLanguage()

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('ALL')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [articles, setArticles] = useState<Article[]>([])
  const [totalPages, setTotalPages] = useState(1)
  const [categories, setCategories] = useState<Array<{ en: string; ar: string }>>([])
  const [error,setError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    publicService
      .listArticles({ limit: 50 })
      .then((res) => {
        const seen = new Map<string, { en: string; ar: string }>()
        res.items.forEach((a) => {
          if (!seen.has(a.categoryEn)) {
            seen.set(a.categoryEn, { en: a.categoryEn, ar: a.categoryAr })
          }
        })
        setCategories(Array.from(seen.values()))
      })
      .catch(() => {
        // Ignore category chip fetch error when main list already handles error UI
      })
  }, [reloadKey])

  useEffect(() => {
    if (!siteSettings.articlesEnabled) return
    let active = true
    setLoading(true)
    setError(null)
    publicService
      .listArticles({
        q: query,
        category: category === 'ALL' ? undefined : category,
        page,
        limit: 6,
      })
      .then((res) => {
        if (!active) return
        setArticles(res.items)
        setTotalPages(res.meta.totalPages)
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : t.articles.emptyDesc)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [query, category, page, reloadKey, siteSettings.articlesEnabled, t.articles.emptyDesc])

  if (!siteSettings.articlesEnabled) {
    return (
      <div className="container-page py-16">
        <EmptyState
          title={t.articles.disabledTitle}
          description={t.articles.disabledDesc}
          action={
            <ButtonLink to="/" variant="primary" size="md">
              {t.nav.home}
            </ButtonLink>
          }
        />
      </div>
    )
  }

  const showFeaturedBanner = page === 1 && !query.trim() && category === 'ALL' && articles.length > 0
  const featuredArticle = showFeaturedBanner ? articles[0] : null
  const gridArticles = showFeaturedBanner ? articles.slice(1) : articles

  return (
    <div className="container-page py-10 sm:py-12">
      <div className="max-w-3xl text-start">
        <h1 className="text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
          {t.articles.pageTitle}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          {t.articles.pageIntro}
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex-1">
            <SearchField
              value={query}
              onChange={(val) => {
                setQuery(val)
                setPage(1)
              }}
              placeholder={t.articles.searchPlaceholder}
            />
          </div>
          {(query || category !== 'ALL') ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setQuery('')
                setCategory('ALL')
                setPage(1)
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.common.resetFilters}</span>
            </Button>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-2">
          <FilterChip
            label={t.articles.allCategories}
            active={category === 'ALL'}
            onClick={() => {
              setCategory('ALL')
              setPage(1)
            }}
          />
          {categories.map((cat) => (
            <FilterChip
              key={cat.en}
              label={pick(cat.en, cat.ar)}
              active={category === cat.en}
              onClick={() => {
                setCategory(cat.en)
                setPage(1)
              }}
            />
          ))}
        </div>
      </div>

      <div className="mt-8">
        {loading ? (
          <CardGridSkeleton count={4} />
        ) : error ? (
            <ErrorState
              title={t.common.retry}
              description={error}
              retryLabel={t.common.retry}
              onRetry={() => setReloadKey((k) => k + 1)}
            />
          ) : articles.length === 0 ? (
          <EmptyState
            title={t.articles.emptyTitle}
            description={t.articles.emptyDesc}
            action={
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setQuery('')
                  setCategory('ALL')
                }}
              >
                {t.common.resetFilters}
              </Button>
            }
          />
        ) : (
          <div className="space-y-8">
            {featuredArticle ? <ArticleCard article={featuredArticle} featured /> : null}
            {gridArticles.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {gridArticles.map((art) => (
                  <ArticleCard key={art.id} article={art} />
                ))}
              </div>
            ) : null}
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </div>
        )}
      </div>
    </div>
  )
}
