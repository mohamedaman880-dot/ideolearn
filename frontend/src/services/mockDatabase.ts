import {
  INITIAL_ARTICLES,
  INITIAL_AUDIT_LOGS,
  INITIAL_FAQS,
  INITIAL_PAGE_SECTIONS,
  INITIAL_PROGRAMS,
  INITIAL_SITE_SETTINGS,
  INITIAL_UNIVERSITIES,
  SAMPLE_MEDIA_ASSETS,
} from '@/data/mockData'
import type {
  Article,
  AuditAction,
  AuditEntityType,
  AuditLog,
  Faq,
  MediaAsset,
  PageSection,
  Program,
  Service,
  SiteSettings,
  University,
} from '@/types/domain'
import { INITIAL_SERVICES } from '@/data/mockData'

export interface MockDatabaseSnapshot {
  version: number
  universities: University[]
  programs: Program[]
  services: Service[]
  articles: Article[]
  faqs: Faq[]
  mediaAssets: MediaAsset[]
  pageSections: PageSection[]
  siteSettings: SiteSettings
  auditLogs: AuditLog[]
}

const STORAGE_KEY = 'ideolearn.mockdb.v1'
const DB_VERSION = 1

function createDefaultSnapshot(): MockDatabaseSnapshot {
  return {
    version: DB_VERSION,
    universities: structuredClone(INITIAL_UNIVERSITIES),
    programs: structuredClone(INITIAL_PROGRAMS),
    services: structuredClone(INITIAL_SERVICES),
    articles: structuredClone(INITIAL_ARTICLES),
    faqs: structuredClone(INITIAL_FAQS),
    mediaAssets: structuredClone(SAMPLE_MEDIA_ASSETS),
    pageSections: structuredClone(INITIAL_PAGE_SECTIONS),
    siteSettings: structuredClone(INITIAL_SITE_SETTINGS),
    auditLogs: structuredClone(INITIAL_AUDIT_LOGS),
  }
}

function loadSnapshot(): MockDatabaseSnapshot {
  if (typeof window === 'undefined') return createDefaultSnapshot()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return createDefaultSnapshot()
    const parsed = JSON.parse(raw) as Partial<MockDatabaseSnapshot>
    if (parsed.version !== DB_VERSION || !Array.isArray(parsed.universities)) {
      return createDefaultSnapshot()
    }
    return {
      version: DB_VERSION,
      universities: parsed.universities ?? INITIAL_UNIVERSITIES,
      programs: parsed.programs ?? INITIAL_PROGRAMS,
      services: parsed.services ?? INITIAL_SERVICES,
      articles: parsed.articles ?? INITIAL_ARTICLES,
      faqs: parsed.faqs ?? INITIAL_FAQS,
      mediaAssets: parsed.mediaAssets ?? SAMPLE_MEDIA_ASSETS,
      pageSections: parsed.pageSections ?? INITIAL_PAGE_SECTIONS,
      siteSettings: parsed.siteSettings ?? INITIAL_SITE_SETTINGS,
      auditLogs: parsed.auditLogs ?? INITIAL_AUDIT_LOGS,
    }
  } catch {
    return createDefaultSnapshot()
  }
}

let memoryDb: MockDatabaseSnapshot = loadSnapshot()
const listeners = new Set<() => void>()

export function getDb(): MockDatabaseSnapshot {
  return memoryDb
}

export function persistDb(next: MockDatabaseSnapshot): void {
  memoryDb = next
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Ignore quota exceeded when storing large data-URL uploads locally; in-memory state stays intact
    }
  }
  listeners.forEach((listener) => listener())
}

export function resetMockDb(): void {
  persistDb(createDefaultSnapshot())
}

export function subscribeDb(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function appendAuditLog(
  action: AuditAction,
  entityType: AuditEntityType,
  entityId: string | null,
  details: Record<string, unknown>,
  adminEmail = 'admin@ideolearn-demo.example'
): AuditLog {
  const entry: AuditLog = {
    id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    adminEmail,
    action,
    entityType,
    entityId,
    details,
    createdAt: new Date().toISOString(),
  }
  const db = getDb()
  persistDb({
    ...db,
    auditLogs: [entry, ...db.auditLogs],
  })
  return entry
}

export function delayMock(ms = 140): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}
