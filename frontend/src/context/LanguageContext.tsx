import { createContext, use, useEffect, type ReactNode } from 'react'
import { ar, type TranslationDictionary } from '@/i18n/ar'

interface LanguageContextValue {
  lang: 'ar'
  dir: 'rtl'
  isRtl: true
  t: TranslationDictionary
  pick: (enValue: string, arValue: string) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = 'ar'
    document.documentElement.dir = 'rtl'
    document.title = 'ايديو ليرن — دليلك للدراسة الجامعية في رواندا'
  }, [])

  const pick = (enValue: string, arValue: string) => arValue || enValue

  return (
    <LanguageContext value={{ lang: 'ar', dir: 'rtl', isRtl: true, t: ar, pick }}>
      {children}
    </LanguageContext>
  )
}

export function useLanguage(): LanguageContextValue {
  const ctx = use(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
