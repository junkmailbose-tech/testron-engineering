import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Globe, ChevronDown } from 'lucide-react'
import LanguageFlag from './LanguageFlag'
import { LANGUAGE_NAMES, resolveLanguage, SUPPORTED_LANGUAGES, type LanguageCode } from '../i18n/languages'

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const current = resolveLanguage(i18n.language)
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function selectLanguage(code: LanguageCode) {
    i18n.changeLanguage(code)
    setOpen(false)
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-2 ps-3 pe-3 text-xs font-semibold text-slate-200 backdrop-blur-sm transition-colors hover:border-white/20 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 sm:text-sm"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Select language"
      >
        <Globe className="h-4 w-4 shrink-0 text-slate-400" aria-hidden />
        <span>{LANGUAGE_NAMES[current]}</span>
        <LanguageFlag code={current} />
        <ChevronDown
          className={`h-3.5 w-3.5 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Languages"
          className="absolute end-0 top-[calc(100%+0.5rem)] z-50 min-w-[11rem] overflow-hidden rounded-xl border border-white/10 bg-slate-900 py-1 shadow-xl"
        >
          {SUPPORTED_LANGUAGES.map((code) => {
            const active = code === current
            return (
              <li key={code} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => selectLanguage(code)}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-start text-sm transition-colors ${
                    active
                      ? 'bg-brand-600/20 text-brand-300'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{LANGUAGE_NAMES[code]}</span>
                  <LanguageFlag code={code} />
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
