import { useTranslation } from 'react-i18next'
import { Globe } from 'lucide-react'

const languages = [
  { code: 'en', labelKey: 'language.en' },
  { code: 'ar', labelKey: 'language.ar' },
] as const

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation()

  return (
    <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-sm">
      <Globe className="ms-2 hidden h-4 w-4 text-slate-400 sm:block" aria-hidden />
      {languages.map(({ code, labelKey }) => {
        const active = i18n.language.startsWith(code)
        return (
          <button
            key={code}
            type="button"
            onClick={() => i18n.changeLanguage(code)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
              active
                ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/30'
                : 'text-slate-400 hover:text-white'
            }`}
            aria-pressed={active}
            aria-label={t(labelKey)}
          >
            {t(labelKey)}
          </button>
        )
      })}
    </div>
  )
}
