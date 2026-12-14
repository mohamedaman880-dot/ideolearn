import { api, ApiError } from '@/lib/api'
import {
  buildQueryString,
  mapArticleFromApi,
  mapFaqFromApi,
  mapProgramFromApi,
  mapServiceFromApi,
  mapUniversityFromApi,
  mapPageSectionFromApi,
  mapSiteSettingsFromApi,
  type BackendArticle,
  type BackendFaq,
  type BackendProgram,
  type BackendService,
  type BackendUniversity,
  type BackendPageSection,
  type BackendSiteSettings,
} from '@/services/catalogMappers'
import type {
  Article,
  Faq,
  FaqCategoryKey,
  PageSection,
  ProgramWithUniversity,
  PublicService,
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

const FAQ_CATEGORY_TO_EN: Record<FaqCategoryKey, string> = {
  admissions: 'Admissions',
  visas: 'Visas & Student Pass',
  tuition: 'Tuition & Living',
  universities: 'Universities & Programs',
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
  const rawList = await api.get<BackendService[]>('/public/services')
  return rawList.map(mapServiceFromApi)
  },

  async listArticles(query: PublicArticlesQuery = {}): Promise<PaginatedResult<Article>> {
  const page = Math.max(1, query.page ?? 1)
  const limit = Math.min(50, Math.max(1, query.limit ?? 6))
  const qs = buildQueryString({
    q: query.q?.trim(),
    category: query.category,
    page,
    limit,
  })

  const res = await api.request<BackendArticle[]>(`/public/articles${qs}`)
  const items = res.data.map(mapArticleFromApi)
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

  async getArticleBySlug(slug: string) {
  if (!slug.trim()) return null
  try {
    const raw = await api.get<BackendArticle>(
      `/public/articles/${encodeURIComponent(slug.trim())}`
    )
    const article = mapArticleFromApi(raw)
    const relatedRes = await publicService.listArticles({
      category: article.categoryEn,
      limit: 4,
    })
    const related = relatedRes.items.filter((a) => a.id !== article.id).slice(0, 3)
    return { article, related }
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      return null
    }
    throw err
  }
  },
  
  async listFaqs(query: PublicFaqsQuery = {}): Promise<Faq[]> {
    const category =
      query.category && query.category !== 'all'
        ? FAQ_CATEGORY_TO_EN[query.category]
        : undefined
    const qs = buildQueryString({ category })

    const rawList = await api.get<BackendFaq[]>(`/public/faqs${qs}`)
    let items = rawList.map(mapFaqFromApi)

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

    return items
  },

  async listPageSections(): Promise<PageSection[]> {
    const rawList = await api.get<BackendPageSection[]>('/public/page-sections')
    return rawList.map(mapPageSectionFromApi)
  },

  async getSiteSettings(): Promise<SiteSettings> {
    const raw = await api.get<BackendSiteSettings>('/public/settings')
    return mapSiteSettingsFromApi(raw)
  },
}

