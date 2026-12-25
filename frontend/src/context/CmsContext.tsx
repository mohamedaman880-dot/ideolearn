import {
  createContext,
  use,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { publicService } from '@/services/publicService'
import type { PageSection, SiteSettings } from '@/types/domain'

interface CmsContextValue {
  siteSettings: SiteSettings
  pageSections: PageSection[]
  dbRevision: number
  refreshCms: () => Promise<void>
}

const CmsContext = createContext<CmsContextValue | null>(null)

const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: 'default',
  whatsappNumber: '+250798662460',
  phoneNumber: '+250798662460',
  email: '',
  addressEn: 'Kigali, Rwanda',
  addressAr: 'كيغالي، رواندا',
  socialLinks: {
    instagram: '',
    tiktok: '',
    x: '',
    linkedin: '',
    youtube: '',
  },
  announcementEnabled: false,
  announcementEn: '',
  announcementAr: '',
  announcementLink: '',
  accuracyNoticeEn: '',
  accuracyNoticeAr: '',
  legalNoticeEn: '',
  legalNoticeAr: '',
  articlesEnabled: true,
  faqsEnabled: true,
  updatedAt: '',
}

export function CmsProvider({ children }: { children: ReactNode }) {

const [siteSettings, setSiteSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS)

const [pageSections, setPageSections] = useState<PageSection[]>([])

  const [dbRevision, setDbRevision] = useState(0)

  const refreshCms = useCallback(async () => {
    try {
      const [settings, sections] = await Promise.all([
        publicService.getSiteSettings(),
        publicService.listPageSections(),
      ])
      setSiteSettings(settings)
      setPageSections(sections)
      setDbRevision((r) => r + 1)
    } catch {
      // Keep fallback/current state if the backend is unavailable
    }
  }, [])

  useEffect(() => {
    void refreshCms()
  }, [refreshCms])

  return (
    <CmsContext
      value={{
        siteSettings,
        pageSections,
        dbRevision,
        refreshCms,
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
