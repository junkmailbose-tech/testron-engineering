import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, X, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { navItems, navLabels, routes, footerLinks } from '../data/site'
import { pickLocalized } from '../data/localize'
import LanguageSwitcher from './LanguageSwitcher'
import { images } from '../data/images'

export default function Header() {
  const { i18n } = useTranslation()
  const labels = pickLocalized(navLabels, i18n.language)
  const [open, setOpen] = useState(false)
  const [subOpen, setSubOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to={routes.home} className="flex items-center gap-3">
          <img src={images.logo} alt="Testron Engineering" className="h-12 w-auto sm:h-14" />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {navItems.map(({ key, path }) =>
            key === 'sparesServices' ? (
              <div key={key} className="relative group">
                <Link
                  to={path}
                  className="inline-flex items-center gap-1 text-sm font-medium text-slate-300 transition-colors hover:text-brand-400"
                >
                  {labels[key]}
                  <ChevronDown className="h-4 w-4" />
                </Link>
                <div className="invisible absolute start-0 top-full pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                  <div className="min-w-[180px] rounded-xl border border-white/10 bg-slate-900 py-2 shadow-xl">
                    <Link
                      to={routes.spares}
                      className="block px-4 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-brand-400"
                    >
                      {labels.spares}
                    </Link>
                    <Link
                      to={routes.services}
                      className="block px-4 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-brand-400"
                    >
                      {labels.services}
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={key}
                to={path}
                className="text-sm font-medium text-slate-300 transition-colors hover:text-brand-400"
              >
                {labels[key]}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher />
          <Link
            to={routes.contact}
            className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition-all hover:bg-brand-500"
          >
            {labels.contact}
          </Link>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-slate-300 hover:bg-white/10"
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-slate-950 px-4 py-4 lg:hidden">
          {navItems.map(({ key, path }) => (
            <Link
              key={key}
              to={path}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-4 py-3 text-sm font-medium text-slate-300 hover:bg-white/5"
            >
              {labels[key]}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => setSubOpen(!subOpen)}
            className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm text-slate-400"
          >
            {labels.spares} / {labels.services}
            <ChevronDown className={`h-4 w-4 transition ${subOpen ? 'rotate-180' : ''}`} />
          </button>
          {subOpen && (
            <div className="ms-4 border-s border-white/10 ps-4">
              {footerLinks
                .filter((l) => l.key === 'spares' || l.key === 'services')
                .map(({ key, path }) => (
                  <Link
                    key={key}
                    to={path}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-sm text-slate-400 hover:text-brand-400"
                  >
                    {labels[key]}
                  </Link>
                ))}
            </div>
          )}
          <Link
            to={routes.contact}
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full bg-brand-600 px-4 py-3 text-center text-sm font-semibold text-white"
          >
            {labels.contact}
          </Link>
        </nav>
      )}
    </header>
  )
}
