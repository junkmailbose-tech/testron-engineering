import { useTranslation } from 'react-i18next'
import { resolveLanguage } from '../i18n/languages'
import type { ContentBundle } from '../data/localize'

export function useLocalizedContent<T>(bundle: ContentBundle<T>): T {
  const { i18n } = useTranslation()
  const lang = resolveLanguage(i18n.language)
  return bundle[lang]
}
