import { createContext, useContext, useState } from 'react'
import { translations } from './translations'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en')

  // t(key) looks up the current language's string for that key.
  // Falls back to English, then to the key itself, so a missing
  // translation never breaks the UI - it just shows something readable.
  function t(key) {
    const entry = translations[key]
    if (!entry) return key
    return entry[language] || entry.en || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
