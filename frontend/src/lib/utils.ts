import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(
  amount: number | null | undefined,
  currency = 'USD',
  lang: 'en' | 'ar' = 'ar',
  notSpecified = 'Not specified'
): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return notSpecified
  }
  try {
    return new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount)
  } catch {
    return `${currency} ${amount.toLocaleString()}`
  }
}

export function formatDateDisplay(
  isoDate: string | null | undefined,
  lang: 'en' | 'ar' = 'ar',
  fallback = 'Not specified'
): string {
  if (!isoDate) return fallback
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return fallback
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date)
}

export function formatBytes(bytes: number, lang: 'en' | 'ar' = 'ar'): string {
  if (bytes < 1024) return lang === 'ar' ? `${bytes} بايت` : `${bytes} B`
  if (bytes < 1024 * 1024) {
    const kb = (bytes / 1024).toFixed(1)
    return lang === 'ar' ? `${kb} ك.ب` : `${kb} KB`
  }
  const mb = (bytes / (1024 * 1024)).toFixed(2)
  return lang === 'ar' ? `${mb} م.ب` : `${mb} MB`
}

const CITY_AR_MAP: Record<string, string> = {
  kigali: 'كيغالي',
  huye: 'هويي',
  musanze: 'موسانزي',
  nyagatare: 'نياغاتاري',
  rubavu: 'روبافو',
}

export function localizeCity(city: string, lang: 'en' | 'ar'): string {
  if (!city) return city
  if (lang === 'en') return city
  return CITY_AR_MAP[city.trim().toLowerCase()] ?? city
}

const COUNTRY_AR_MAP: Record<string, string> = {
  rwanda: 'رواندا',
}

export function localizeCountry(country: string, lang: 'en' | 'ar'): string {
  if (!country) return country
  if (lang === 'en') return country
  return COUNTRY_AR_MAP[country.trim().toLowerCase()] ?? country
}

const MONTH_AR_MAP: Record<string, string> = {
  january: 'يناير',
  february: 'فبراير',
  march: 'مارس',
  april: 'أبريل',
  may: 'مايو',
  june: 'يونيو',
  july: 'يوليو',
  august: 'أغسطس',
  september: 'سبتمبر',
  october: 'أكتوبر',
  november: 'نوفمبر',
  december: 'ديسمبر',
}

export function localizeIntakeMonth(month: string, lang: 'en' | 'ar'): string {
  if (!month) return month
  if (lang === 'en') return month
  return MONTH_AR_MAP[month.trim().toLowerCase()] ?? month
}

export function localizeIntakeList(months: string[], lang: 'en' | 'ar'): string {
  const separator = lang === 'ar' ? '، ' : ', '
  return months.map((m) => localizeIntakeMonth(m, lang)).join(separator)
}

const FACULTY_AR_MAP: Record<string, string> = {
  'business & economics': 'إدارة الأعمال والاقتصاد',
  'information technology': 'تكنولوجيا المعلومات',
  engineering: 'الهندسة',
  'health sciences': 'العلوم الصحية',
  education: 'التربية والتعليم',
  'social sciences': 'العلوم الاجتماعية',
}

export function localizeFaculty(faculty: string, lang: 'en' | 'ar'): string {
  if (!faculty || lang === 'en') return faculty
  return FACULTY_AR_MAP[faculty.trim().toLowerCase()] ?? faculty
}

export function buildWhatsAppUrl(phone: string | null | undefined, message: string): string {
  const cleaned = (phone ?? '').replace(/[^\d]/g, '')
  const target = cleaned.length >= 7 ? cleaned : '250780000000'
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`
}

export function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}
