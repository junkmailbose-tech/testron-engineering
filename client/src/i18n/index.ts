import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

export const RTL_LANGUAGES = ['ar', 'he', 'fa', 'ur'] as const

export function isRtlLanguage(lang: string): boolean {
  return RTL_LANGUAGES.some((rtl) => lang.startsWith(rtl))
}

export function applyDocumentDirection(lang: string) {
  const dir = isRtlLanguage(lang) ? 'rtl' : 'ltr'
  document.documentElement.dir = dir
  document.documentElement.lang = lang.split('-')[0]
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: { language: { en: 'English', ar: 'العربية' } } },
      ar: { translation: { language: { en: 'English', ar: 'العربية' } } },
    },
    fallbackLng: 'en',
    supportedLngs: ['en', 'ar'],
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  })

applyDocumentDirection(i18n.language)
i18n.on('languageChanged', applyDocumentDirection)

export default i18n
