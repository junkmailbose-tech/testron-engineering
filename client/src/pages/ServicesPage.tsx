import { useLocalizedContent } from '../hooks/useLocalizedContent'
import { servicesContent } from '../data/pages/services'
import PageHero from '../components/PageHero'
import ContactForm from '../components/ContactForm'

export default function ServicesPage() {
  const content = useLocalizedContent(servicesContent)

  return (
    <main>
      <PageHero title={content.pageTitle} />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold text-white">{content.hero.title}</h2>
          {content.hero.paragraphs.map((p) => (
            <p key={p} className="mt-4 text-slate-400">
              {p}
            </p>
          ))}
        </div>

        <div className="mt-16 space-y-16">
          {content.services.map((service, index) => (
            <article
              key={service.title}
              className={`grid gap-10 lg:grid-cols-2 lg:items-center ${index % 2 === 1 ? '' : ''}`}
            >
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                <p className="mt-4 text-slate-400">{service.intro}</p>
                <ul className="mt-6 space-y-2">
                  {service.items.map((item) => (
                    <li key={item} className="text-sm text-slate-400">
                      • {item}
                    </li>
                  ))}
                </ul>
                {service.result && (
                  <p className="mt-4 text-sm font-medium text-brand-300">{service.result}</p>
                )}
              </div>
              {service.image && (
                <img
                  src={service.image}
                  alt={service.title}
                  className={`rounded-2xl border border-white/10 ${index % 2 === 1 ? 'lg:order-1' : ''}`}
                />
              )}
            </article>
          ))}
        </div>

        <section className="mt-16">
          <h2 className="text-3xl font-bold text-white">Let&apos;s Talk!!!</h2>
          <div className="mt-8 max-w-2xl">
            <ContactForm />
          </div>
        </section>
      </div>
    </main>
  )
}
