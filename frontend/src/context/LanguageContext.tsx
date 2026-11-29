import { createContext, use, useEffect, useState, type ReactNode } from 'react'
import { ar } from '@/i18n/ar'
import { en, type TranslationDictionary } from '@/i18n/en'
import type { Language } from '@/types/domain'

interface LanguageContextValue {
  lang: Language
  dir: 'ltr' | 'rtl'
  isRtl: boolean
  t: TranslationDictionary
  setLang: (lang: Language) => void
  toggleLang: () => void
  pick: (enValue: string, arValue: string) => string
}

const LANG_STORAGE_KEY = 'ideolearn.lang'

const LanguageContext = createContext<LanguageContextValue | null>(null)

function readInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'ar'
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY)
    if (stored === 'en' || stored === 'ar') return stored
  } catch {
    // ignore storage access errors
  }
  return 'ar'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(readInitialLanguage)

  const dir = lang === 'ar' ? 'rtl' : 'ltr'
  const isRtl = lang === 'ar'
  const t = (lang === 'ar' ? ar : en) as unknown as TranslationDictionary

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    document.title =
      lang === 'ar'
        ? 'ايديو ليرن — دليلك للدراسة الجامعية في رواندا'
        : 'IdeoLearn — Study in Rwanda | University & Program Guide'
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang)
    } catch {
      // ignore storage access errors
    }
  }, [lang, dir])

  const setLang = (next: Language) => setLangState(next)
  const toggleLang = () => setLangState((prev) => (prev === 'ar' ? 'en' : 'ar'))
  const pick = (enValue: string, arValue: string) =>
    lang === 'ar' ? arValue || enValue : enValue || arValue

  return (
    <LanguageContext value={{ lang, dir, isRtl, t, setLang, toggleLang, pick }}>
      {children}
    </LanguageContext>
  )
}

export function useLanguage(): LanguageContextValue {
  const ctx = use(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
