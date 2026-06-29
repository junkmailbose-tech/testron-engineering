import { useTranslation } from 'react-i18next'
import { Globe, ChevronDown } from 'lucide-react'
import { LANGUAGE_NAMES, resolveLanguage, SUPPORTED_LANGUAGES } from '../i18n/languages'

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const current = resolveLanguage(i18n.language)

  return (
    <div className="relative flex items-center">
      <Globe className="pointer-events-none absolute start-3 z-10 h-4 w-4 text-slate-400" aria-hidden />
      <ChevronDown
        className="pointer-events-none absolute end-2.5 z-10 h-3.5 w-3.5 text-slate-500"
        aria-hidden
      />
      <select
        value={current}
        onChange={(e) => i18n.changeLanguage(e.target.value)}
        className="appearance-none rounded-full border border-white/10 bg-white/5 py-2 ps-9 pe-8 text-xs font-semibold text-slate-200 backdrop-blur-sm transition-colors hover:border-white/20 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 sm:text-sm"
        aria-label="Select language"
      >
        {SUPPORTED_LANGUAGES.map((code) => (
          <option key={code} value={code} className="bg-slate-900 text-white">
            {LANGUAGE_NAMES[code]}
          </option>
        ))}
      </select>
    </div>
  )
}
