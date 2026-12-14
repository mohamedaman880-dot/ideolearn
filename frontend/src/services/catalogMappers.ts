import type { ApiError } from '@/lib/api'
import type {
  Article,
  AuditAction,
  AuditEntityType,
  AuditLog,
  Faq,
  FaqCategoryKey,
  MediaAsset,
  MediaFolder,
  PageSection,
  Program,
  ProgramWithUniversity,
  PublishStatus,
  ReferenceLink,
  SectionStepItem,
  Service,
  SiteSettings,
  University,
} from '@/types/domain'

export function isValidBackendUrl(value: string): boolean {
  const trimmed = value.trim()
  if (!trimmed || trimmed.length > 500) return false
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

interface ZodIssueLike {
  path?: Array<string | number>
  message?: string
}

export function extractValidationFeedback(err: ApiError): {
  fieldErrors: Record<string, string>
  summary: string
} {
  const fieldErrors: Record<string, string> = {}
  const messages: string[] = []

  if (Array.isArray(err.details)) {
    for (const rawIssue of err.details) {
      if (!rawIssue || typeof rawIssue !== 'object') continue
      const issue = rawIssue as ZodIssueLike
      const fieldKey = Array.isArray(issue.path) && issue.path.length > 0 ? String(issue.path[0]) : ''
      const msg = typeof issue.message === 'string' ? issue.message : ''
      if (fieldKey && msg && !fieldErrors[fieldKey]) {
        fieldErrors[fieldKey] = msg
      }
      if (msg) {
        messages.push(fieldKey ? `${fieldKey}: ${msg}` : msg)
      }
    }
  }

  return {
    fieldErrors,
    summary: messages.length > 0 ? messages[0] : err.message,
  }
}

export interface BackendReferenceLink {
  labelEn: string
  labelAr?: string
  url: string
}

export interface BackendUniversity {
  id: string
  slug: string
  nameEn: string
  nameAr: string
  shortDescEn: string
  shortDescAr: string
  fullDescEn?: string
  fullDescAr?: string
  city: string
  country: string
  officialWebsiteUrl?: string | null
  logoUrl?: string | null
  galleryUrls?: string[]
  facultiesEn?: string[]
  facultiesAr?: string[]
  generalAdmissionEn?: string | null
  generalAdmissionAr?: string | null
  referenceLinks?: unknown
  isFeatured: boolean
  status?: PublishStatus
  createdAt?: string
  updatedAt?: string
  _count?: {
    programs?: number
  }
  programs?: BackendProgram[]
}

export interface BackendProgramUniversity {
  id: string
  slug: string
  nameEn: string
  nameAr: string
  city?: string
  country?: string
  logoUrl?: string | null
  officialWebsiteUrl?: string | null
  status?: PublishStatus
}

export interface BackendProgram {
  id: string
  universityId?: string
  slug: string
  nameEn: string
  nameAr: string
  descriptionEn?: string
  descriptionAr?: string
  facultyEn: string
  facultyAr: string
  durationYears: number | string
  annualTuitionUsd?: number | string | null
  totalTuitionUsd?: number | string | null
  admissionReqEn?: string
  admissionReqAr?: string
  requiredDocsEn?: string
  requiredDocsAr?: string
  appOpenDate?: string | null
  appCloseDate?: string | null
  confirmationNoteEn?: string | null
  confirmationNoteAr?: string | null
  status?: PublishStatus
  createdAt?: string
  updatedAt?: string
  university?: BackendProgramUniversity
}

export interface BackendService {
  id: string
  titleEn: string
  titleAr: string
  descriptionEn: string
  descriptionAr: string
  imageUrl?: string | null
  whatsappMessageEn: string
  whatsappMessageAr: string
  displayOrder: number
  isFeatured: boolean
  status?: PublishStatus
  createdAt?: string
  updatedAt?: string
}

export interface BackendFaq {
  id: string
  questionEn: string
  questionAr: string
  answerEn: string
  answerAr: string
  categoryEn?: string | null
  categoryAr?: string | null
  displayOrder: number
  status?: PublishStatus
  createdAt?: string
  updatedAt?: string
}

export interface BackendArticle {
  id: string
  slug: string
  titleEn: string
  titleAr: string
  excerptEn: string
  excerptAr: string
  contentEn?: string
  contentAr?: string
  categoryEn: string
  categoryAr: string
  coverImageUrl?: string | null
  seoTitleEn?: string | null
  seoTitleAr?: string | null
  seoDescriptionEn?: string | null
  seoDescriptionAr?: string | null
  status?: PublishStatus
  publishedAt?: string | null
  createdAt?: string
  updatedAt?: string
}

export interface BackendMediaAsset {
  id: string
  storageBucket: string
  storagePath: string
  publicUrl: string
  mimeType: string
  sizeBytes: number
  altTextEn: string | null
  altTextAr: string | null
  createdAt: string
}

export interface BackendPageSection {
  id: string
  pageKey: string
  sectionKey: string
  titleEn: string | null
  titleAr: string | null
  subtitleEn: string | null
  subtitleAr: string | null
  bodyEn: string | null
  bodyAr: string | null
  imageUrl: string | null
  extraData: unknown
  displayOrder: number
  status: PublishStatus
  updatedAt: string
}

export interface BackendSiteSettings {
  id: string
  whatsappNumber: string | null
  phoneNumber: string | null
  email: string | null
  addressEn: string | null
  addressAr: string | null
  socialLinks: unknown
  accuracyNoticeEn: string
  accuracyNoticeAr: string
  legalNoticeEn: string | null
  legalNoticeAr: string | null
  faqsEnabled: boolean
  articlesEnabled: boolean
  updatedAt: string
}

export interface BackendAuditLog {
  id: string
  adminId?: string | null
  action: string
  entityType: string
  entityId: string | null
  details: unknown
  createdAt: string
  admin?: {
    id: string
    email: string
  } | null
}

export interface BackendDashboardSummary {
  counts: {
    universities: { published: number; draft: number; total: number }
    programs: { published: number; draft: number; total: number }
    services: { published: number; draft: number; total: number }
    articles: { published: number; draft: number; total: number }
    faqs: { published: number; draft: number; total: number }
    mediaAssets: number
  }
  recentActivity: BackendAuditLog[]
}

function toOptionalNumber(value: number | string | null | undefined): number | null {
  if (value === null || value === undefined || value === '') return null
  const num = Number(value)
  return Number.isFinite(num) ? num : null
}

function splitLines(text: string | null | undefined): string[] {
  if (!text) return []
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
}

function formatDurationLabels(years: number): { en: string; ar: string } {
  const en = `${years} Year${years === 1 ? '' : 's'}`
  let ar = `${years} سنوات`
  if (years === 1) ar = 'سنة واحدة'
  else if (years === 2) ar = 'سنتان'
  else if (years > 10) ar = `${years} سنة`
  return { en, ar }
}

function normalizeDateInput(value: string | null | undefined): string | null {
  if (!value) return null
  const trimmed = value.trim()
  if (!trimmed) return null
  const match = /^(\d{4}-\d{2}-\d{2})/.exec(trimmed)
  return match ? match[1] : trimmed
}

function normalizeReferenceLinks(raw: unknown): ReferenceLink[] {
  if (!Array.isArray(raw)) return []
  return raw
    .filter(
      (item): item is BackendReferenceLink =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as BackendReferenceLink).labelEn === 'string' &&
        typeof (item as BackendReferenceLink).url === 'string'
    )
    .map((item) => ({
      labelEn: item.labelEn,
      labelAr: item.labelAr || item.labelEn,
      url: item.url,
    }))
}

export function buildQueryString(
  params: Record<string, string | number | boolean | undefined | null>
): string {
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '' || value === 'ALL') {
      continue
    }
    search.set(key, String(value))
  }
  const qs = search.toString()
  return qs ? `?${qs}` : ''
}

export function mapUniversityFromApi(
  raw: BackendUniversity
): University & { programCount: number } {
  const galleryUrls = Array.isArray(raw.galleryUrls) ? raw.galleryUrls : []
  return {
    id: raw.id,
    slug: raw.slug,
    nameEn: raw.nameEn,
    nameAr: raw.nameAr,
    shortDescEn: raw.shortDescEn,
    shortDescAr: raw.shortDescAr,
    fullDescEn: raw.fullDescEn ?? raw.shortDescEn,
    fullDescAr: raw.fullDescAr ?? raw.shortDescAr,
    city: raw.city,
    country: raw.country || 'Rwanda',
    officialWebsiteUrl: raw.officialWebsiteUrl ?? null,
    logoUrl: raw.logoUrl ?? null,
    coverImageUrl: galleryUrls[0] ?? null,
    galleryUrls,
    facultiesEn: Array.isArray(raw.facultiesEn) ? raw.facultiesEn : [],
    facultiesAr: Array.isArray(raw.facultiesAr) ? raw.facultiesAr : [],
    generalAdmissionEn: raw.generalAdmissionEn ?? null,
    generalAdmissionAr: raw.generalAdmissionAr ?? null,
    referenceLinks: normalizeReferenceLinks(raw.referenceLinks),
    isFeatured: Boolean(raw.isFeatured),
    status: raw.status ?? 'PUBLISHED',
    createdAt: raw.createdAt ?? '',
    updatedAt: raw.updatedAt ?? '',
    programCount: raw._count?.programs ?? raw.programs?.length ?? 0,
  }
}

export function mapProgramFromApi(
  raw: BackendProgram,
  fallbackUniversity?: BackendProgramUniversity
): ProgramWithUniversity {
  const years = Number(raw.durationYears) || 1
  const durationLabels = formatDurationLabels(years)
  const uni = raw.university ?? fallbackUniversity
  const descriptionEn = raw.descriptionEn ?? ''
  const descriptionAr = raw.descriptionAr ?? ''

  return {
    id: raw.id,
    universityId: raw.universityId ?? uni?.id ?? '',
    slug: raw.slug,
    nameEn: raw.nameEn,
    nameAr: raw.nameAr,
    shortDescEn: descriptionEn,
    shortDescAr: descriptionAr,
    descriptionEn,
    descriptionAr,
    facultyEn: raw.facultyEn,
    facultyAr: raw.facultyAr,
    durationYears: years,
    durationLabelEn: durationLabels.en,
    durationLabelAr: durationLabels.ar,
    annualTuition: toOptionalNumber(raw.annualTuitionUsd),
    totalTuition: toOptionalNumber(raw.totalTuitionUsd),
    currency: 'USD',
    admissionRequirementsEn: splitLines(raw.admissionReqEn),
    admissionRequirementsAr: splitLines(raw.admissionReqAr),
    requiredDocumentsEn: splitLines(raw.requiredDocsEn),
    requiredDocumentsAr: splitLines(raw.requiredDocsAr),
    additionalInfoEn: raw.confirmationNoteEn ?? null,
    additionalInfoAr: raw.confirmationNoteAr ?? null,
    appOpenDate: normalizeDateInput(raw.appOpenDate),
    appCloseDate: normalizeDateInput(raw.appCloseDate),
    status: raw.status ?? 'PUBLISHED',
    createdAt: raw.createdAt ?? '',
    updatedAt: raw.updatedAt ?? '',
    university: {
      id: uni?.id ?? raw.universityId ?? '',
      slug: uni?.slug ?? '',
      nameEn: uni?.nameEn ?? '',
      nameAr: uni?.nameAr ?? '',
      city: uni?.city ?? '',
      country: uni?.country ?? 'Rwanda',
      logoUrl: uni?.logoUrl ?? null,
      officialWebsiteUrl: uni?.officialWebsiteUrl ?? null,
    },
  }
}

export function toUniversityApiPayload(
  input: Omit<University, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
) {
  return {
    slug: input.slug.trim().toLowerCase(),
    nameEn: input.nameEn.trim(),
    nameAr: input.nameAr.trim(),
    shortDescEn: input.shortDescEn.trim(),
    shortDescAr: input.shortDescAr.trim(),
    fullDescEn: input.fullDescEn.trim(),
    fullDescAr: input.fullDescAr.trim(),
    city: input.city.trim(),
    country: input.country.trim() || 'Rwanda',
    officialWebsiteUrl: input.officialWebsiteUrl?.trim() || null,
    logoUrl: input.logoUrl?.trim() || null,
    galleryUrls: input.galleryUrls.map((u) => u.trim()).filter(Boolean),
    facultiesEn: input.facultiesEn.map((f) => f.trim()).filter(Boolean),
    facultiesAr: input.facultiesAr.map((f) => f.trim()).filter(Boolean),
    generalAdmissionEn: input.generalAdmissionEn?.trim() || null,
    generalAdmissionAr: input.generalAdmissionAr?.trim() || null,
    referenceLinks: input.referenceLinks
      .filter((link) => link.labelEn.trim() && link.url.trim())
      .map((link) => ({
        labelEn: link.labelEn.trim(),
        labelAr: link.labelAr?.trim() || undefined,
        url: link.url.trim(),
      })),
    isFeatured: input.isFeatured,
    status: input.status,
  }
}

export function toProgramApiPayload(
  input: Omit<Program, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
) {
  return {
    universityId: input.universityId,
    slug: input.slug.trim().toLowerCase(),
    nameEn: input.nameEn.trim(),
    nameAr: input.nameAr.trim(),
    descriptionEn: input.descriptionEn.trim(),
    descriptionAr: input.descriptionAr.trim(),
    facultyEn: input.facultyEn.trim(),
    facultyAr: input.facultyAr.trim(),
    durationYears: Number(input.durationYears),
    annualTuitionUsd: input.annualTuition !== null ? Number(input.annualTuition) : null,
    totalTuitionUsd: input.totalTuition !== null ? Number(input.totalTuition) : null,
    admissionReqEn: input.admissionRequirementsEn.map((s) => s.trim()).filter(Boolean).join('\n'),
    admissionReqAr: input.admissionRequirementsAr.map((s) => s.trim()).filter(Boolean).join('\n'),
    requiredDocsEn: input.requiredDocumentsEn.map((s) => s.trim()).filter(Boolean).join('\n'),
    requiredDocsAr: input.requiredDocumentsAr.map((s) => s.trim()).filter(Boolean).join('\n'),
    appOpenDate: normalizeDateInput(input.appOpenDate),
    appCloseDate: normalizeDateInput(input.appCloseDate),
    confirmationNoteEn: input.additionalInfoEn?.trim() || null,
    confirmationNoteAr: input.additionalInfoAr?.trim() || null,
    status: input.status,
  }
}


function resolveFaqCategoryKey(categoryEn: string | null | undefined): FaqCategoryKey {
  const normalized = (categoryEn ?? '').trim().toLowerCase()
  if (normalized.includes('visa')) return 'visas'
  if (normalized.includes('tuition') || normalized.includes('living')) return 'tuition'
  if (normalized.includes('universit') || normalized.includes('program')) return 'universities'
  return 'admissions'
}

export function mapServiceFromApi(raw: BackendService): Service {
  return {
    id: raw.id,
    titleEn: raw.titleEn,
    titleAr: raw.titleAr,
    descriptionEn: raw.descriptionEn,
    descriptionAr: raw.descriptionAr,
    imageUrl: raw.imageUrl ?? null,
    whatsappMessageEn: raw.whatsappMessageEn,
    whatsappMessageAr: raw.whatsappMessageAr,
    displayOrder: raw.displayOrder ?? 0,
    isFeatured: Boolean(raw.isFeatured),
    status: raw.status ?? 'PUBLISHED',
    createdAt: raw.createdAt ?? '',
    updatedAt: raw.updatedAt ?? '',
  }
}

export function toServiceApiPayload(
  input: Omit<Service, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
) {
  return {
    titleEn: input.titleEn.trim(),
    titleAr: input.titleAr.trim(),
    descriptionEn: input.descriptionEn.trim(),
    descriptionAr: input.descriptionAr.trim(),
    imageUrl: input.imageUrl?.trim() || null,
    whatsappMessageEn: input.whatsappMessageEn.trim(),
    whatsappMessageAr: input.whatsappMessageAr.trim(),
    displayOrder: Number(input.displayOrder) || 0,
    isFeatured: Boolean(input.isFeatured),
    status: input.status,
  }
}

export function mapFaqFromApi(raw: BackendFaq): Faq {
  const categoryKey = resolveFaqCategoryKey(raw.categoryEn)
  return {
    id: raw.id,
    questionEn: raw.questionEn,
    questionAr: raw.questionAr,
    answerEn: raw.answerEn,
    answerAr: raw.answerAr,
    categoryKey,
    categoryEn: raw.categoryEn ?? 'Admissions',
    categoryAr: raw.categoryAr ?? 'القبول والتسجيل',
    displayOrder: raw.displayOrder ?? 0,
    status: raw.status ?? 'PUBLISHED',
    createdAt: raw.createdAt ?? '',
    updatedAt: raw.updatedAt ?? '',
  }
}

export function toFaqApiPayload(
  input: Omit<Faq, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
) {
  return {
    questionEn: input.questionEn.trim(),
    questionAr: input.questionAr.trim(),
    answerEn: input.answerEn.trim(),
    answerAr: input.answerAr.trim(),
    categoryEn: input.categoryEn?.trim() || null,
    categoryAr: input.categoryAr?.trim() || null,
    displayOrder: Number(input.displayOrder) || 0,
    status: input.status,
  }
}

export function mapArticleFromApi(raw: BackendArticle): Article {
  return {
    id: raw.id,
    slug: raw.slug,
    titleEn: raw.titleEn,
    titleAr: raw.titleAr,
    excerptEn: raw.excerptEn,
    excerptAr: raw.excerptAr,
    contentEn: raw.contentEn ?? '',
    contentAr: raw.contentAr ?? '',
    categoryEn: raw.categoryEn,
    categoryAr: raw.categoryAr,
    coverImageUrl: raw.coverImageUrl ?? null,
    status: raw.status ?? 'PUBLISHED',
    publishedAt: raw.publishedAt ?? null,
    createdAt: raw.createdAt ?? '',
    updatedAt: raw.updatedAt ?? '',
  }
}

export function toArticleApiPayload(
  input: Omit<Article, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
) {
  return {
    slug: input.slug.trim().toLowerCase(),
    titleEn: input.titleEn.trim(),
    titleAr: input.titleAr.trim(),
    excerptEn: input.excerptEn.trim(),
    excerptAr: input.excerptAr.trim(),
    contentEn: input.contentEn.trim(),
    contentAr: input.contentAr.trim(),
    categoryEn: input.categoryEn.trim(),
    categoryAr: input.categoryAr.trim(),
    coverImageUrl: input.coverImageUrl?.trim() || null,
    status: input.status,
    ...(input.publishedAt ? { publishedAt: input.publishedAt } : {}),
  }
}

const VALID_MEDIA_FOLDERS: ReadonlySet<string> = new Set([
  'universities',
  'programs',
  'services',
  'articles',
  'general',
])

const VALID_AUDIT_ACTIONS: ReadonlySet<string> = new Set([
  'CREATE',
  'UPDATE',
  'DELETE',
  'LOGIN',
  'LOGOUT',
])

const VALID_AUDIT_ENTITIES: ReadonlySet<string> = new Set([
  'university',
  'program',
  'service',
  'article',
  'faq',
  'media',
  'page_section',
  'site_settings',
  'auth',
])

export function mapMediaFromApi(raw: BackendMediaAsset): MediaAsset {
  const parts = raw.storagePath.split('/').filter(Boolean)
  const rawFolder = parts.length > 1 ? parts[0] : 'general'
  const folder = (VALID_MEDIA_FOLDERS.has(rawFolder) ? rawFolder : 'general') as MediaFolder
  const filename = parts[parts.length - 1] ?? raw.storagePath

  return {
    id: raw.id,
    storageBucket: raw.storageBucket,
    filename,
    storagePath: raw.storagePath,
    publicUrl: raw.publicUrl,
    mimeType: raw.mimeType,
    sizeBytes: raw.sizeBytes,
    folder,
    altTextEn: raw.altTextEn ?? '',
    altTextAr: raw.altTextAr ?? '',
    createdAt: raw.createdAt,
  }
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {}
}

function asString(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

function normalizeSteps(rawSteps: unknown): SectionStepItem[] | undefined {
  if (!Array.isArray(rawSteps)) return undefined
  const steps = rawSteps
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
    .map((item) => ({
      titleEn: asString(item.titleEn),
      titleAr: asString(item.titleAr),
      descriptionEn: asString(item.descriptionEn),
      descriptionAr: asString(item.descriptionAr),
    }))
  return steps.length > 0 ? steps : undefined
}

export function mapPageSectionFromApi(raw: BackendPageSection): PageSection {
  const extra = asRecord(raw.extraData)
  const pageKey = raw.pageKey === 'about' ? 'about' : 'home'
  const sectionKey =
    raw.sectionKey === 'home_steps' || raw.sectionKey === 'about_intro'
      ? raw.sectionKey
      : 'home_hero'

  return {
    id: raw.id,
    pageKey,
    sectionKey,
    titleEn: raw.titleEn ?? '',
    titleAr: raw.titleAr ?? '',
    subtitleEn: raw.subtitleEn ?? '',
    subtitleAr: raw.subtitleAr ?? '',
    bodyEn: raw.bodyEn ?? '',
    bodyAr: raw.bodyAr ?? '',
    ctaLabelEn: asString(extra.ctaLabelEn),
    ctaLabelAr: asString(extra.ctaLabelAr),
    ctaLink: asString(extra.ctaLink),
    imageUrl: raw.imageUrl ?? null,
    steps: normalizeSteps(extra.steps),
    extraData: extra,
    displayOrder: raw.displayOrder ?? 0,
    status: raw.status ?? 'PUBLISHED',
    updatedAt: raw.updatedAt ?? '',
  }
}

export function toPageSectionApiPayload(input: PageSection) {
  const extraData: Record<string, unknown> = {
    ...(input.extraData ?? {}),
    ctaLabelEn: input.ctaLabelEn.trim(),
    ctaLabelAr: input.ctaLabelAr.trim(),
    ctaLink: input.ctaLink.trim(),
    ...(input.steps ? { steps: input.steps } : {}),
  }

  return {
    titleEn: input.titleEn.trim() || null,
    titleAr: input.titleAr.trim() || null,
    subtitleEn: input.subtitleEn.trim() || null,
    subtitleAr: input.subtitleAr.trim() || null,
    bodyEn: input.bodyEn.trim() || null,
    bodyAr: input.bodyAr.trim() || null,
    imageUrl: input.imageUrl?.trim() || null,
    extraData,
    displayOrder: Number(input.displayOrder) || 0,
    status: input.status,
  }
}

export function mapSiteSettingsFromApi(raw: BackendSiteSettings): SiteSettings {
  const social = asRecord(raw.socialLinks)
  return {
    id: raw.id,
    whatsappNumber: raw.whatsappNumber ?? '',
    phoneNumber: raw.phoneNumber ?? '',
    email: raw.email ?? '',
    addressEn: raw.addressEn ?? '',
    addressAr: raw.addressAr ?? '',
    socialLinks: {
      instagram: asString(social.instagram),
      tiktok: asString(social.tiktok),
      x: asString(social.x),
      linkedin: asString(social.linkedin),
      youtube: asString(social.youtube),
    },
    announcementEnabled: false,
    announcementEn: '',
    announcementAr: '',
    announcementLink: '',
    accuracyNoticeEn: raw.accuracyNoticeEn ?? '',
    accuracyNoticeAr: raw.accuracyNoticeAr ?? '',
    legalNoticeEn: raw.legalNoticeEn ?? '',
    legalNoticeAr: raw.legalNoticeAr ?? '',
    articlesEnabled: Boolean(raw.articlesEnabled),
    faqsEnabled: Boolean(raw.faqsEnabled),
    updatedAt: raw.updatedAt ?? '',
  }
}

export function toSiteSettingsApiPayload(input: SiteSettings) {
  return {
    whatsappNumber: input.whatsappNumber.trim() || null,
    phoneNumber: input.phoneNumber.trim() || null,
    email: input.email.trim() || null,
    addressEn: input.addressEn.trim() || null,
    addressAr: input.addressAr.trim() || null,
    socialLinks: {
      instagram: input.socialLinks.instagram.trim(),
      tiktok: input.socialLinks.tiktok.trim(),
      x: input.socialLinks.x.trim(),
      linkedin: input.socialLinks.linkedin.trim(),
      youtube: input.socialLinks.youtube.trim(),
    },
    accuracyNoticeEn: input.accuracyNoticeEn.trim(),
    accuracyNoticeAr: input.accuracyNoticeAr.trim(),
    legalNoticeEn: input.legalNoticeEn.trim() || null,
    legalNoticeAr: input.legalNoticeAr.trim() || null,
    faqsEnabled: Boolean(input.faqsEnabled),
    articlesEnabled: Boolean(input.articlesEnabled),
  }
}

export function mapAuditLogFromApi(raw: BackendAuditLog): AuditLog {
  const action = (VALID_AUDIT_ACTIONS.has(raw.action) ? raw.action : 'UPDATE') as AuditAction
  const mappedEntity = raw.entityType === 'media_asset' ? 'media' : raw.entityType
  const entityType = (
    VALID_AUDIT_ENTITIES.has(mappedEntity) ? mappedEntity : 'auth'
  ) as AuditEntityType

  return {
    id: raw.id,
    adminEmail: raw.admin?.email ?? 'system',
    action,
    entityType,
    entityId: raw.entityId ?? null,
    details: asRecord(raw.details),
    createdAt: raw.createdAt,
  }
}

