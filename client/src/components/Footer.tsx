import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MapPin, Mail, Phone } from 'lucide-react'
import { footerContent, footerLinks, navLabels, routes } from '../data/site'
import { pickLocalized } from '../data/localize'
import { images } from '../data/images'

export default function Footer() {
  const { i18n } = useTranslation()
  const content = pickLocalized(footerContent, i18n.language)
  const labels = pickLocalized(navLabels, i18n.language)
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to={routes.home}>
              <img src={images.logoBlue} alt="Testron Engineering" className="h-16 w-auto sm:h-20" />
            </Link>
            <p className="mt-4 text-sm italic text-slate-400">
              &ldquo;{content.tagline}&rdquo;
            </p>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-300">
              <MapPin className="h-4 w-4 text-brand-400" />
              {content.locationLabel}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">{content.location}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
              {content.quickLinks}
            </h3>
            <ul className="mt-3 space-y-2">
              {footerLinks.map(({ key, path }) => (
                <li key={key}>
                  <Link
                    to={path}
                    className="text-sm text-slate-500 transition-colors hover:text-brand-400"
                  >
                    {labels[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-300">
              <Mail className="h-4 w-4 text-brand-400" />
              {content.emailLabel}
            </h3>
            <a
              href={`mailto:${content.email}`}
              className="mt-3 block text-sm text-brand-400 hover:text-brand-300"
            >
              {content.email}
            </a>
            <h3 className="mt-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-300">
              <Phone className="h-4 w-4 text-brand-400" />
              {content.phoneLabel}
            </h3>
            <ul className="mt-3 space-y-1">
              {content.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s/g, '')}`}
                    className="text-sm text-slate-500 hover:text-brand-400"
                  >
                    {phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-slate-600">
          {content.copyright.replace('{{year}}', String(year))}
        </div>
      </div>
    </footer>
  )
}
