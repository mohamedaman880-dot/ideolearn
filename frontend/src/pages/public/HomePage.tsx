import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Cpu,
  GraduationCap,
  HeartPulse,
  Landmark,
  Search,
  Wrench,
} from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import kigaliHeroBg from '@/assets/kigali-aerial-hero.jpg'
import { ArticleCard } from '@/components/domain/ArticleCard'
import { ProgramCard } from '@/components/domain/ProgramCard'
import { FeaturedUniversitySpotlight, UniversityCard } from '@/components/domain/UniversityCard'
import { Accordion } from '@/components/ui/Accordion'
import { Alert } from '@/components/ui/Alert'
import { Badge } from '@/components/ui/Badge'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { CardGridSkeleton } from '@/components/ui/States'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { useCms } from '@/context/CmsContext'
import { useLanguage } from '@/context/LanguageContext'
import { localizeCity } from '@/lib/utils'
import { publicService } from '@/services/publicService'
import type {
  Article,
  Faq,
  ProgramWithUniversity,
  PublicService,
  University,
} from '@/types/domain'

export function HomePage() {
  const navigate = useNavigate()
  const { pageSections, siteSettings, dbRevision } = useCms()
  const { lang, pick, t } = useLanguage()

  const [searchTerm, setSearchTerm] = useState('')
  const [searchScope, setSearchScope] = useState<'programs' | 'universities'>('programs')
  const [loading, setLoading] = useState(true)
  const [featuredUniversities, setFeaturedUniversities] = useState<
    Array<University & { programCount: number }>
  >([])
  const [popularPrograms, setPopularPrograms] = useState<ProgramWithUniversity[]>([])
  const [services, setServices] = useState<PublicService[]>([])
  const [articles, setArticles] = useState<Article[]>([])
  const [faqs, setFaqs] = useState<Faq[]>([])

  useEffect(() => {
    let active = true
    setLoading(true)
    Promise.all([
      publicService.listUniversities({ featured: true, limit: 4 }),
      publicService.listPrograms({ limit: 4 }),
      publicService.listServices(),
      publicService.listArticles({ limit: 3 }),
      publicService.listFaqs(),
    ])
      .then(([uniRes, progRes, servList, artRes, faqList]) => {
        if (!active) return
        setFeaturedUniversities(uniRes.items)
        setPopularPrograms(progRes.items)
        setServices(servList.slice(0, 4))
        setArticles(artRes.items)
        setFaqs(faqList.slice(0, 4))
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [dbRevision])

  const heroSection = pageSections.find((s) => s.sectionKey === 'home_hero')
  const stepsSection = pageSections.find((s) => s.sectionKey === 'home_steps')
  const aboutSection = pageSections.find((s) => s.sectionKey === 'about_intro')

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault()
    const target = searchScope === 'universities' ? '/universities' : '/programs'
    const query = searchTerm.trim()
    navigate(query ? `${target}?q=${encodeURIComponent(query)}` : target)
  }

  const academicFields = [
    {
      key: 'Business & Economics',
      title: t.fields.business.title,
      desc: t.fields.business.desc,
      icon: Briefcase,
    },
    {
      key: 'Information Technology',
      title: t.fields.it.title,
      desc: t.fields.it.desc,
      icon: Cpu,
    },
    {
      key: 'Engineering',
      title: t.fields.engineering.title,
      desc: t.fields.engineering.desc,
      icon: Wrench,
    },
    {
      key: 'Health Sciences',
      title: t.fields.health.title,
      desc: t.fields.health.desc,
      icon: HeartPulse,
    },
    {
      key: 'Education',
      title: t.fields.education.title,
      desc: t.fields.education.desc,
      icon: GraduationCap,
    },
    {
      key: 'Social Sciences',
      title: t.fields.social.title,
      desc: t.fields.social.desc,
      icon: Landmark,
    },
  ]

  const leadUniversity = featuredUniversities[0]
  const secondaryUniversities = featuredUniversities.slice(1, 4)

  return (
    <div>
      {/* Hero Section — Aerial Kigali Backdrop */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[#161332]">
        <img
          src={kigaliHeroBg}
          alt={t.home.heroImageAlt}
          fetchPriority="high"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_32%]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[#161332]/52"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#161332]/72 via-[#211D43]/40 to-[#161332]/80"
          aria-hidden="true"
        />

        <div className="container-page relative z-10 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="text-start lg:col-span-7">
              <Badge
                tone="gold"
                className="mb-4 border border-[#FFC301]/40 bg-[#FFC301]/20 text-[#FFD95C]"
              >
                {t.common.sampleNoticeBadge}
              </Badge>

              <h1 className="font-display text-3xl font-extrabold tracking-tight text-white drop-shadow-xs sm:text-4xl lg:text-[3rem] lg:leading-[1.15]">
                {heroSection
                  ? pick(heroSection.titleEn, heroSection.titleAr)
                  : pick(
                      'Clear academic guidance for studying in Rwanda.',
                      'إرشاد أكاديمي واضح للدراسة الجامعية في رواندا.'
                    )}
              </h1>

              {heroSection && pick(heroSection.subtitleEn, heroSection.subtitleAr) ? (
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E7E4F5] sm:text-lg">
                  {pick(heroSection.subtitleEn, heroSection.subtitleAr)}
                </p>
              ) : null}

              {/* Search Bar */}
              <form
                onSubmit={handleHeroSearch}
                className="mt-7 rounded-2xl border border-white/30 bg-white/95 p-2 shadow-lg backdrop-blur-sm dark:border-[var(--border-default)] dark:bg-[var(--bg-surface)]/95"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-1 rounded-xl bg-[var(--bg-subtle)] p-1">
                    <button
                      type="button"
                      onClick={() => setSearchScope('programs')}
                      className={`min-h-9 rounded-lg px-3 text-xs font-semibold transition-colors cursor-pointer ${
                        searchScope === 'programs'
                          ? 'bg-[var(--brand-navy)] text-white dark:bg-[var(--brand-gold)] dark:text-[var(--text-on-gold)]'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {t.nav.programs}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSearchScope('universities')}
                      className={`min-h-9 rounded-lg px-3 text-xs font-semibold transition-colors cursor-pointer ${
                        searchScope === 'universities'
                          ? 'bg-[var(--brand-navy)] text-white dark:bg-[var(--brand-gold)] dark:text-[var(--text-on-gold)]'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {t.nav.universities}
                    </button>
                  </div>

                  <div className="relative flex flex-1 items-center">
                    <Search
                      className="pointer-events-none absolute start-3 h-4 w-4 text-[var(--text-muted)]"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder={t.home.searchPlaceholder}
                      aria-label={t.home.searchPlaceholder}
                      className="min-h-11 w-full rounded-xl bg-transparent ps-9 pe-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                    />
                  </div>

                  <Button type="submit" variant="primary" size="md" className="shrink-0">
                    <Search className="h-4 w-4" aria-hidden="true" />
                    <span>{t.home.searchButton}</span>
                  </Button>
                </div>
              </form>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <ButtonLink
                  to={heroSection?.ctaLink || '/universities'}
                  variant="accent"
                  size="lg"
                >
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {heroSection
                      ? pick(heroSection.ctaLabelEn, heroSection.ctaLabelAr)
                      : t.home.exploreUniversities}
                  </span>
                </ButtonLink>
                <WhatsAppButton
                  size="lg"
                  variant="whatsapp"
                  label={t.home.whatsappConsult}
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/30 bg-white/95 shadow-xl backdrop-blur-sm dark:border-[var(--border-default)] dark:bg-[var(--bg-surface)]/95">
                {heroSection?.imageUrl ? (
                  <img
                    src={heroSection.imageUrl}
                    alt={t.home.heroImageAlt}
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : null}
                <div
                  className={`p-5 text-start ${
                    heroSection?.imageUrl ? 'border-t border-[var(--border-subtle)]' : ''
                  }`}
                >
                  <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                    {t.home.quickFinderTitle}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {t.home.quickFinderDesc}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Link
                      to="/programs?faculty=Information+Technology"
                      className="rounded-md border border-[var(--border-default)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold hover:border-[var(--brand-navy)] dark:hover:border-[var(--brand-gold)]"
                    >
                      {t.fields.it.title}
                    </Link>
                    <Link
                      to="/programs?faculty=Business+%26+Economics"
                      className="rounded-md border border-[var(--border-default)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold hover:border-[var(--brand-navy)] dark:hover:border-[var(--brand-gold)]"
                    >
                      {t.fields.business.title}
                    </Link>
                    <Link
                      to="/universities?city=Kigali"
                      className="rounded-md border border-[var(--border-default)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold hover:border-[var(--brand-navy)] dark:hover:border-[var(--brand-gold)]"
                    >
                      {localizeCity('Kigali', lang)}
                    </Link>
                    <Link
                      to="/universities?city=Huye"
                      className="rounded-md border border-[var(--border-default)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold hover:border-[var(--brand-navy)] dark:hover:border-[var(--brand-gold)]"
                    >
                      {localizeCity('Huye', lang)}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      {aboutSection ? (
        <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-14 sm:py-16">
          <div className="container-page">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="text-start lg:col-span-7">
                <p className="text-sm font-semibold text-[var(--text-gold-accessible)]">
                  {t.home.introLabel}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  {pick(aboutSection.titleEn, aboutSection.titleAr)}
                </h2>
                <p className="mt-3 text-base font-medium text-[var(--text-primary)]">
                  {pick(aboutSection.subtitleEn, aboutSection.subtitleAr)}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {pick(aboutSection.bodyEn, aboutSection.bodyAr)}
                </p>
                <div className="mt-6">
                  <ButtonLink to={aboutSection.ctaLink || '/programs'} variant="outline" size="md">
                    <span>{pick(aboutSection.ctaLabelEn, aboutSection.ctaLabelAr)}</span>
                    <ArrowRight className="rtl-flip h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>
              {aboutSection.imageUrl ? (
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-sm">
                    <img
                      src={aboutSection.imageUrl}
                      alt={pick(aboutSection.titleEn, aboutSection.titleAr)}
                      loading="lazy"
                      className="aspect-[16/10] w-full rounded-xl object-cover"
                    />
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* Featured Universities — Editorial Spotlight + Grid */}
      <section className="py-14 sm:py-16">
        <div className="container-page">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 text-start">
            <div>
              <h2 className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {t.home.featuredUniversitiesTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
                {t.home.featuredUniversitiesSubtitle}
              </p>
            </div>
            <ButtonLink to="/universities" variant="outline" size="sm">
              <span>{t.home.viewAllUniversities}</span>
              <ArrowRight className="rtl-flip h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          {loading ? (
            <CardGridSkeleton count={3} />
          ) : (
            <div className="space-y-6">
              {leadUniversity ? <FeaturedUniversitySpotlight university={leadUniversity} /> : null}
              {secondaryUniversities.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {secondaryUniversities.map((uni) => (
                    <UniversityCard key={uni.id} university={uni} />
                  ))}
                </div>
              ) : null}
            </div>
          )}
        </div>
      </section>

      {/* Popular Programs */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-14 sm:py-16">
        <div className="container-page">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 text-start">
            <div>
              <h2 className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {t.home.popularProgramsTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
                {t.home.popularProgramsSubtitle}
              </p>
            </div>
            <ButtonLink to="/programs" variant="outline" size="sm">
              <span>{t.home.viewAllPrograms}</span>
              <ArrowRight className="rtl-flip h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          {loading ? (
            <CardGridSkeleton count={4} />
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {popularPrograms.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Explore Academic Fields */}
      <section className="py-14 sm:py-16">
        <div className="container-page">
          <div className="mb-8 text-start">
            <h2 className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              {t.home.fieldsTitle}
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">
              {t.home.fieldsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {academicFields.map((field) => {
              const Icon = field.icon
              return (
                <Link
                  key={field.key}
                  to={`/programs?faculty=${encodeURIComponent(field.key)}`}
                  className="group flex items-start gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-start transition-colors hover:border-[var(--brand-navy)] dark:hover:border-[var(--brand-gold)]"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-subtle)] text-[var(--brand-navy)] transition-colors group-hover:bg-[var(--brand-navy)] group-hover:text-white dark:text-[var(--brand-gold)] dark:group-hover:bg-[var(--brand-gold)] dark:group-hover:text-[var(--text-on-gold)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">{field.title}</h3>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">{field.desc}</p>
                  </div>
                  <ArrowRight
                    className="rtl-flip mt-1 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* How IdeoLearn Helps (Sequential 4-Step Workflow) */}
      {stepsSection ? (
        <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 py-14 sm:py-16">
          <div className="container-page">
            <div className="mb-10 max-w-2xl text-start">
              <h2 className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {pick(stepsSection.titleEn, stepsSection.titleAr)}
              </h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">
                {pick(stepsSection.subtitleEn, stepsSection.subtitleAr)}
              </p>
            </div>

            <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {(stepsSection.steps ?? []).map((step, index) => (
                <li
                  key={`${step.titleEn}-${index}`}
                  className="flex flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-start"
                >
                  <span className="font-numeric inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--brand-navy)] text-xs font-extrabold text-[#FFC301]">
                    {lang === 'ar' ? index + 1 : `0${index + 1}`}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[var(--text-primary)]">
                    {pick(step.titleEn, step.titleAr)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {pick(step.descriptionEn, step.descriptionAr)}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* Student Support Categories (No Public Prices) */}
      <section className="py-14 sm:py-16">
        <div className="container-page">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 text-start">
            <div>
              <h2 className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {t.home.studentSupportTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
                {t.home.studentSupportSubtitle}
              </p>
            </div>
            <ButtonLink to="/services" variant="outline" size="sm">
              <span>{t.home.viewAllServices}</span>
              <ArrowRight className="rtl-flip h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {services.map((srv) => (
              <Card key={srv.id} className="flex flex-col justify-between p-6 text-start">
                <div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {pick(srv.titleEn, srv.titleAr)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {pick(srv.shortDescEn ?? srv.descriptionEn, srv.shortDescAr ?? srv.descriptionAr)}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <Link
                    to="/services"
                    className="text-sm font-semibold text-[var(--brand-navy)] dark:text-[var(--brand-gold)] hover:underline"
                  >
                    {t.common.learnMore}
                  </Link>
                  <WhatsAppButton
                    size="sm"
                    variant="outline"
                    label={t.common.askWhatsApp}
                    message={pick(srv.whatsappMessageEn, srv.whatsappMessageAr)}
                  />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles (if enabled in SiteSettings) */}
      {siteSettings.articlesEnabled && articles.length > 0 ? (
        <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-14 sm:py-16">
          <div className="container-page">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 text-start">
              <div>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  {t.home.latestArticlesTitle}
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
                  {t.home.latestArticlesSubtitle}
                </p>
              </div>
              <ButtonLink to="/articles" variant="outline" size="sm">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>{t.home.viewAllArticles}</span>
              </ButtonLink>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* FAQs Preview */}
      {siteSettings.faqsEnabled && faqs.length > 0 ? (
        <section className="border-t border-[var(--border-subtle)] py-14 sm:py-16">
          <div className="container-page">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="text-start lg:col-span-4">
                <h2 className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  {t.home.faqsTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {t.home.faqsSubtitle}
                </p>
                <div className="mt-6">
                  <ButtonLink to="/faqs" variant="outline" size="md">
                    <span>{t.home.viewAllFaqs}</span>
                    <ArrowRight className="rtl-flip h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>
              <div className="lg:col-span-8">
                <Accordion.Root defaultOpenIds={[faqs[0]?.id ?? '']}>
                  {faqs.map((faq) => (
                    <Accordion.Item key={faq.id} id={faq.id}>
                      <Accordion.Trigger
                        meta={<Badge tone="neutral">{pick(faq.categoryEn, faq.categoryAr)}</Badge>}
                      >
                        {pick(faq.questionEn, faq.questionAr)}
                      </Accordion.Trigger>
                      <Accordion.Content>
                        {pick(faq.answerEn, faq.answerAr)}
                      </Accordion.Content>
                    </Accordion.Item>
                  ))}
                </Accordion.Root>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Final Contact CTA + Informational Alert */}
      <section className="container-page pt-4">
        {pick(siteSettings.legalNoticeEn, siteSettings.legalNoticeAr).trim() ? (
          <Alert tone="info" className="mb-8">
            {pick(siteSettings.legalNoticeEn, siteSettings.legalNoticeAr)}
          </Alert>
        ) : null}

        <div className="overflow-hidden rounded-2xl bg-[#211D43] px-6 py-10 text-white shadow-md sm:px-10 sm:py-12">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl text-start">
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                {t.home.finalCtaTitle}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D1CDE6] sm:text-base">
                {t.home.finalCtaSubtitle}
              </p>
            </div>
            <WhatsAppButton
              size="lg"
              variant="accent"
              label={t.home.finalCtaButton}
              className="shrink-0"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
