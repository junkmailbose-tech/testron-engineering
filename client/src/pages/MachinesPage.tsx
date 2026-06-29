import { Link } from 'react-router-dom'
import { useLocalizedContent } from '../hooks/useLocalizedContent'
import { machinesContent } from '../data/pages/machines'
import { images } from '../data/images'
import PageHero from '../components/PageHero'
import SpecTable from '../components/SpecTable'
import ContactForm from '../components/ContactForm'
import { routes } from '../data/site'

export default function MachinesPage() {
  const content = useLocalizedContent(machinesContent)

  return (
    <main>
      <PageHero title={content.pageTitle} />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{content.hero.title}</h2>
            <div className="mt-6 space-y-4 text-slate-400">
              {content.hero.paragraphs.map((p) => (
                <p key={p.slice(0, 50)}>{p}</p>
              ))}
            </div>
            <h3 className="mt-8 text-lg font-semibold text-brand-300">Key Strengths</h3>
            <ul className="mt-4 space-y-2">
              {content.hero.strengths.map((s) => (
                <li key={s} className="flex gap-2 text-sm text-slate-400">
                  <span className="text-brand-400">•</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <img
            src={images.machinery}
            alt="Twin screw extruder"
            className="rounded-2xl border border-white/10 shadow-xl"
          />
        </div>

        <section className="mt-16">
          <h2 className="text-2xl font-bold text-white">{content.applications.title}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {content.applications.items.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm italic text-slate-500">{content.applications.note}</p>
        </section>

        <SpecTable title={content.specs.title} rows={content.specs.rows} />

        <section className="py-12">
          <h2 className="text-2xl font-bold text-white">{content.advantages.title}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {content.advantages.items.map((item) => (
              <li key={item} className="text-slate-400">
                • {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="py-12">
          <h2 className="text-2xl font-bold text-white">{content.customization.title}</h2>
          <p className="mt-4 text-slate-400">{content.customization.intro}</p>
          <ul className="mt-4 space-y-2 text-slate-400">
            {content.customization.items.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
          <p className="mt-6 font-medium text-brand-300">{content.customization.closing}</p>
        </section>

        <section className="py-12">
          <h2 className="text-2xl font-bold text-white">{content.support.title}</h2>
          <p className="mt-4 text-slate-400">{content.support.intro}</p>
          <ul className="mt-4 space-y-2 text-slate-400">
            {content.support.items.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-brand-500/30 bg-brand-950/30 p-8">
          <h2 className="text-2xl font-bold text-white">{content.closing.title}</h2>
          {content.closing.paragraphs.map((p) => (
            <p key={p} className="mt-4 text-slate-400">
              {p}
            </p>
          ))}
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold text-white">Let&apos;s Talk!!!</h2>
          <div className="mt-8 grid gap-12 lg:grid-cols-2">
            <ContactForm />
            <div className="text-slate-400">
              <Link to={routes.contact} className="text-brand-400 hover:text-brand-300">
                View contact offices →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
