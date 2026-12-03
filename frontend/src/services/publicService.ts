import { api, ApiError } from '@/lib/api'
import { delayMock, getDb } from '@/services/mockDatabase'
import {
  buildQueryString,
  mapProgramFromApi,
  mapUniversityFromApi,
  type BackendProgram,
  type BackendUniversity,
} from '@/services/catalogMappers'
import type {
  Article,
  Faq,
  PageSection,
  ProgramWithUniversity,
  PublicService,
  Service,
  SiteSettings,
  University,
} from '@/types/domain'
import type {
  PaginatedResult,
  PublicArticlesQuery,
  PublicDataGateway,
  PublicFaqsQuery,
  PublicProgramsQuery,
  PublicUniversitiesQuery,
} from '@/types/services'

function stripInternalServiceFields(service: Service): PublicService {
  const { internalFeeNote: _ignored, ...publicCopy } = service
  void _ignored
  return publicCopy
}

export const publicService: PublicDataGateway = {
  async listUniversities(
    query: PublicUniversitiesQuery = {}
  ): Promise<PaginatedResult<University & { programCount: number }>> {
    const qs = buildQueryString({
      q: query.q?.trim(),
      city: query.city,
      featured: query.featured ? 'true' : undefined,
    })
    const rawList = await api.get<BackendUniversity[]>(`/public/universities${qs}`)
    const items = rawList.map(mapUniversityFromApi)

    const page = Math.max(1, query.page ?? 1)
    const limit = Math.max(1, query.limit ?? 6)
    const total = items.length
    const totalPages = Math.max(1, Math.ceil(total / limit))
    const start = (page - 1) * limit

    return {
      items: items.slice(start, start + limit),
      meta: { page, limit, total, totalPages },
    }
  },

  async getUniversityBySlug(slug: string) {
    if (!slug.trim()) return null
    try {
      const raw = await api.get<BackendUniversity>(
        `/public/universities/${encodeURIComponent(slug.trim())}`
      )
      const university = mapUniversityFromApi(raw)
      const programs = (raw.programs ?? []).map((p) => mapProgramFromApi(p, raw))
      return { university, programs }
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) {
        return null
      }
      throw err
    }
  },

  async listPrograms(query: PublicProgramsQuery = {}): Promise<PaginatedResult<ProgramWithUniversity>> {
    const page = Math.max(1, query.page ?? 1)
    const limit = Math.min(50, Math.max(1, query.limit ?? 12))
    const qs = buildQueryString({
      q: query.q?.trim(),
      universitySlug: query.universitySlug,
      faculty: query.faculty,
      city: query.city,
      durationYears: query.durationYears,
      maxTuition: query.maxTuition,
      page,
      limit,
    })

    const res = await api.request<BackendProgram[]>(`/public/programs${qs}`)
    const items = res.data.map((p) => mapProgramFromApi(p))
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
  },

  async getProgramBySlug(slug: string): Promise<ProgramWithUniversity | null> {
    if (!slug.trim()) return null
    try {
      const raw = await api.get<BackendProgram>(
        `/public/programs/${encodeURIComponent(slug.trim())}`
      )
      return mapProgramFromApi(raw)
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) {
        return null
      }
      throw err
    }
  },

  async listServices(): Promise<PublicService[]> {
    await delayMock(100)
    const db = getDb()
    return db.services
      .filter((s) => s.status === 'PUBLISHED')
      .sort((a, b) => a.displayOrder - b.displayOrder)
      .map(stripInternalServiceFields)
  },

  async listArticles(query: PublicArticlesQuery = {}): Promise<PaginatedResult<Article>> {
    await delayMock(110)
    const db = getDb()
    let items = db.articles.filter((a) => a.status === 'PUBLISHED')

    if (query.category && query.category !== 'ALL') {
      const cat = query.category.toLowerCase()
      items = items.filter(
        (a) => a.categoryEn.toLowerCase() === cat || a.categoryAr.toLowerCase() === cat
      )
    }

    if (query.q?.trim()) {
      const term = query.q.trim().toLowerCase()
      items = items.filter(
        (a) =>
          a.titleEn.toLowerCase().includes(term) ||
          a.titleAr.toLowerCase().includes(term) ||
          a.excerptEn.toLowerCase().includes(term) ||
          a.excerptAr.toLowerCase().includes(term)
      )
    }

    items.sort(
      (a, b) =>
        new Date(b.publishedAt ?? b.createdAt).getTime() -
        new Date(a.publishedAt ?? a.createdAt).getTime()
    )

    const page = Math.max(1, query.page ?? 1)
    const limit = Math.max(1, query.limit ?? 6)
    const total = items.length
    const totalPages = Math.max(1, Math.ceil(total / limit))
    const start = (page - 1) * limit

    return {
      items: items.slice(start, start + limit),
      meta: { page, limit, total, totalPages },
    }
  },

  async getArticleBySlug(slug: string) {
    await delayMock(110)
    const db = getDb()
    const published = db.articles.filter((a) => a.status === 'PUBLISHED')
    const article = published.find((a) => a.slug === slug)
    if (!article) return null
    const related = published
      .filter((a) => a.id !== article.id)
      .sort((a, b) => {
        const sameCatA = a.categoryEn === article.categoryEn ? 1 : 0
        const sameCatB = b.categoryEn === article.categoryEn ? 1 : 0
        return sameCatB - sameCatA
      })
      .slice(0, 3)
    return { article, related }
  },

  async listFaqs(query: PublicFaqsQuery = {}): Promise<Faq[]> {
    await delayMock(90)
    const db = getDb()
    let items = db.faqs.filter((f) => f.status === 'PUBLISHED')

    if (query.category && query.category !== 'all') {
      items = items.filter((f) => f.categoryKey === query.category)
    }

    if (query.q?.trim()) {
      const term = query.q.trim().toLowerCase()
      items = items.filter(
        (f) =>
          f.questionEn.toLowerCase().includes(term) ||
          f.questionAr.toLowerCase().includes(term) ||
          f.answerEn.toLowerCase().includes(term) ||
          f.answerAr.toLowerCase().includes(term)
      )
    }

    return items.sort((a, b) => a.displayOrder - b.displayOrder)
  },

  async listPageSections(): Promise<PageSection[]> {
    const db = getDb()
    return db.pageSections
      .filter((s) => s.status === 'PUBLISHED')
      .sort((a, b) => a.displayOrder - b.displayOrder)
  },

  async getSiteSettings(): Promise<SiteSettings> {
    return getDb().siteSettings
  },
}
