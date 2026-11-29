import { delayMock, getDb } from '@/services/mockDatabase'
import { localizeCity, localizeIntakeMonth } from '@/lib/utils'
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
    await delayMock(120)
    const db = getDb()
    const publishedPrograms = db.programs.filter((p) => p.status === 'PUBLISHED')

    let items = db.universities
      .filter((u) => u.status === 'PUBLISHED')
      .map((u) => ({
        ...u,
        programCount: publishedPrograms.filter((p) => p.universityId === u.id).length,
      }))

    if (query.city && query.city !== 'ALL') {
      const targetCity = query.city.toLowerCase()
      items = items.filter((u) => u.city.toLowerCase() === targetCity)
    }

    if (query.featured) {
      items = items.filter((u) => u.isFeatured)
    }

    if (query.q?.trim()) {
      const term = query.q.trim().toLowerCase()
      items = items.filter(
        (u) =>
          u.nameEn.toLowerCase().includes(term) ||
          u.nameAr.toLowerCase().includes(term) ||
          u.shortDescEn.toLowerCase().includes(term) ||
          u.shortDescAr.toLowerCase().includes(term) ||
          u.city.toLowerCase().includes(term) ||
          localizeCity(u.city, 'ar').includes(term) ||
          u.facultiesEn.some((f) => f.toLowerCase().includes(term)) ||
          u.facultiesAr.some((f) => f.toLowerCase().includes(term))
      )
    }

    items.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || a.nameEn.localeCompare(b.nameEn))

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
    await delayMock(120)
    const db = getDb()
    const university = db.universities.find((u) => u.slug === slug && u.status === 'PUBLISHED')
    if (!university) return null

    const programs = db.programs
      .filter((p) => p.universityId === university.id && p.status === 'PUBLISHED')
      .sort((a, b) => a.facultyEn.localeCompare(b.facultyEn) || a.nameEn.localeCompare(b.nameEn))

    return { university, programs }
  },

  async listPrograms(query: PublicProgramsQuery = {}): Promise<PaginatedResult<ProgramWithUniversity>> {
    await delayMock(130)
    const db = getDb()
    const uniMap = new Map(
      db.universities.filter((u) => u.status === 'PUBLISHED').map((u) => [u.id, u])
    )

    let items: ProgramWithUniversity[] = db.programs
      .filter((p) => p.status === 'PUBLISHED' && uniMap.has(p.universityId))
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

    if (query.universitySlug && query.universitySlug !== 'ALL') {
      items = items.filter((p) => p.university.slug === query.universitySlug)
    }

    if (query.degreeLevel) {
      items = items.filter((p) => p.degreeLevel === query.degreeLevel)
    }

    if (query.faculty && query.faculty !== 'ALL') {
      const fac = query.faculty.toLowerCase()
      items = items.filter(
        (p) => p.facultyEn.toLowerCase().includes(fac) || p.facultyAr.toLowerCase().includes(fac)
      )
    }

    if (query.intake && query.intake !== 'ALL') {
      const intake = query.intake.toLowerCase()
      items = items.filter((p) => p.intakeMonths.some((m) => m.toLowerCase() === intake))
    }

    if (query.q?.trim()) {
      const term = query.q.trim().toLowerCase()
      items = items.filter(
        (p) =>
          p.nameEn.toLowerCase().includes(term) ||
          p.nameAr.toLowerCase().includes(term) ||
          p.shortDescEn.toLowerCase().includes(term) ||
          p.shortDescAr.toLowerCase().includes(term) ||
          p.facultyEn.toLowerCase().includes(term) ||
          p.facultyAr.toLowerCase().includes(term) ||
          p.university.nameEn.toLowerCase().includes(term) ||
          p.university.nameAr.toLowerCase().includes(term) ||
          p.university.city.toLowerCase().includes(term) ||
          localizeCity(p.university.city, 'ar').includes(term) ||
          p.intakeMonths.some((m) => localizeIntakeMonth(m, 'ar').includes(term))
      )
    }

    const sortMode = query.sort ?? 'newest'
    items.sort((a, b) => {
      if (sortMode === 'tuition-asc') {
        const ta = a.annualTuition ?? Number.MAX_SAFE_INTEGER
        const tb = b.annualTuition ?? Number.MAX_SAFE_INTEGER
        return ta - tb
      }
      if (sortMode === 'tuition-desc') {
        const ta = a.annualTuition ?? -1
        const tb = b.annualTuition ?? -1
        return tb - ta
      }
      if (sortMode === 'duration-asc') {
        return a.durationYears - b.durationYears
      }
      if (sortMode === 'name-asc') {
        return a.nameEn.localeCompare(b.nameEn)
      }
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    })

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

  async getProgramBySlug(slug: string): Promise<ProgramWithUniversity | null> {
    await delayMock(120)
    const db = getDb()
    const program = db.programs.find((p) => p.slug === slug && p.status === 'PUBLISHED')
    if (!program) return null
    const university = db.universities.find(
      (u) => u.id === program.universityId && u.status === 'PUBLISHED'
    )
    if (!university) return null

    return {
      ...program,
      university: {
        id: university.id,
        slug: university.slug,
        nameEn: university.nameEn,
        nameAr: university.nameAr,
        city: university.city,
        country: university.country,
        logoUrl: university.logoUrl,
        officialWebsiteUrl: university.officialWebsiteUrl,
      },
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
