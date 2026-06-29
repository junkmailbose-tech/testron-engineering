import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import {
  isRtlLanguage,
  LANGUAGE_NAMES,
  SUPPORTED_LANGUAGES,
  resolveLanguage,
} from './languages'

export { isRtlLanguage, LANGUAGE_NAMES, SUPPORTED_LANGUAGES, resolveLanguage }
export type { LanguageCode } from './languages'

export function applyDocumentDirection(lang: string) {
  const code = resolveLanguage(lang)
  document.documentElement.dir = isRtlLanguage(code) ? 'rtl' : 'ltr'
  document.documentElement.lang = code
}

const languageResources = Object.fromEntries(
  SUPPORTED_LANGUAGES.map((code) => [
    code,
    { translation: { language: LANGUAGE_NAMES } },
  ]),
)

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: languageResources,
    fallbackLng: 'en',
    supportedLngs: [...SUPPORTED_LANGUAGES],
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  })

applyDocumentDirection(i18n.language)
i18n.on('languageChanged', applyDocumentDirection)

export default i18n
