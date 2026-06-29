import { SUPPORTED_LANGUAGES, resolveLanguage, type LanguageCode } from '../i18n/languages'

export type ContentBundle<T> = Record<LanguageCode, T>

export function createContentBundle<T>(
  translations: Partial<Record<LanguageCode, T>> & Pick<Record<LanguageCode, T>, 'en'>,
): ContentBundle<T> {
  const bundle = {} as ContentBundle<T>
  for (const lang of SUPPORTED_LANGUAGES) {
    bundle[lang] = translations[lang] ?? translations.en
  }
  return bundle
}

export function pickLocalized<T extends Partial<Record<LanguageCode, unknown>> & { en: unknown }>(
  labels: T,
  lang: string,
): T[LanguageCode] {
  const code = resolveLanguage(lang)
  return (labels[code] ?? labels.en) as T[LanguageCode]
}
