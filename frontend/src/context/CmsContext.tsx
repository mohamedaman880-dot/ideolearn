import {
  createContext,
  use,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import { getDb, subscribeDb } from '@/services/mockDatabase'
import type { PageSection, SiteSettings } from '@/types/domain'

interface CmsContextValue {
  siteSettings: SiteSettings
  pageSections: PageSection[]
  dbRevision: number
}

const CmsContext = createContext<CmsContextValue | null>(null)

export function CmsProvider({ children }: { children: ReactNode }) {
  const dbSnapshot = useSyncExternalStore(subscribeDb, getDb, getDb)
  const [dbRevision, setDbRevision] = useState(0)

  useEffect(() => {
    setDbRevision((r) => r + 1)
  }, [dbSnapshot])

  return (
    <CmsContext
      value={{
        siteSettings: dbSnapshot.siteSettings,
        pageSections: dbSnapshot.pageSections,
        dbRevision,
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
