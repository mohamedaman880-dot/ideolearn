import { Calendar, Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ArticleCard } from '@/components/domain/ArticleCard'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Panel } from '@/components/ui/Card'
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/States'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { useCms } from '@/context/CmsContext'
import { useLanguage } from '@/context/LanguageContext'
import { useToast } from '@/context/ToastContext'
import { formatDateDisplay } from '@/lib/utils'
import { publicService } from '@/services/publicService'
import type { Article } from '@/types/domain'

function renderEditorialBlocks(rawText: string) {
  const blocks = rawText.split(/\n\n+/).map((b) => b.trim()).filter(Boolean)
  return blocks.map((block, index) => {
    if (block.startsWith('## ')) {
      return <h2 key={index}>{block.replace(/^##\s+/, '')}</h2>
    }
    const lines = block.split('\n')
    if (lines.every((l) => l.trim().startsWith('- '))) {
      return (
        <ul key={index}>
          {lines.map((l, li) => (
            <li key={li}>{l.trim().replace(/^-\s+/, '')}</li>
          ))}
        </ul>
      )
    }
    return <p key={index}>{block}</p>
  })
}

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { siteSettings } = useCms()
  const { lang, pick, t } = useLanguage()
  const { notify } = useToast()

  const [reloadKey, setReloadKey] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [article, setArticle] = useState<Article | null>(null)
  const [related, setRelated] = useState<Article[]>([])
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)
    publicService
      .getArticleBySlug(slug ?? '')
      .then((res) => {
        if (!active) return
        setArticle(res?.article ?? null)
        setRelated(res?.related ?? [])
      })
      .catch((err) => {
        if (!active) return
        setArticle(null)
        setRelated([])
        setError(err instanceof Error ? err.message : t.articles.notFoundDesc)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [slug, reloadKey, t.articles.notFoundDesc])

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

  if (loading) {
    return (
      <div className="container-page max-w-4xl space-y-6 py-10">
        <Skeleton className="h-5 w-64" />
        <Skeleton className="h-72 w-full rounded-2xl" />
        <Skeleton className="h-48 w-full" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="container-page py-16">
        <ErrorState
          title={t.common.retry}
          description={error}
          retryLabel={t.common.retry}
          onRetry={() => setReloadKey((k) => k + 1)}
        />
      </div>
    )
  }

  if (!article) {
    return (
      <div className="container-page py-16">
        <EmptyState
          title={t.articles.notFoundTitle}
          description={t.articles.notFoundDesc}
          action={
            <ButtonLink to="/articles" variant="primary" size="md">
              {t.home.viewAllArticles}
            </ButtonLink>
          }
        />
      </div>
    )
  }

  const title = pick(article.titleEn, article.titleAr)
  const category = pick(article.categoryEn, article.categoryAr)
  const content = pick(article.contentEn, article.contentAr)
  const dateLabel = formatDateDisplay(article.publishedAt ?? article.createdAt, lang, t.common.notSpecified)

  const handleCopy = async () => {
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
    <article className="container-page py-8 sm:py-12">
      <Breadcrumbs
        items={[
          { label: t.nav.home, to: '/' },
          { label: t.nav.articles, to: '/articles' },
          { label: title },
        ]}
        className="mb-6"
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="text-start lg:col-span-8">
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone="info">{category}</Badge>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {t.articles.publishedOn} {dateLabel}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-[var(--text-primary)] sm:text-4xl">
            {title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">
            {pick(article.excerptEn, article.excerptAr)}
          </p>

          {article.coverImageUrl ? (
            <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
              <img
                src={article.coverImageUrl}
                alt={title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          ) : null}

          <div className="editorial-prose mt-8">{renderEditorialBlocks(content)}</div>

          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-6">
            <WhatsAppButton
              size="md"
              variant="whatsapp"
              label={t.articles.shareWhatsApp}
              message={`${title} — ${window.location.href}`}
            />
            <Button variant="outline" size="md" onClick={handleCopy}>
              {copied ? (
                <Check className="h-4 w-4 text-[var(--status-success-text)]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{t.common.copyLink}</span>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-4">
          <Panel className="sticky top-24 space-y-4 text-start">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              {t.articles.contactBoxTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.articles.contactBoxDesc}
            </p>
            <WhatsAppButton size="md" variant="accent" className="w-full" />
          </Panel>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-16 border-t border-[var(--border-subtle)] pt-10 text-start">
          <h2 className="mb-6 text-2xl font-bold text-[var(--text-primary)]">
            {t.articles.relatedArticles}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((item) => (
              <ArticleCard key={item.id} article={item} />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  )
}
