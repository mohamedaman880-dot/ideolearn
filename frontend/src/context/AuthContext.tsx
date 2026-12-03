import {
  createContext,
  use,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLanguage } from '@/context/LanguageContext'
import { useToast } from '@/context/ToastContext'
import { api, ApiError, setUnauthorizedHandler } from '@/lib/api'
import type { AdminUser } from '@/types/domain'

interface RefreshSessionOptions {
  silent?: boolean
}

interface AuthContextValue {
  admin: AdminUser | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<AdminUser>
  logout: () => Promise<void>
  refreshSession: (options?: RefreshSessionOptions) => Promise<AdminUser | null>
}

interface AuthMeResponse {
  admin: AdminUser
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate()
  const location = useLocation()
  const { notify } = useToast()
  const { t } = useLanguage()

  const unauthorizedHandledRef = useRef(false)
  const currentPathRef = useRef(location.pathname)
  const sessionExpiredMessageRef = useRef(t.admin.login.sessionExpired)

  useEffect(() => {
    currentPathRef.current = location.pathname
  }, [location.pathname])

  useEffect(() => {
    sessionExpiredMessageRef.current = t.admin.login.sessionExpired
  }, [t.admin.login.sessionExpired])

  const refreshSession = useCallback(async (options: RefreshSessionOptions = {}) => {
    if (!options.silent) {
      setIsLoading(true)
    }

    try {
      const data = await api.get<AuthMeResponse>('/admin/auth/me', {
        skipUnauthorizedHandler: true,
      })
      unauthorizedHandledRef.current = false
      setAdmin(data.admin)
      return data.admin
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setAdmin(null)
      } else if (!options.silent) {
        setAdmin(null)
      }
      return null
    } finally {
      if (!options.silent) {
        setIsLoading(false)
      }
    }
  }, [])

  useEffect(() => {
    void refreshSession()
  }, [refreshSession])

  useEffect(() => {
    setUnauthorizedHandler(({ path }) => {
      if (path.startsWith('/admin/auth/login') || path.startsWith('/admin/auth/logout')) {
        return
      }

      setAdmin(null)

      if (unauthorizedHandledRef.current) {
        return
      }
      unauthorizedHandledRef.current = true

      const currentPath = currentPathRef.current
      if (currentPath.startsWith('/admin') && currentPath !== '/admin/login') {
        notify(sessionExpiredMessageRef.current, 'warning')
        void navigate('/admin/login', {
          replace: true,
          state: { from: currentPath },
        })
      }
    })

    return () => {
      setUnauthorizedHandler(null)
    }
  }, [navigate, notify])

  const login = useCallback(async (email: string, password: string) => {
    const data = await api.post<AuthMeResponse>(
      '/admin/auth/login',
      { email, password },
      { skipUnauthorizedHandler: true },
    )
    unauthorizedHandledRef.current = false
    setAdmin(data.admin)
    setIsLoading(false)
    return data.admin
  }, [])

  const logout = useCallback(async () => {
    try {
      await api.post('/admin/auth/logout', undefined, {
        skipUnauthorizedHandler: true,
      })
    } catch {
      // Clear local auth state and return to login even if the cookie already expired
    } finally {
      unauthorizedHandledRef.current = false
      setAdmin(null)
      setIsLoading(false)
      void navigate('/admin/login', { replace: true })
    }
  }, [navigate])

  return (
    <AuthContext
      value={{
        admin,
        isAuthenticated: admin !== null,
        isLoading,
        login,
        logout,
        refreshSession,
      }}
    >
      {children}
    </AuthContext>
  )
}

export function useAuth() {
  const ctx = use(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return ctx
}
