import {
  Activity,
  BookOpen,
  Building2,
  ExternalLink,
  FileText,
  Globe,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Sparkles,
  Sun,
  UserCheck,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, Navigate, NavLink, Outlet, useLocation } from 'react-router-dom'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { PageTransition } from '@/components/ui/PageTransition'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/context/LanguageContext'
import { useTheme } from '@/context/ThemeContext'
import { cn } from '@/lib/utils'

export function AdminLayout() {
  const { admin, isAuthenticated, isLoading, logout, refreshSession } = useAuth()
  const { lang, toggleLang, t } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  useEffect(() => {
    setMobileDrawerOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      void refreshSession({ silent: true })
    }
  }, [isLoading, isAuthenticated, location.pathname, refreshSession])

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[var(--bg-canvas)] px-4 text-center">
        <Loader2 className="h-7 w-7 animate-spin text-[var(--brand-navy)] dark:text-[var(--brand-gold)]" aria-hidden="true" />
        <p className="text-sm font-medium text-[var(--text-secondary)]">
          {t.admin.login.verifyingSession}
        </p>
      </div>
    )
  }

  if (!admin) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  }

  const handleLogout = async () => {
    setLoggingOut(true)
    try {
      await logout()
    } finally {
      setLoggingOut(false)
    }
  }

  const navLinks = [
    { to: '/admin', label: t.admin.nav.dashboard, icon: LayoutDashboard, end: true },
    { to: '/admin/universities', label: t.admin.nav.universities, icon: Building2 },
    { to: '/admin/programs', label: t.admin.nav.programs, icon: BookOpen },
    { to: '/admin/services', label: t.admin.nav.services, icon: Sparkles },
    { to: '/admin/articles', label: t.admin.nav.articles, icon: FileText },
    { to: '/admin/faqs', label: t.admin.nav.faqs, icon: HelpCircle },
    { to: '/admin/media', label: t.admin.nav.media, icon: ImageIcon },
    { to: '/admin/sections', label: t.admin.nav.sections, icon: Layers },
    { to: '/admin/settings', label: t.admin.nav.settings, icon: Settings },
    { to: '/admin/audit-logs', label: t.admin.nav.auditLogs, icon: Activity },
  ]

  const currentNav =
    navLinks.find((item) =>
      item.end ? location.pathname === item.to : location.pathname.startsWith(item.to)
    ) ?? navLinks[0]

  const sidebarContent = (isCollapsed: boolean) => (
    <div className="flex h-full flex-col bg-[#211D43] text-white">
      <div className="flex h-[70px] items-center justify-between gap-2 border-b border-white/10 px-4">
        <Link to="/admin" className="min-w-0">
          <BrandLogo size="sm" showText={!isCollapsed} inverted />
        </Link>
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          aria-label={isCollapsed ? t.admin.topbar.expandSidebar : t.admin.topbar.collapseSidebar}
          className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 text-white/80 hover:bg-white/10 hover:text-white lg:inline-flex cursor-pointer"
        >
          {isCollapsed ? (
            <PanelLeftOpen className="rtl-flip h-4 w-4" aria-hidden="true" />
          ) : (
            <PanelLeftClose className="rtl-flip h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      <nav aria-label={t.nav.adminNavLabel} className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navLinks.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              title={isCollapsed ? item.label : undefined}
              className={({ isActive }) =>
                cn(
                  'flex min-h-10 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isCollapsed && 'justify-center px-2',
                  isActive
                    ? 'bg-[#FFC301] font-semibold text-[#181533]'
                    : 'text-[#D6D3EB] hover:bg-white/10 hover:text-white'
                )
              }
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {!isCollapsed ? <span className="truncate">{item.label}</span> : null}
            </NavLink>
          )
        })}
      </nav>

      {!isCollapsed ? (
        <div className="border-t border-white/10 p-4 text-start">
          <p className="text-xs font-semibold text-[#FFC301]">{t.admin.brandSubtitle}</p>
          <p className="mt-1 truncate text-xs text-[#C4C0DF]">{admin.email}</p>
        </div>
      ) : null}
    </div>
  )

  return (
    <div className="flex min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={cn(
          'hidden shrink-0 border-e border-[var(--border-subtle)] transition-[width] duration-200 lg:block',
          collapsed ? 'w-[74px]' : 'w-64'
        )}
      >
        <div className="sticky top-0 h-screen">{sidebarContent(collapsed)}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileDrawerOpen ? (
        <div className="fixed inset-0 z-[75] flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#100e24]/65"
            onClick={() => setMobileDrawerOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full w-72 max-w-[85vw] shadow-xl">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(false)}
              aria-label={t.common.close}
              className="absolute top-4 end-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            {sidebarContent(false)}
          </div>
        </div>
      ) : null}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex min-h-[70px] flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-4 py-2.5 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label={t.admin.topbar.mobileMenu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-default)] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="min-w-0 text-start">
              <Breadcrumbs
                items={[
                  { label: t.admin.nav.dashboard, to: '/admin' },
                  ...(currentNav.to !== '/admin' ? [{ label: currentNav.label }] : []),
                ]}
                className="text-xs"
              />
              <h1 className="font-display truncate text-base font-bold text-[var(--text-primary)] sm:text-lg">
                {currentNav.label}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              title={admin.email}
              className="hidden items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs sm:inline-flex"
            >
              <UserCheck className="h-3.5 w-3.5 text-[var(--brand-navy)] dark:text-[var(--brand-gold)]" aria-hidden="true" />
              <span className="font-semibold text-[var(--text-primary)]">{t.admin.topbar.adminRole}</span>
            </div>

            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-default)] px-2.5 text-xs font-semibold hover:bg-[var(--bg-subtle)] cursor-pointer"
              aria-label={lang === 'en' ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية'}
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.nav.switchLanguage}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? t.nav.switchToDark : t.nav.switchToLight}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-default)] hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4 text-[#FFC301]" aria-hidden="true" />
              )}
            </button>

            <Link
              to="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-default)] px-3 text-xs font-semibold hover:bg-[var(--bg-subtle)]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t.admin.topbar.viewLiveSite}</span>
            </Link>

            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              isLoading={loggingOut}
              className="h-9 px-3 text-xs"
            >
              <LogOut className="rtl-flip h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t.admin.topbar.logout}</span>
            </Button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-[1320px]">
            <PageTransition>
              <Outlet />
            </PageTransition>
          </div>
        </main>
      </div>
    </div>
  )
}
