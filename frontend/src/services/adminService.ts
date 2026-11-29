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
    await delayMock(90)
    let items = [...getDb().universities]
    if (query.status && query.status !== 'ALL') {
      items = items.filter((u) => u.status === query.status)
    }
    if (query.q?.trim()) {
      const term = query.q.trim().toLowerCase()
      items = items.filter(
        (u) =>
          u.nameEn.toLowerCase().includes(term) ||
          u.nameAr.toLowerCase().includes(term) ||
          u.slug.toLowerCase().includes(term) ||
          u.city.toLowerCase().includes(term)
      )
    }
    return items.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
  },

  async saveUniversity(input): Promise<University> {
    await delayMock(150)
    const db = getDb()
    const now = new Date().toISOString()

    if (input.id) {
      const existing = db.universities.find((u) => u.id === input.id)
      if (!existing) throw new Error('University record not found')
      const updated: University = { ...existing, ...input, id: existing.id, updatedAt: now }
      persistDb({
        ...db,
        universities: db.universities.map((u) => (u.id === existing.id ? updated : u)),
      })
      appendAuditLog('UPDATE', 'university', updated.id, {
        slug: updated.slug,
        status: updated.status,
      })
      return updated
    }

    const created: University = {
      ...input,
      id: makeId('uni'),
      createdAt: now,
      updatedAt: now,
    }
    persistDb({
      ...db,
      universities: [created, ...db.universities],
    })
    appendAuditLog('CREATE', 'university', created.id, {
      slug: created.slug,
      status: created.status,
    })
    return created
  },

  async deleteUniversity(id: string): Promise<void> {
    await delayMock(120)
    const db = getDb()
    const target = db.universities.find((u) => u.id === id)
    if (!target) return
    const hasPrograms = db.programs.some((p) => p.universityId === id)
    if (hasPrograms) {
      throw new Error('Cannot delete a university while programs reference it. Delete or reassign its programs first.')
    }
    persistDb({
      ...db,
      universities: db.universities.filter((u) => u.id !== id),
    })
    appendAuditLog('DELETE', 'university', id, { slug: target.slug, nameEn: target.nameEn })
  },

  async listPrograms(query: AdminListQuery & { universityId?: string } = {}): Promise<ProgramWithUniversity[]> {
    await delayMock(100)
    const db = getDb()
    const uniMap = new Map(db.universities.map((u) => [u.id, u]))

    let items = db.programs
      .filter((p) => uniMap.has(p.universityId))
      .map((p) => {
        const u = uniMap.get(p.universityId)!
        return {
          ...p,
          university: {
            id: u.id,
            slug: u.slug,
            nameEn: u.nameEn,
            nameAr: u.nameAr,
            city: u.city,
            country: u.country,
            logoUrl: u.logoUrl,
            officialWebsiteUrl: u.officialWebsiteUrl,
          },
        }
      })

    if (query.status && query.status !== 'ALL') {
      items = items.filter((p) => p.status === query.status)
    }
    if (query.universityId && query.universityId !== 'ALL') {
      items = items.filter((p) => p.universityId === query.universityId)
    }
    if (query.q?.trim()) {
      const term = query.q.trim().toLowerCase()
      items = items.filter(
        (p) =>
          p.nameEn.toLowerCase().includes(term) ||
          p.nameAr.toLowerCase().includes(term) ||
          p.slug.toLowerCase().includes(term) ||
          p.university.nameEn.toLowerCase().includes(term)
      )
    }
    return items.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
  },

  async saveProgram(input): Promise<Program> {
    await delayMock(150)
    const db = getDb()
    const now = new Date().toISOString()

    if (input.id) {
      const existing = db.programs.find((p) => p.id === input.id)
      if (!existing) throw new Error('Program record not found')
      const updated: Program = { ...existing, ...input, id: existing.id, updatedAt: now }
      persistDb({
        ...db,
        programs: db.programs.map((p) => (p.id === existing.id ? updated : p)),
      })
      appendAuditLog('UPDATE', 'program', updated.id, {
        slug: updated.slug,
        universityId: updated.universityId,
        status: updated.status,
      })
      return updated
    }

    const created: Program = {
      ...input,
      id: makeId('prog'),
      createdAt: now,
      updatedAt: now,
    }
    persistDb({
      ...db,
      programs: [created, ...db.programs],
    })
    appendAuditLog('CREATE', 'program', created.id, {
      slug: created.slug,
      universityId: created.universityId,
      status: created.status,
    })
    return created
  },

  async deleteProgram(id: string): Promise<void> {
    await delayMock(120)
    const db = getDb()
    const target = db.programs.find((p) => p.id === id)
    if (!target) return
    persistDb({
      ...db,
      programs: db.programs.filter((p) => p.id !== id),
    })
    appendAuditLog('DELETE', 'program', id, { slug: target.slug, nameEn: target.nameEn })
  },

  async listServices(): Promise<Service[]> {
    await delayMock(90)
    return [...getDb().services].sort((a, b) => a.displayOrder - b.displayOrder)
  },

  async saveService(input): Promise<Service> {
    await delayMock(140)
    const db = getDb()
    const now = new Date().toISOString()

    if (input.id) {
      const existing = db.services.find((s) => s.id === input.id)
      if (!existing) throw new Error('Service record not found')
      const updated: Service = { ...existing, ...input, id: existing.id, updatedAt: now }
      persistDb({
        ...db,
        services: db.services.map((s) => (s.id === existing.id ? updated : s)),
      })
      appendAuditLog('UPDATE', 'service', updated.id, {
        titleEn: updated.titleEn,
        status: updated.status,
      })
      return updated
    }

    const created: Service = {
      ...input,
      id: makeId('srv'),
      createdAt: now,
      updatedAt: now,
    }
    persistDb({
      ...db,
      services: [...db.services, created],
    })
    appendAuditLog('CREATE', 'service', created.id, {
      titleEn: created.titleEn,
      status: created.status,
    })
    return created
  },

  async deleteService(id: string): Promise<void> {
    await delayMock(110)
    const db = getDb()
    const target = db.services.find((s) => s.id === id)
    if (!target) return
    persistDb({
      ...db,
      services: db.services.filter((s) => s.id !== id),
    })
    appendAuditLog('DELETE', 'service', id, { titleEn: target.titleEn })
  },

  async listArticles(query: AdminListQuery = {}): Promise<Article[]> {
    await delayMock(90)
    let items = [...getDb().articles]
    if (query.status && query.status !== 'ALL') {
      items = items.filter((a) => a.status === query.status)
    }
    if (query.q?.trim()) {
      const term = query.q.trim().toLowerCase()
      items = items.filter(
        (a) =>
          a.titleEn.toLowerCase().includes(term) ||
          a.titleAr.toLowerCase().includes(term) ||
          a.slug.toLowerCase().includes(term)
      )
    }
    return items.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
  },

  async saveArticle(input): Promise<Article> {
    await delayMock(150)
    const db = getDb()
    const now = new Date().toISOString()

    if (input.id) {
      const existing = db.articles.find((a) => a.id === input.id)
      if (!existing) throw new Error('Article not found')
      const updated: Article = {
        ...existing,
        ...input,
        id: existing.id,
        publishedAt:
          input.status === 'PUBLISHED' ? existing.publishedAt ?? now : input.publishedAt ?? null,
        updatedAt: now,
      }
      persistDb({
        ...db,
        articles: db.articles.map((a) => (a.id === existing.id ? updated : a)),
      })
      appendAuditLog('UPDATE', 'article', updated.id, {
        slug: updated.slug,
        status: updated.status,
      })
      return updated
    }

    const created: Article = {
      ...input,
      id: makeId('art'),
      publishedAt: input.status === 'PUBLISHED' ? input.publishedAt ?? now : null,
      createdAt: now,
      updatedAt: now,
    }
    persistDb({
      ...db,
      articles: [created, ...db.articles],
    })
    appendAuditLog('CREATE', 'article', created.id, {
      slug: created.slug,
      status: created.status,
    })
    return created
  },

  async deleteArticle(id: string): Promise<void> {
    await delayMock(110)
    const db = getDb()
    const target = db.articles.find((a) => a.id === id)
    if (!target) return
    persistDb({
      ...db,
      articles: db.articles.filter((a) => a.id !== id),
    })
    appendAuditLog('DELETE', 'article', id, { slug: target.slug, titleEn: target.titleEn })
  },

  async listFaqs(): Promise<Faq[]> {
    await delayMock(90)
    return [...getDb().faqs].sort((a, b) => a.displayOrder - b.displayOrder)
  },

  async saveFaq(input): Promise<Faq> {
    await delayMock(130)
    const db = getDb()
    const now = new Date().toISOString()

    if (input.id) {
      const existing = db.faqs.find((f) => f.id === input.id)
      if (!existing) throw new Error('FAQ not found')
      const updated: Faq = { ...existing, ...input, id: existing.id, updatedAt: now }
      persistDb({
        ...db,
        faqs: db.faqs.map((f) => (f.id === existing.id ? updated : f)),
      })
      appendAuditLog('UPDATE', 'faq', updated.id, {
        categoryKey: updated.categoryKey,
        status: updated.status,
      })
      return updated
    }

    const created: Faq = {
      ...input,
      id: makeId('faq'),
      createdAt: now,
      updatedAt: now,
    }
    persistDb({
      ...db,
      faqs: [...db.faqs, created],
    })
    appendAuditLog('CREATE', 'faq', created.id, {
      categoryKey: created.categoryKey,
      status: created.status,
    })
    return created
  },

  async deleteFaq(id: string): Promise<void> {
    await delayMock(110)
    const db = getDb()
    const target = db.faqs.find((f) => f.id === id)
    if (!target) return
    persistDb({
      ...db,
      faqs: db.faqs.filter((f) => f.id !== id),
    })
    appendAuditLog('DELETE', 'faq', id, { questionEn: target.questionEn })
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
