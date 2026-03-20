"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { getTranslations, detectBrowserLanguage, type Translations } from "./translations"

interface LanguageContextType {
  lang: string
  t: Translations
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState("en")
  const [t, setT] = useState<Translations>(getTranslations("en"))

  useEffect(() => {
    const detectedLang = detectBrowserLanguage()
    setLang(detectedLang)
    setT(getTranslations(detectedLang))
  }, [])

  return (
    <LanguageContext.Provider value={{ lang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
