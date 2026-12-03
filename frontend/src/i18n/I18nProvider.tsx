import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { messages, type MessageKey } from './messages'

export type Lang = 'ar' | 'en'
const STORAGE_KEY = 'contentos.lang'

type I18n = {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: MessageKey) => string
  /** Picks the current language from bilingual API data (pack text). */
  pick: (text: { ar: string; en: string } | undefined) => string
}
const I18nContext = createContext<I18n | null>(null)

function initialLang(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'ar'
  } catch {
    return 'ar'
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(STORAGE_KEY, l)
    } catch {
      // Private mode: the choice lasts for this tab only.
    }
  }, [])

  const t = useCallback((key: MessageKey) => messages[key][lang], [lang])
  const pick = useCallback((text: { ar: string; en: string } | undefined) => (text ? text[lang] : ''), [lang])
  const value = useMemo(() => ({ lang, setLang, t, pick }), [lang, setLang, t, pick])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18n {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider')
  return ctx
}
