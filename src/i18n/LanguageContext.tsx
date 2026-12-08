import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { isDemoPagePath, siteCopy, type Language, type SiteCopy } from './siteCopy'

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  copy: SiteCopy
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')
  const location = useLocation()
  const value = useMemo(() => ({ language, setLanguage, copy: siteCopy[language] }), [language])

  useEffect(() => {
    document.documentElement.lang = !isDemoPagePath(location.pathname) && language === 'fil' ? 'fil' : 'en'
  }, [language, location.pathname])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within LanguageProvider.')
  return context
}
