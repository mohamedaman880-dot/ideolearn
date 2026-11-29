import { ArrowLeft, Eye, EyeOff, Globe, Lock, Moon, Sparkles, Sun } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Alert } from '@/components/ui/Alert'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { FieldWrapper, Input } from '@/components/ui/FormControls'
import { PageTransition } from '@/components/ui/PageTransition'
import { useCms } from '@/context/CmsContext'
import { useLanguage } from '@/context/LanguageContext'
import { useTheme } from '@/context/ThemeContext'

export function AdminLoginPage() {
  const { adminSession, loginAdmin } = useCms()
  const { toggleLang, t } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [simulateError, setSimulateError] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({})

  if (adminSession) {
    return <Navigate to="/admin" replace />
  }

  const fromPath = (location.state as { from?: string } | null)?.from || '/admin'

  const handleFillDemo = () => {
    setEmail('admin@ideolearn-demo.example')
    setPassword('IdeoLearnDemo#2026')
    setFieldErrors({})
    setFormError(null)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const nextErrors: { email?: string; password?: string } = {}
    if (!email.trim() || !email.includes('@')) {
      nextErrors.email = t.admin.login.errorInvalid
    }
    if (password.trim().length < 6) {
      nextErrors.password = t.admin.login.errorInvalid
    }
    setFieldErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setLoading(true)
    setFormError(null)
    try {
      await loginAdmin(email, password, simulateError)
      navigate(fromPath, { replace: true })
    } catch (err) {
      const code = err instanceof Error ? err.message : ''
      setFormError(
        code === 'SIMULATED_AUTH_ERROR' ? t.admin.login.errorSimulated : t.admin.login.errorInvalid
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageTransition className="flex min-h-screen flex-col justify-center bg-[var(--bg-canvas)] px-4 py-10">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="rtl-flip h-4 w-4" aria-hidden="true" />
            <span>{t.admin.login.backToPublic}</span>
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 text-xs font-semibold cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.nav.switchLanguage}</span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? t.nav.switchToDark : t.nav.switchToLight}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] cursor-pointer"
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4 text-[#FFC301]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <Card className="p-6 sm:p-8 shadow-md">
          <div className="mb-6 flex flex-col items-start text-start">
            <BrandLogo size="md" />
            <h1 className="mt-5 text-2xl font-extrabold text-[var(--text-primary)]">
              {t.admin.login.title}
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.admin.login.subtitle}
            </p>
          </div>

          <Alert tone="info" title={t.admin.login.demoHintTitle} className="mb-5">
            <p>{t.admin.login.demoHintDesc}</p>
            <button
              type="button"
              onClick={handleFillDemo}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold underline cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.admin.login.fillDemo}</span>
            </button>
          </Alert>

          {formError ? (
            <Alert tone="danger" className="mb-5">
              {formError}
            </Alert>
          ) : null}

          <form onSubmit={handleSubmit} noValidate className="space-y-4 text-start">
            <FieldWrapper
              id="admin-email"
              label={t.admin.login.emailLabel}
              error={fieldErrors.email}
              required
            >
              <Input
                id="admin-email"
                type="email"
                dir="ltr"
                autoComplete="email"
                value={email}
                hasError={Boolean(fieldErrors.email)}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@ideolearn-demo.example"
              />
            </FieldWrapper>

            <FieldWrapper
              id="admin-password"
              label={t.admin.login.passwordLabel}
              error={fieldErrors.password}
              required
            >
              <div className="relative flex items-center">
                <Input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  dir="ltr"
                  autoComplete="current-password"
                  value={password}
                  hasError={Boolean(fieldErrors.password)}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pe-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword ? t.admin.login.hidePassword : t.admin.login.showPassword
                  }
                  className="absolute end-1.5 inline-flex h-8 w-8 items-center justify-center rounded-md text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </FieldWrapper>

            <label className="flex cursor-pointer items-center gap-2 pt-1 text-xs text-[var(--text-muted)]">
              <input
                type="checkbox"
                checked={simulateError}
                onChange={(e) => setSimulateError(e.target.checked)}
                className="h-4 w-4 rounded border-[var(--border-default)]"
              />
              <span>{t.admin.login.simulateErrorToggle}</span>
            </label>

            <Button type="submit" variant="primary" size="lg" isLoading={loading} className="w-full">
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>{loading ? t.admin.login.signingIn : t.admin.login.signIn}</span>
            </Button>
          </form>
        </Card>
      </div>
    </PageTransition>
  )
}
