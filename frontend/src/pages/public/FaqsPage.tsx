import { useEffect, useState } from 'react'
import { Accordion } from '@/components/ui/Accordion'
import { Badge } from '@/components/ui/Badge'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { FilterChip, SearchField } from '@/components/ui/FormControls'
import { EmptyState, ErrorState, TableSkeleton } from '@/components/ui/States'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { useCms } from '@/context/CmsContext'
import { useLanguage } from '@/context/LanguageContext'
import { publicService } from '@/services/publicService'
import type { Faq, FaqCategoryKey } from '@/types/domain'

const FAQ_CATEGORIES: Array<FaqCategoryKey | 'all'> = [
  'all',
  'admissions',
  'visas',
  'tuition',
  'universities',
]

export function FaqsPage() {
  const { siteSettings } = useCms()
  const { pick, t } = useLanguage()

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<FaqCategoryKey | 'all'>('all')
  const [reloadKey, setReloadKey] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [faqs, setFaqs] = useState<Faq[]>([])

  useEffect(() => {
    if (!siteSettings.faqsEnabled) return
    let active = true
    setLoading(true)
    setError(null)
    publicService
      .listFaqs({ q: query, category })
      .then((list) => {
        if (active) setFaqs(list)
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : t.faqs.emptyDesc)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [query, category, reloadKey, siteSettings.faqsEnabled, t.faqs.emptyDesc])

  if (!siteSettings.faqsEnabled) {
    return (
      <div className="container-page py-16">
        <EmptyState
          title={t.faqs.disabledTitle}
          description={t.faqs.disabledDesc}
          action={
            <ButtonLink to="/" variant="primary" size="md">
              {t.nav.home}
            </ButtonLink>
          }
        />
      </div>
    )
  }

  return (
    <div className="container-page py-10 sm:py-12">
      <div className="max-w-3xl text-start">
        <h1 className="text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
          {t.faqs.pageTitle}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          {t.faqs.pageIntro}
        </p>
      </div>

      <div className="mt-8 space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
        <SearchField
          value={query}
          onChange={setQuery}
          placeholder={t.faqs.searchPlaceholder}
        />
        <div className="flex flex-wrap gap-2">
          {FAQ_CATEGORIES.map((cat) => (
            <FilterChip
              key={cat}
              label={t.faqs.categories[cat]}
              active={category === cat}
              onClick={() => setCategory(cat)}
            />
          ))}
        </div>
      </div>

      <div className="mt-8">
        {loading ? (
          <TableSkeleton rows={5} />
        ) : error ? (
          <ErrorState
            title={t.common.retry}
            description={error}
            retryLabel={t.common.retry}
            onRetry={() => setReloadKey((k) => k + 1)}
          />
        ) : faqs.length === 0 ? (
          <EmptyState
            title={t.faqs.emptyTitle}
            description={t.faqs.emptyDesc}
            action={
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setQuery('')
                  setCategory('all')
                }}
              >
                {t.common.resetFilters}
              </Button>
            }
          />
        ) : (
          <Card className="px-5 py-2 sm:px-6">
            <Accordion.Root allowMultiple defaultOpenIds={[faqs[0]?.id ?? '']}>
              {faqs.map((faq) => (
                <Accordion.Item key={faq.id} id={faq.id}>
                  <Accordion.Trigger
                    meta={<Badge tone="neutral">{pick(faq.categoryEn, faq.categoryAr)}</Badge>}
                  >
                    {pick(faq.questionEn, faq.questionAr)}
                  </Accordion.Trigger>
                  <Accordion.Content>{pick(faq.answerEn, faq.answerAr)}</Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </Card>
        )}
      </div>

      <Card className="mt-10 flex flex-col items-start justify-between gap-5 bg-[#211D43] p-6 text-start text-white sm:flex-row sm:items-center sm:p-8">
        <div>
          <h2 className="text-xl font-bold text-white">{t.faqs.stillQuestionsTitle}</h2>
          <p className="mt-1.5 text-sm text-[#D1CDE6]">{t.faqs.stillQuestionsDesc}</p>
        </div>
        <WhatsAppButton size="md" variant="accent" className="shrink-0" />
      </Card>
    </div>
  )
}
