import { ArrowRight, Calendar } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { useLanguage } from '@/context/LanguageContext'
import { formatDateDisplay } from '@/lib/utils'
import type { Article } from '@/types/domain'

interface ArticleCardProps {
  article: Article
  featured?: boolean
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const { lang, pick, t } = useLanguage()
  const title = pick(article.titleEn, article.titleAr)
  const excerpt = pick(article.excerptEn, article.excerptAr)
  const category = pick(article.categoryEn, article.categoryAr)
  const dateLabel = formatDateDisplay(article.publishedAt ?? article.createdAt, lang, t.common.notSpecified)

  if (featured) {
    return (
      <Card className="overflow-hidden border-[var(--border-default)]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="aspect-[16/10] bg-[var(--bg-subtle)] lg:col-span-6 lg:aspect-auto lg:min-h-[300px]">
            {article.coverImageUrl ? (
              <img
                src={article.coverImageUrl}
                alt={title}
                className="h-full w-full object-cover"
              />
            ) : null}
          </div>
          <div className="flex flex-col justify-between p-6 sm:p-8 text-start lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge tone="gold">{t.articles.featuredBadge}</Badge>
                <Badge tone="neutral">{category}</Badge>
              </div>
              <h2 className="font-display mt-4 text-2xl font-bold leading-snug text-[var(--text-primary)]">
                <Link to={`/articles/${article.slug}`} className="hover:underline">
                  {title}
                </Link>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {excerpt}
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {dateLabel}
              </span>
              <Link
                to={`/articles/${article.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-navy)] dark:text-[var(--brand-gold)] hover:underline"
              >
                <span>{t.common.readMore}</span>
                <ArrowRight className="rtl-flip h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-shadow duration-200 hover:shadow-md">
      <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-subtle)]">
        {article.coverImageUrl ? (
          <img
            src={article.coverImageUrl}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5 text-start">
        <div className="flex items-center justify-between gap-2 text-xs">
          <Badge tone="neutral">{category}</Badge>
          <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
            <Calendar className="h-3 w-3" aria-hidden="true" />
            {dateLabel}
          </span>
        </div>
        <h3 className="font-display mt-3 text-lg font-bold leading-snug text-[var(--text-primary)]">
          <Link to={`/articles/${article.slug}`} className="hover:underline">
            {title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {excerpt}
        </p>
        <div className="mt-auto pt-4">
          <Link
            to={`/articles/${article.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-navy)] dark:text-[var(--brand-gold)] hover:underline"
          >
            <span>{t.common.readMore}</span>
            <ArrowRight className="rtl-flip h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Card>
  )
}
