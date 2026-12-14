export type PublishStatus = 'DRAFT' | 'PUBLISHED'

export type DegreeLevel = 'BACHELOR' | 'MASTER' | 'DIPLOMA' | 'FOUNDATION'

export type FaqCategoryKey = 'admissions' | 'visas' | 'tuition' | 'universities'

export type AuditAction = 'CREATE' | 'UPDATE' | 'DELETE' | 'LOGIN' | 'LOGOUT'

export type AuditEntityType =
  | 'university'
  | 'program'
  | 'service'
  | 'article'
  | 'faq'
  | 'media'
  | 'page_section'
  | 'site_settings'
  | 'auth'

export interface ReferenceLink {
  labelEn: string
  labelAr: string
  url: string
}

export interface University {
  id: string
  slug: string
  nameEn: string
  nameAr: string
  shortDescEn: string
  shortDescAr: string
  fullDescEn: string
  fullDescAr: string
  city: string
  country: string
  officialWebsiteUrl: string | null
  logoUrl: string | null
  coverImageUrl: string | null
  galleryUrls: string[]
  facultiesEn: string[]
  facultiesAr: string[]
  generalAdmissionEn: string | null
  generalAdmissionAr: string | null
  referenceLinks: ReferenceLink[]
  isFeatured: boolean
  status: PublishStatus
  createdAt: string
  updatedAt: string
}

export interface Program {
  id: string
  universityId: string
  slug: string
  nameEn: string
  nameAr: string
  shortDescEn?: string
  shortDescAr?: string
  descriptionEn: string
  descriptionAr: string
  degreeLevel?: DegreeLevel
  facultyEn: string
  facultyAr: string
  durationYears: number
  durationLabelEn?: string
  durationLabelAr?: string
  annualTuition: number | null
  totalTuition: number | null
  currency?: 'USD' | 'RWF'
  studyLanguageEn?: string
  studyLanguageAr?: string
  intakeMonths?: string[]
  admissionRequirementsEn: string[]
  admissionRequirementsAr: string[]
  acceptedSubjectCombinationsEn?: string[]
  acceptedSubjectCombinationsAr?: string[]
  requiredDocumentsEn: string[]
  requiredDocumentsAr: string[]
  additionalInfoEn: string | null
  additionalInfoAr: string | null
  appOpenDate: string | null
  appCloseDate: string | null
  isFeatured?: boolean
  status: PublishStatus
  createdAt: string
  updatedAt: string
}

export interface ProgramWithUniversity extends Program {
  university: Pick<
    University,
    'id' | 'slug' | 'nameEn' | 'nameAr' | 'city' | 'country' | 'logoUrl' | 'officialWebsiteUrl'
  >
}

export interface Service {
  id: string
  slug?: string
  titleEn: string
  titleAr: string
  shortDescEn?: string
  shortDescAr?: string
  descriptionEn: string
  descriptionAr: string
  featuresEn?: string[]
  featuresAr?: string[]
  imageUrl: string | null
  whatsappMessageEn: string
  whatsappMessageAr: string
  displayOrder: number
  isFeatured: boolean
  status: PublishStatus
  /** Internal CMS-only planning note; never exposed on public endpoints or UI */
  internalFeeNote?: string | null
  createdAt: string
  updatedAt: string
}

export type PublicService = Omit<Service, 'internalFeeNote'>

export interface Article {
  id: string
  slug: string
  titleEn: string
  titleAr: string
  excerptEn: string
  excerptAr: string
  contentEn: string
  contentAr: string
  categoryEn: string
  categoryAr: string
  coverImageUrl: string | null
  status: PublishStatus
  publishedAt: string | null
  createdAt: string
  updatedAt: string
}

export interface Faq {
  id: string
  questionEn: string
  questionAr: string
  answerEn: string
  answerAr: string
  categoryKey: FaqCategoryKey
  categoryEn: string
  categoryAr: string
  displayOrder: number
  status: PublishStatus
  createdAt: string
  updatedAt: string
}

export type MediaFolder = 'universities' | 'programs' | 'services' | 'articles' | 'general'

export interface MediaAsset {
  id: string
  storageBucket?: string
  filename: string
  storagePath: string
  publicUrl: string
  mimeType: string
  sizeBytes: number
  folder: MediaFolder
  altTextEn: string
  altTextAr: string
  createdAt: string
}

export interface SectionStepItem {
  titleEn: string
  titleAr: string
  descriptionEn: string
  descriptionAr: string
}

export interface PageSection {
  id: string
  pageKey: 'home' | 'about'
  sectionKey: 'home_hero' | 'home_steps' | 'about_intro'
  titleEn: string
  titleAr: string
  subtitleEn: string
  subtitleAr: string
  bodyEn: string
  bodyAr: string
  ctaLabelEn: string
  ctaLabelAr: string
  ctaLink: string
  imageUrl: string | null
  steps?: SectionStepItem[]
  extraData?: Record<string, unknown>
  displayOrder: number
  status: PublishStatus
  updatedAt: string
}

export interface SocialLinks {
  instagram: string
  tiktok: string
  x: string
  linkedin: string
  youtube: string
}

export interface SiteSettings {
  id: string
  whatsappNumber: string
  phoneNumber: string
  email: string
  addressEn: string
  addressAr: string
  socialLinks: SocialLinks
  announcementEnabled: boolean
  announcementEn: string
  announcementAr: string
  announcementLink: string
  accuracyNoticeEn: string
  accuracyNoticeAr: string
  legalNoticeEn: string
  legalNoticeAr: string
  articlesEnabled: boolean
  faqsEnabled: boolean
  updatedAt: string
}

export interface AuditLog {
  id: string
  adminEmail: string
  action: AuditAction
  entityType: AuditEntityType
  entityId: string | null
  details: Record<string, unknown>
  createdAt: string
}

export interface AdminUser {
  id: string
  email: string
  createdAt?: string
}

export type Language = 'en' | 'ar'
export type ThemeMode = 'light' | 'dark'
