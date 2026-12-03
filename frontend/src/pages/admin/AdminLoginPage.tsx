import { ArrowLeft, Eye, EyeOff, Globe, Loader2, Lock, Moon, Sun } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Alert } from '@/components/ui/Alert'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { FieldWrapper, Input } from '@/components/ui/FormControls'
import { PageTransition } from '@/components/ui/PageTransition'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/context/LanguageContext'
import { useTheme } from '@/context/ThemeContext'
import { ApiError } from '@/lib/api'

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/

export function AdminLoginPage() {
  const { admin, isLoading: authLoading, login } = useAuth()
  const { toggleLang, t } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({})

  const fromPath = (location.state as { from?: string } | null)?.from || '/admin'

  if (authLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[var(--bg-canvas)] px-4 text-center">
        <Loader2 className="h-7 w-7 animate-spin text-[var(--brand-navy)] dark:text-[var(--brand-gold)]" aria-hidden="true" />
        <p className="text-sm font-medium text-[var(--text-secondary)]">
          {t.admin.login.verifyingSession}
        </p>
      </div>
    )
  }

  if (admin) {
    return <Navigate to={fromPath} replace />
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()
    const nextErrors: { email?: string; password?: string } = {}
    if (!normalizedEmail || !EMAIL_PATTERN.test(normalizedEmail)) {
      nextErrors.email = t.admin.login.errorInvalid
    }
    if (password.length < 1 || password.length > 128) {
      nextErrors.password = t.admin.login.errorInvalid
    }
    setFieldErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setFormError(null)
    try {
      await login(normalizedEmail, password)
      void navigate(fromPath, { replace: true })
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.status === 429 || err.code === 'RATE_LIMIT_EXCEEDED') {
          setFormError(t.admin.login.errorRateLimited)
        } else if (err.status === 401 || err.code === 'INVALID_CREDENTIALS') {
          setFormError(t.admin.login.errorCredentials)
        } else if (err.status === 0 || err.code === 'NETWORK_ERROR') {
          setFormError(t.admin.login.errorNetwork)
        } else {
          setFormError(err.message || t.admin.login.errorCredentials)
        }
      } else {
        setFormError(t.admin.login.errorNetwork)
      }
    } finally {
      setSubmitting(false)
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
                placeholder="admin@ideolearn.com"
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

            <Button type="submit" variant="primary" size="lg" isLoading={submitting} className="w-full">
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>{submitting ? t.admin.login.signingIn : t.admin.login.signIn}</span>
            </Button>
          </form>
        </Card>
      </div>
    </PageTransition>
  )
}
