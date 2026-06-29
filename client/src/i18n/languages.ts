export const SUPPORTED_LANGUAGES = ['en', 'ar', 'zh', 'hi', 'es', 'fr', 'pt'] as const

export type LanguageCode = (typeof SUPPORTED_LANGUAGES)[number]

export const RTL_LANGUAGES = ['ar', 'he', 'fa', 'ur'] as const

export const LANGUAGE_NAMES: Record<LanguageCode, string> = {
  en: 'English',
  ar: 'العربية',
  zh: '中文',
  hi: 'हिन्दी',
  es: 'Español',
  fr: 'Français',
  pt: 'Português',
}

export function resolveLanguage(lang: string): LanguageCode {
  const code = lang.split('-')[0].toLowerCase()
  return SUPPORTED_LANGUAGES.includes(code as LanguageCode) ? (code as LanguageCode) : 'en'
}

export function isRtlLanguage(lang: string): boolean {
  return RTL_LANGUAGES.some((rtl) => lang.startsWith(rtl))
}
