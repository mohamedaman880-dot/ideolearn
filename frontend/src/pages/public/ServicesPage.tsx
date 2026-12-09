import { CheckCircle2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Alert } from '@/components/ui/Alert'
import { Card } from '@/components/ui/Card'
import { CardGridSkeleton, EmptyState } from '@/components/ui/States'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { useLanguage } from '@/context/LanguageContext'
import { publicService } from '@/services/publicService'
import type { PublicService } from '@/types/domain'
import {ErrorState } from '@/components/ui/States'

export function ServicesPage() {
  const { lang, pick, t } = useLanguage()
  const [loading, setLoading] = useState(true)
  const [services, setServices] = useState<PublicService[]>([])
  const [error,setError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)
  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)
    publicService
      .listServices()
      .then((list) => {
        if (active) setServices(list)
      }).catch((error)=>{
        if(active) setError(error.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [reloadKey])

  return (
    <div className="container-page py-10 sm:py-12">
      <div className="max-w-3xl text-start">
        <h1 className="text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
          {t.services.pageTitle}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          {t.services.pageIntro}
        </p>
      </div>

      <Alert tone="info" className="mt-6">
        {t.services.notice}
      </Alert>

      <div className="mt-8">
        {loading ? (
          <CardGridSkeleton count={6} />
        ) : error ? (
          <ErrorState
            title={t.common.retry}
            description={error}
            retryLabel={t.common.retry}
            onRetry={() => setReloadKey((k) => k + 1)}
          /> ) : services.length === 0 ? (
          <EmptyState
            title={t.services.emptyTitle}
            description={t.services.emptyDesc}
            action={<WhatsAppButton size="md" variant="accent" />}
          />
        ) : (
          <div className="space-y-6">
            {services.map((service, index) => {
              const title = pick(service.titleEn, service.titleAr)
              const description = pick(service.descriptionEn, service.descriptionAr)
              const features =
            (lang === 'ar' && service.featuresAr?.length ? service.featuresAr : service.featuresEn) ?? []
              const message = pick(service.whatsappMessageEn, service.whatsappMessageAr)
              const isReversed = index % 2 === 1

              return (
                <Card key={service.id} className="overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div
                      className={`aspect-[16/10] bg-[var(--bg-subtle)] lg:col-span-5 lg:aspect-auto ${
                        isReversed ? 'lg:order-2' : ''
                      }`}
                    >
                      {service.imageUrl ? (
                        <img
                          src={service.imageUrl}
                          alt={title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : null}
                    </div>
                    <div
                      className={`flex flex-col justify-between p-6 sm:p-8 text-start lg:col-span-7 ${
                        isReversed ? 'lg:order-1' : ''
                      }`}
                    >
                      <div>
                        <span className="font-numeric inline-flex h-7 items-center rounded-md bg-[var(--bg-subtle)] px-2.5 text-xs font-bold text-[var(--text-muted)]">
                          0{index + 1}
                        </span>
                        <h2 className="mt-3 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                          {title}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                          {description}
                        </p>
                        {features.length > 0 ? (
                          <div className="mt-5">
                            <p className="mb-2.5 text-xs font-semibold text-[var(--text-muted)]">
                              {t.services.whatIncludes}
                            </p>
                            <ul className="space-y-2">
                              {features.map((feat, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                                >
                                  <CheckCircle2
                                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-navy)] dark:text-[var(--brand-gold)]"
                                    aria-hidden="true"
                                  />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                      </div>

                      <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                        <WhatsAppButton
                          size="md"
                          variant="whatsapp"
                          label={t.services.inquireService}
                          message={message}
                        />
                      </div>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
