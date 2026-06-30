import US from 'country-flag-icons/react/3x2/US'
import AE from 'country-flag-icons/react/3x2/AE'
import CN from 'country-flag-icons/react/3x2/CN'
import IN from 'country-flag-icons/react/3x2/IN'
import ES from 'country-flag-icons/react/3x2/ES'
import FR from 'country-flag-icons/react/3x2/FR'
import PT from 'country-flag-icons/react/3x2/PT'
import type { LanguageCode } from '../i18n/languages'

const FLAGS: Record<LanguageCode, typeof US> = {
  en: US,
  ar: AE,
  zh: CN,
  hi: IN,
  es: ES,
  fr: FR,
  pt: PT,
}

type LanguageFlagProps = {
  code: LanguageCode
  className?: string
}

export default function LanguageFlag({ code, className = 'h-3 w-4 shrink-0 rounded-sm' }: LanguageFlagProps) {
  const Flag = FLAGS[code]
  return <Flag className={className} aria-hidden />
}
