import type {
  Article,
  AuditAction,
  AuditEntityType,
  AuditLog,
  DegreeLevel,
  Faq,
  FaqCategoryKey,
  MediaAsset,
  MediaFolder,
  PageSection,
  Program,
  ProgramWithUniversity,
  PublicService,
  PublishStatus,
  Service,
  SiteSettings,
  University,
} from './domain'

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface PaginatedResult<T> {
  items: T[]
  meta: PaginationMeta
}

export interface PublicUniversitiesQuery {
  q?: string
  city?: string
  featured?: boolean
  page?: number
  limit?: number
}

export interface PublicProgramsQuery {
  q?: string
  universitySlug?: string
  degreeLevel?: DegreeLevel
  faculty?: string
  intake?: string
  sort?: 'newest' | 'tuition-asc' | 'tuition-desc' | 'duration-asc' | 'name-asc'
  page?: number
  limit?: number
}

export interface PublicArticlesQuery {
  q?: string
  category?: string
  page?: number
  limit?: number
}

export interface PublicFaqsQuery {
  q?: string
  category?: FaqCategoryKey | 'all'
}

export interface AdminListQuery {
  q?: string
  status?: PublishStatus | 'ALL'
}

export interface AdminAuditQuery {
  action?: AuditAction | 'ALL'
  entityType?: AuditEntityType | 'ALL'
  page?: number
  limit?: number
}

export interface DashboardSummary {
  counts: {
    universities: { published: number; draft: number; total: number }
    programs: { published: number; draft: number; total: number }
    services: { published: number; draft: number; total: number }
    articles: { published: number; draft: number; total: number }
    faqs: { published: number; draft: number; total: number }
    mediaAssets: number
  }
  recentActivity: AuditLog[]
}

export interface PublicDataGateway {
  listUniversities(query?: PublicUniversitiesQuery): Promise<PaginatedResult<University & { programCount: number }>>
  getUniversityBySlug(slug: string): Promise<{ university: University; programs: Program[] } | null>
  listPrograms(query?: PublicProgramsQuery): Promise<PaginatedResult<ProgramWithUniversity>>
  getProgramBySlug(slug: string): Promise<ProgramWithUniversity | null>
  listServices(): Promise<PublicService[]>
  listArticles(query?: PublicArticlesQuery): Promise<PaginatedResult<Article>>
  getArticleBySlug(slug: string): Promise<{ article: Article; related: Article[] } | null>
  listFaqs(query?: PublicFaqsQuery): Promise<Faq[]>
  listPageSections(): Promise<PageSection[]>
  getSiteSettings(): Promise<SiteSettings>
}

export interface AdminDataGateway {
  getDashboardSummary(): Promise<DashboardSummary>
  listUniversities(query?: AdminListQuery): Promise<University[]>
  saveUniversity(input: Omit<University, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): Promise<University>
  deleteUniversity(id: string): Promise<void>
  listPrograms(query?: AdminListQuery & { universityId?: string }): Promise<ProgramWithUniversity[]>
  saveProgram(input: Omit<Program, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): Promise<Program>
  deleteProgram(id: string): Promise<void>
  listServices(): Promise<Service[]>
  saveService(input: Omit<Service, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): Promise<Service>
  deleteService(id: string): Promise<void>
  listArticles(query?: AdminListQuery): Promise<Article[]>
  saveArticle(input: Omit<Article, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): Promise<Article>
  deleteArticle(id: string): Promise<void>
  listFaqs(): Promise<Faq[]>
  saveFaq(input: Omit<Faq, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): Promise<Faq>
  deleteFaq(id: string): Promise<void>
  listMedia(): Promise<MediaAsset[]>
  uploadMedia(input: {
    file: File
    folder: MediaFolder
    altTextEn: string
    altTextAr: string
    dataUrl: string
  }): Promise<MediaAsset>
  deleteMedia(id: string): Promise<void>
  listPageSections(): Promise<PageSection[]>
  savePageSection(section: PageSection): Promise<PageSection>
  getSiteSettings(): Promise<SiteSettings>
  saveSiteSettings(settings: SiteSettings): Promise<SiteSettings>
  listAuditLogs(query?: AdminAuditQuery): Promise<PaginatedResult<AuditLog>>
}
