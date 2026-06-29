import { useState } from 'react'
import { useLocalizedContent } from '../hooks/useLocalizedContent'
import { contactContent } from '../data/pages/contact'
import { images } from '../data/images'
import PageHero from '../components/PageHero'
import ContactForm from '../components/ContactForm'
import ContactMap from '../components/ContactMap'
import OfficeKindBadge from '../components/OfficeKindBadge'

export default function ContactPage() {
  const content = useLocalizedContent(contactContent)
  const [activeOffice, setActiveOffice] = useState(0)

  return (
    <main>
      <PageHero title={content.pageTitle} />

      <ContactMap
        offices={content.offices}
        activeIndex={activeOffice}
        onSelect={setActiveOffice}
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <img
              src={images.letsTalk}
              alt=""
              className="mb-8 rounded-2xl border border-white/10"
            />
            <h2 className="text-3xl font-bold text-white">{content.intro.title}</h2>
            <p className="mt-4 text-slate-400">{content.intro.description}</p>

            <div className="mt-10 space-y-6">
              {content.offices.map((office, index) => (
                <button
                  key={office.city}
                  type="button"
                  onClick={() => setActiveOffice(index)}
                  className={`w-full rounded-xl border p-5 text-start transition ${
                    index === activeOffice
                      ? office.kind === 'manufacturing'
                        ? 'border-amber-500/50 bg-amber-950/20'
                        : 'border-brand-500/50 bg-brand-950/40'
                      : 'border-white/10 bg-white/[0.03] hover:border-white/20'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-brand-300">{office.city}</h3>
                    <OfficeKindBadge office={office} />
                  </div>
                  <p className="mt-2 text-sm text-slate-400">{office.address}</p>
                  {office.phone && (
                    <a
                      href={`tel:${office.phone.replace(/\s/g, '')}`}
                      onClick={(e) => e.stopPropagation()}
                      className="mt-2 inline-block text-sm text-brand-400 hover:text-brand-300"
                    >
                      {office.phone}
                    </a>
                  )}
                </button>
              ))}
            </div>

            <div className="mt-8 text-slate-400">
              <p>enquiry@testronengineering.com</p>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </main>
  )
}
