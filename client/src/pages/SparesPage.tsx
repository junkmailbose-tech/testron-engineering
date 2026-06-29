import { useLocalizedContent } from '../hooks/useLocalizedContent'
import { sparesContent } from '../data/pages/spares'
import PageHero from '../components/PageHero'
import ContactForm from '../components/ContactForm'
import { images } from '../data/images'

export default function SparesPage() {
  const content = useLocalizedContent(sparesContent)

  return (
    <main>
      <PageHero title={content.pageTitle} />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {content.sections.map((section, index) => (
          <article
            key={section.title}
            className={`grid gap-10 py-12 ${index > 0 ? 'border-t border-white/10' : ''} lg:grid-cols-2 lg:items-start`}
          >
            <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
              <h2 className="text-2xl font-bold text-white">{section.title}</h2>
              <p className="mt-4 text-slate-400">{section.description}</p>
              {section.specs && (
                <ul className="mt-6 space-y-2">
                  {section.specs.map((spec) => (
                    <li key={spec} className="text-sm text-slate-500">
                      • {spec}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {section.image && (
              <img
                src={section.image}
                alt={section.title}
                className={`rounded-2xl border border-white/10 ${index % 2 === 1 ? 'lg:order-1' : ''}`}
              />
            )}
          </article>
        ))}

        <section className="mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-8 lg:grid lg:grid-cols-2 lg:gap-8">
          <div>
            <h2 className="text-2xl font-bold text-white">{content.whyChoose.title}</h2>
            <ul className="mt-6 space-y-3">
              {content.whyChoose.items.map((item) => (
                <li key={item} className="text-slate-400">
                  • {item}
                </li>
              ))}
            </ul>
          </div>
          <img
            src={images.whyChooseSpares}
            alt={content.whyChoose.title}
            className="mt-8 rounded-xl border border-white/10 lg:mt-0"
          />
        </section>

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
