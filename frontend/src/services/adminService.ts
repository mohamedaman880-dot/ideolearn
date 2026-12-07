import { api } from '@/lib/api'
import {
  buildQueryString,
  mapProgramFromApi,
  mapUniversityFromApi,
  toProgramApiPayload,
  toUniversityApiPayload,
  mapServiceFromApi,
  mapArticleFromApi,
  mapFaqFromApi,
  toServiceApiPayload,
  toArticleApiPayload,
  toFaqApiPayload,
  type BackendProgram,
  type BackendUniversity,
  type BackendService,
  type BackendArticle,
  type BackendFaq,

} from '@/services/catalogMappers'
import { appendAuditLog, delayMock, getDb, persistDb } from '@/services/mockDatabase'
import type {
  Article,
  AuditLog,
  Faq,
  MediaAsset,
  MediaFolder,
  PageSection,
  Program,
  ProgramWithUniversity,
  Service,
  SiteSettings,
  University,
} from '@/types/domain'
import type {
  AdminAuditQuery,
  AdminDataGateway,
  AdminListQuery,
  DashboardSummary,
  PaginatedResult,
} from '@/types/services'


function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
}

export const adminService: AdminDataGateway = {
  async getDashboardSummary(): Promise<DashboardSummary> {
    await delayMock(110)
    const db = getDb()

    const countStatus = <T extends { status: 'DRAFT' | 'PUBLISHED' }>(items: T[]) => {
      const published = items.filter((i) => i.status === 'PUBLISHED').length
      const draft = items.length - published
      return { published, draft, total: items.length }
    }

    return {
      counts: {
        universities: countStatus(db.universities),
        programs: countStatus(db.programs),
        services: countStatus(db.services),
        articles: countStatus(db.articles),
        faqs: countStatus(db.faqs),
        mediaAssets: db.mediaAssets.length,
      },
      recentActivity: db.auditLogs.slice(0, 8),
    }
  },

  async listUniversities(query: AdminListQuery = {}): Promise<University[]> {
    const qs = buildQueryString({
      q: query.q?.trim(),
      status: query.status,
    })
    const rawList = await api.get<BackendUniversity[]>(`/admin/universities${qs}`)
    return rawList.map(mapUniversityFromApi)
  },

  async saveUniversity(input): Promise<University> {
    const payload = toUniversityApiPayload(input)
    const raw = input.id
      ? await api.patch<BackendUniversity>(
          `/admin/universities/${encodeURIComponent(input.id)}`,
          payload
        )
      : await api.post<BackendUniversity>('/admin/universities', payload)
    return mapUniversityFromApi(raw)
  },

  async deleteUniversity(id: string): Promise<void> {
    await api.delete(`/admin/universities/${encodeURIComponent(id)}`)
  },

  async listPrograms(query: AdminListQuery & { universityId?: string } = {}): Promise<ProgramWithUniversity[]> {
    const qs = buildQueryString({
      q: query.q?.trim(),
      universityId: query.universityId,
      status: query.status,
      page: 1,
      limit: 100,
    })
    const rawList = await api.get<BackendProgram[]>(`/admin/programs${qs}`)
    return rawList.map((p) => mapProgramFromApi(p))
  },

  async saveProgram(input): Promise<Program> {
    const payload = toProgramApiPayload(input)
    const raw = input.id
      ? await api.patch<BackendProgram>(`/admin/programs/${encodeURIComponent(input.id)}`, payload)
      : await api.post<BackendProgram>('/admin/programs', payload)
    return mapProgramFromApi(raw)
  },

  async deleteProgram(id: string): Promise<void> {
    await api.delete(`/admin/programs/${encodeURIComponent(id)}`)
  },

  async listServices(): Promise<Service[]> {
    const rawList = await api.get<BackendService[]>(`/admin/services`)
    return rawList.map(mapServiceFromApi)
  },

  async saveService(input): Promise<Service> {
    const payload = toServiceApiPayload(input)
    const raw = input.id
      ? await api.patch<BackendService>(`/admin/services/${encodeURIComponent(input.id)}`, payload)
      : await api.post<BackendService>('/admin/services', payload)
    return mapServiceFromApi(raw)
  },

  async deleteService(id: string): Promise<void> {
    await api.delete(`/admin/services/${encodeURIComponent(id)}`)
  },

  async listArticles(query: AdminListQuery = {}): Promise<Article[]> {
    const qs = buildQueryString({
      q: query.q?.trim(),
      status: query.status,
      page: 1,
      limit: 100,
    })
    const rawList = await api.get<BackendArticle[]>(`/admin/articles${qs}`)
    return rawList.map(mapArticleFromApi)
  },

  async saveArticle(input): Promise<Article> {
    const payload = toArticleApiPayload(input)

    const raw = input.id
      ? await api.patch<BackendArticle>(
          `/admin/articles/${encodeURIComponent(input.id)}`,
          payload
        )
      : await api.post<BackendArticle>('/admin/articles', payload)

    return mapArticleFromApi(raw)
  },

  async deleteArticle(id: string): Promise<void> {
    await api.delete(`/admin/articles/${encodeURIComponent(id)}`)
  },

  async listFaqs(): Promise<Faq[]> {
    const rawList = await api.get<BackendFaq[]>(`/admin/faqs`)
    return rawList.map(mapFaqFromApi)
  },

  async saveFaq(input): Promise<Faq> {
    const payload = toFaqApiPayload(input)
    const raw = input.id
      ? await api.patch<BackendFaq>(`/admin/faqs/${encodeURIComponent(input.id)}`, payload)
      : await api.post<BackendFaq>('/admin/faqs', payload)
    return mapFaqFromApi(raw)
  },

  async deleteFaq(id: string): Promise<void> {
    await api.delete(`/admin/faqs/${encodeURIComponent(id)}`)
  },

  async listMedia(): Promise<MediaAsset[]> {
    await delayMock(90)
    return [...getDb().mediaAssets].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  },

  async uploadMedia(input: {
    file: File
    folder: MediaFolder
    altTextEn: string
    altTextAr: string
    dataUrl: string
  }): Promise<MediaAsset> {
    await delayMock(200)
    const db = getDb()
    const cleanName = input.file.name.replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase()
    const asset: MediaAsset = {
      id: makeId('med'),
      filename: cleanName,
      storagePath: `${input.folder}/${Date.now()}-${cleanName}`,
      publicUrl: input.dataUrl,
      mimeType: input.file.type || 'image/png',
      sizeBytes: input.file.size,
      folder: input.folder,
      altTextEn: input.altTextEn.trim() || cleanName,
      altTextAr: input.altTextAr.trim() || cleanName,
      createdAt: new Date().toISOString(),
    }
    persistDb({
      ...db,
      mediaAssets: [asset, ...db.mediaAssets],
    })
    appendAuditLog('CREATE', 'media', asset.id, {
      filename: asset.filename,
      folder: asset.folder,
      sizeBytes: asset.sizeBytes,
    })
    return asset
  },

  async deleteMedia(id: string): Promise<void> {
    await delayMock(110)
    const db = getDb()
    const target = db.mediaAssets.find((m) => m.id === id)
    if (!target) return
    persistDb({
      ...db,
      mediaAssets: db.mediaAssets.filter((m) => m.id !== id),
    })
    appendAuditLog('DELETE', 'media', id, { filename: target.filename })
  },

  async listPageSections(): Promise<PageSection[]> {
    await delayMock(90)
    return [...getDb().pageSections].sort((a, b) => a.displayOrder - b.displayOrder)
  },

  async savePageSection(section: PageSection): Promise<PageSection> {
    await delayMock(140)
    const db = getDb()
    const updated: PageSection = {
      ...section,
      updatedAt: new Date().toISOString(),
    }
    persistDb({
      ...db,
      pageSections: db.pageSections.map((s) => (s.id === section.id ? updated : s)),
    })
    appendAuditLog('UPDATE', 'page_section', updated.id, {
      sectionKey: updated.sectionKey,
      status: updated.status,
    })
    return updated
  },

  async getSiteSettings(): Promise<SiteSettings> {
    await delayMock(80)
    return getDb().siteSettings
  },

  async saveSiteSettings(settings: SiteSettings): Promise<SiteSettings> {
    await delayMock(140)
    const db = getDb()
    const updated: SiteSettings = {
      ...settings,
      updatedAt: new Date().toISOString(),
    }
    persistDb({
      ...db,
      siteSettings: updated,
    })
    appendAuditLog('UPDATE', 'site_settings', 'default', {
      articlesEnabled: updated.articlesEnabled,
      faqsEnabled: updated.faqsEnabled,
      announcementEnabled: updated.announcementEnabled,
    })
    return updated
  },

  async listAuditLogs(query: AdminAuditQuery = {}): Promise<PaginatedResult<AuditLog>> {
    await delayMock(90)
    let items = [...getDb().auditLogs]
    if (query.action && query.action !== 'ALL') {
      items = items.filter((l) => l.action === query.action)
    }
    if (query.entityType && query.entityType !== 'ALL') {
      items = items.filter((l) => l.entityType === query.entityType)
    }
    items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    const page = Math.max(1, query.page ?? 1)
    const limit = Math.max(1, query.limit ?? 10)
    const total = items.length
    const totalPages = Math.max(1, Math.ceil(total / limit))
    const start = (page - 1) * limit
    return {
      items: items.slice(start, start + limit),
      meta: { page, limit, total, totalPages },
    }
  },
}
