import {
  ArrowUpRight,
  Globe,
  Megaphone,
  Menu,
  Moon,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { PageTransition } from '@/components/ui/PageTransition'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { useCms } from '@/context/CmsContext'
import { useLanguage } from '@/context/LanguageContext'
import { useTheme } from '@/context/ThemeContext'
import { cn } from '@/lib/utils'

export function PublicLayout() {
  const { siteSettings } = useCms()
  const { lang, toggleLang, pick, t } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname, location.search])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [mobileMenuOpen])

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/universities', label: t.nav.universities },
    { to: '/programs', label: t.nav.programs },
    { to: '/services', label: t.nav.services },
    ...(siteSettings.articlesEnabled ? [{ to: '/articles', label: t.nav.articles }] : []),
    ...(siteSettings.faqsEnabled ? [{ to: '/faqs', label: t.nav.faqs }] : []),
  ]

  const socialEntries = [
    { key: 'Instagram', url: siteSettings.socialLinks.instagram },
    { key: 'TikTok', url: siteSettings.socialLinks.tiktok },
    { key: 'X', url: siteSettings.socialLinks.x },
    { key: 'LinkedIn', url: siteSettings.socialLinks.linkedin },
    { key: 'YouTube', url: siteSettings.socialLinks.youtube },
  ].filter((item) => Boolean(item.url?.trim()))

  const announcementText = pick(siteSettings.announcementEn, siteSettings.announcementAr)

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-lg focus:bg-[var(--brand-gold)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--text-on-gold)]"
      >
        {t.nav.skipToContent}
      </a>

      {siteSettings.announcementEnabled && announcementText ? (
        <div className="border-b border-[#FFC301]/30 bg-[#211D43] text-white">
          <div className="container-page flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2 text-center text-xs sm:text-sm">
            <Megaphone className="h-3.5 w-3.5 shrink-0 text-[#FFC301]" aria-hidden="true" />
            <span className="text-white/95">{announcementText}</span>
            {siteSettings.announcementLink ? (
              <Link
                to={siteSettings.announcementLink}
                className="font-semibold text-[#FFC301] underline-offset-4 hover:underline"
              >
                {t.common.learnMore}
              </Link>
            ) : null}
          </div>
        </div>
      ) : null}

      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-md">
        <div className="container-page flex h-[76px] items-center justify-between gap-4">
          <Link to="/" className="shrink-0" aria-label={t.brand.name}>
            <BrandLogo size="md" />
          </Link>

          <nav aria-label={t.nav.primaryNavLabel} className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'relative rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors',
                    isActive
                      ? 'text-[var(--brand-navy)] dark:text-[var(--brand-gold)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-[var(--brand-gold)]"
                      />
                    ) : null}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)] cursor-pointer"
              aria-label={lang === 'en' ? 'Switch language to Arabic' : 'تبديل اللغة إلى الإنجليزية'}
            >
              <Globe className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
              <span>{t.nav.switchLanguage}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? t.nav.switchToDark : t.nav.switchToLight}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4 text-[#FFC301]" aria-hidden="true" />
              )}
            </button>

            <div className="hidden sm:block">
              <WhatsAppButton size="sm" variant="accent" label={t.nav.whatsappCta} />
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-primary)] lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen ? (
          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:hidden">
            <nav aria-label={t.nav.mobileNavLabel} className="container-page flex flex-col gap-1 py-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      'flex min-h-11 items-center rounded-lg px-3.5 text-sm font-semibold transition-colors',
                      isActive
                        ? 'bg-[var(--brand-navy)] text-white dark:bg-[var(--brand-gold)] dark:text-[var(--text-on-gold)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-3 border-t border-[var(--border-subtle)] pt-3">
                <WhatsAppButton size="md" variant="accent" className="w-full" />
              </div>
            </nav>
          </div>
        ) : null}
      </header>

      <main id="main-content" className="flex-1">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>

      <footer className="mt-16 border-t border-[#2E295C] bg-[#211D43] text-white">
        <div className="container-page py-12 sm:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            <div className="space-y-4 text-start lg:col-span-4">
              <Link to="/" className="inline-block">
                <BrandLogo size="md" inverted />
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-[#D1CDE6]">
                {pick(
                  'Bilingual educational consultancy directory helping prospective students understand universities, degree programs, and arrival steps in Rwanda.',
                  'منصة ودليل استشارات تعليمية ثنائي اللغة يساعد الطلاب على فهم الجامعات والبرامج الدراسية وخطوات الوصول إلى رواندا.'
                )}
              </p>
              <WhatsAppButton size="sm" variant="accent" />
            </div>

            <div className="space-y-3 text-start lg:col-span-2">
              <h2 className="text-sm font-bold text-[#FFC301]">{t.footer.navigation}</h2>
              <ul className="space-y-2.5 text-sm text-[#D1CDE6]">
                {navItems.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="transition-colors hover:text-white hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 text-start lg:col-span-3">
              <h2 className="text-sm font-bold text-[#FFC301]">{t.footer.explore}</h2>
              <ul className="space-y-2.5 text-sm text-[#D1CDE6]">
                <li>
                  <Link
                    to="/universities?featured=true"
                    className="transition-colors hover:text-white hover:underline"
                  >
                    {t.footer.openFeaturedUnis}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/programs?degree=BACHELOR"
                    className="transition-colors hover:text-white hover:underline"
                  >
                    {t.footer.openPrograms}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/programs?degree=MASTER"
                    className="transition-colors hover:text-white hover:underline"
                  >
                    {t.footer.openMasterPrograms}
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="transition-colors hover:text-white hover:underline">
                    {t.footer.openServices}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3 text-start lg:col-span-3">
              <h2 className="text-sm font-bold text-[#FFC301]">{t.footer.contactTitle}</h2>
              <dl className="space-y-2 text-sm text-[#D1CDE6]">
                <div>
                  <dt className="text-xs text-[#A5A0C4]">{t.footer.phoneLabel}</dt>
                  <dd dir="ltr" className="font-medium text-white text-start">
                    {siteSettings.phoneNumber || t.common.notSpecified}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#A5A0C4]">{t.footer.emailLabel}</dt>
                  <dd dir="ltr" className="break-all font-medium text-white text-start">
                    {siteSettings.email || t.common.notSpecified}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#A5A0C4]">{t.footer.addressLabel}</dt>
                  <dd className="font-medium text-white">
                    {pick(siteSettings.addressEn, siteSettings.addressAr) || t.common.notSpecified}
                  </dd>
                </div>
              </dl>
              {socialEntries.length > 0 ? (
                <div className="flex flex-wrap gap-2 pt-2">
                  {socialEntries.map((item) => (
                    <a
                      key={item.key}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-white/20 px-2.5 py-1 text-xs font-medium text-[#D1CDE6] hover:border-[#FFC301] hover:text-white"
                    >
                      <span>{item.key}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <div className="mt-10 rounded-xl border border-white/15 bg-[#171433]/80 p-4 text-start text-xs leading-relaxed text-[#C9C5E0]">
            <p className="font-semibold text-[#FFC301]">{t.footer.disclaimerTitle}</p>
            <p className="mt-1">{pick(siteSettings.accuracyNoticeEn, siteSettings.accuracyNoticeAr)}</p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[#B5B0D4]">
            <p>
              © {new Date().getFullYear()} {t.brand.copyright}
            </p>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3 py-1.5 font-semibold text-white/90 transition-colors hover:border-[#FFC301] hover:text-[#FFC301]"
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.nav.adminPortal}</span>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
