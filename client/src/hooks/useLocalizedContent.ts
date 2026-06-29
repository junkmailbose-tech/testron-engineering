import { useTranslation } from 'react-i18next'
import type { ContentBundle } from '../data/types'

export function useLocalizedContent<T>(bundle: ContentBundle<T>): T {
  const { i18n } = useTranslation()
  return (i18n.language.startsWith('ar') ? bundle.ar : bundle.en) as T
}
