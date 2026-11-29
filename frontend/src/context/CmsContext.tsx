import {
  createContext,
  use,
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import { appendAuditLog, getDb, subscribeDb } from '@/services/mockDatabase'
import type { AdminSession, PageSection, SiteSettings } from '@/types/domain'

interface CmsContextValue {
  adminSession: AdminSession | null
  siteSettings: SiteSettings
  pageSections: PageSection[]
  dbRevision: number
  loginAdmin: (email: string, password: string, simulateError?: boolean) => Promise<void>
  logoutAdmin: () => void
}

const SESSION_KEY = 'ideolearn.demoAdminSession'
const CmsContext = createContext<CmsContextValue | null>(null)

function readInitialSession(): AdminSession | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    if (!raw) return null
    return JSON.parse(raw) as AdminSession
  } catch {
    return null
  }
}

export function CmsProvider({ children }: { children: ReactNode }) {
  const [adminSession, setAdminSession] = useState<AdminSession | null>(readInitialSession)
  const dbSnapshot = useSyncExternalStore(subscribeDb, getDb, getDb)
  const [dbRevision, setDbRevision] = useState(0)

  useEffect(() => {
    setDbRevision((r) => r + 1)
  }, [dbSnapshot])

  const loginAdmin = useCallback(async (email: string, password: string, simulateError = false) => {
    await new Promise((resolve) => window.setTimeout(resolve, 420))
    if (simulateError) {
      throw new Error('SIMULATED_AUTH_ERROR')
    }
    if (!email.includes('@') || password.trim().length < 6) {
      throw new Error('INVALID_CREDENTIALS')
    }
    const session: AdminSession = {
      email: email.trim(),
      displayName: 'IdeoLearn Demo Admin',
      loggedInAt: new Date().toISOString(),
    }
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(session))
    } catch {
      // ignore storage errors
    }
    setAdminSession(session)
    appendAuditLog('LOGIN', 'auth', 'admin-demo', { mode: 'simulated-frontend-session' }, session.email)
  }, [])

  const logoutAdmin = useCallback(() => {
    try {
      sessionStorage.removeItem(SESSION_KEY)
    } catch {
      // ignore
    }
    setAdminSession(null)
  }, [])

  return (
    <CmsContext
      value={{
        adminSession,
        siteSettings: dbSnapshot.siteSettings,
        pageSections: dbSnapshot.pageSections,
        dbRevision,
        loginAdmin,
        logoutAdmin,
      }}
    >
      {children}
    </CmsContext>
  )
}

export function useCms(): CmsContextValue {
  const ctx = use(CmsContext)
  if (!ctx) throw new Error('useCms must be used within CmsProvider')
  return ctx
}
