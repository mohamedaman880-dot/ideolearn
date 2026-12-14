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
  mapMediaFromApi,
  mapPageSectionFromApi,
  mapSiteSettingsFromApi,
  mapAuditLogFromApi,
  toPageSectionApiPayload,
  toSiteSettingsApiPayload,
  toServiceApiPayload,
  toArticleApiPayload,
  toFaqApiPayload,
  type BackendProgram,
  type BackendUniversity,
  type BackendService,
  type BackendArticle,
  type BackendFaq,
  type BackendMediaAsset,
  type BackendPageSection,
  type BackendSiteSettings,
  type BackendAuditLog,
  type BackendDashboardSummary,
} from '@/services/catalogMappers'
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

export const adminService: AdminDataGateway = {
  async getDashboardSummary(): Promise<DashboardSummary> {
    const raw = await api.get<BackendDashboardSummary>('/admin/dashboard')
    return {
      counts: raw.counts,
      recentActivity: (raw.recentActivity ?? []).map(mapAuditLogFromApi),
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
    const rawList = await api.get<BackendMediaAsset[]>('/admin/media?page=1&limit=100')
    return rawList.map(mapMediaFromApi)
  },

  async uploadMedia(input: {
    file: File
    folder: MediaFolder
    altTextEn: string
    altTextAr: string
    dataUrl: string
  }): Promise<MediaAsset> {
    const formData = new FormData()
    formData.append('file', input.file)
    formData.append('folder', input.folder)
    if (input.altTextEn.trim()) {
      formData.append('altTextEn', input.altTextEn.trim())
    }
    if (input.altTextAr.trim()) {
      formData.append('altTextAr', input.altTextAr.trim())
    }
    const raw = await api.upload<BackendMediaAsset>('/admin/media', formData)
    return mapMediaFromApi(raw)
  },

  async deleteMedia(id: string): Promise<void> {
    await api.delete(`/admin/media/${encodeURIComponent(id)}`)
  },

  async listPageSections(): Promise<PageSection[]> {
    const rawList = await api.get<BackendPageSection[]>('/admin/page-sections')
    return rawList.map(mapPageSectionFromApi)
  },

  async savePageSection(section: PageSection): Promise<PageSection> {
    const payload = toPageSectionApiPayload(section)
    const raw = await api.patch<BackendPageSection>(
      `/admin/page-sections/${encodeURIComponent(section.id)}`,
      payload
    )
    return mapPageSectionFromApi(raw)
  },

  async getSiteSettings(): Promise<SiteSettings> {
    const raw = await api.get<BackendSiteSettings>('/admin/site-settings')
    return mapSiteSettingsFromApi(raw)
  },

  async saveSiteSettings(settings: SiteSettings): Promise<SiteSettings> {
    const payload = toSiteSettingsApiPayload(settings)
    const raw = await api.patch<BackendSiteSettings>('/admin/site-settings', payload)
    return mapSiteSettingsFromApi(raw)
  },

  async listAuditLogs(query: AdminAuditQuery = {}): Promise<PaginatedResult<AuditLog>> {
    const page = Math.max(1, query.page ?? 1)
    const limit = Math.max(1, query.limit ?? 10)
    const hasFilter =
      (query.action && query.action !== 'ALL') ||
      (query.entityType && query.entityType !== 'ALL')

    if (!hasFilter) {
      const qs = buildQueryString({ page, limit })
      const res = await api.request<BackendAuditLog[]>(`/admin/audit-logs${qs}`)
      const items = res.data.map(mapAuditLogFromApi)
      const meta = res.meta ?? {
        page,
        limit,
        total: items.length,
        totalPages: Math.max(1, Math.ceil(items.length / limit)),
      }
      return {
        items,
        meta: {
          page: meta.page,
          limit: meta.limit,
          total: meta.total,
          totalPages: Math.max(1, meta.totalPages),
        },
      }
    }

    const rawList = await api.get<BackendAuditLog[]>('/admin/audit-logs?page=1&limit=100')
    let items = rawList.map(mapAuditLogFromApi)
    if (query.action && query.action !== 'ALL') {
      items = items.filter((l) => l.action === query.action)
    }
    if (query.entityType && query.entityType !== 'ALL') {
      items = items.filter((l) => l.entityType === query.entityType)
    }
    const total = items.length
    const totalPages = Math.max(1, Math.ceil(total / limit))
    const start = (page - 1) * limit
    return {
      items: items.slice(start, start + limit),
      meta: { page, limit, total, totalPages },
    }
  },
}
