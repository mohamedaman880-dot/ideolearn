import type {
  Program,
  ProgramWithUniversity,
  PublishStatus,
  ReferenceLink,
  University,
} from '@/types/domain'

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
