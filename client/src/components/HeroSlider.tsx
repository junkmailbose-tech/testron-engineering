import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

type HeroSliderProps = {
  slides: readonly string[]
  title: string
  subtitle: string
}

const AUTOPLAY_MS = 6000

export default function HeroSlider({ slides, title, subtitle }: HeroSliderProps) {
  const [active, setActive] = useState(0)

  const goTo = useCallback(
    (index: number) => {
      setActive((index + slides.length) % slides.length)
    },
    [slides.length],
  )

  const next = useCallback(() => goTo(active + 1), [active, goTo])
  const prev = useCallback(() => goTo(active - 1), [active, goTo])

  useEffect(() => {
    if (slides.length <= 1) return
    const timer = window.setInterval(next, AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [next, slides.length])

  return (
    <section className="relative h-[min(72vh,680px)] min-h-[420px] w-full overflow-hidden pt-20">
      {slides.map((slide, index) => (
        <div
          key={slide}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === active ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden={index !== active}
        >
          <img
            src={slide}
            alt=""
            className="h-full w-full object-cover"
            loading={index === 0 ? 'eager' : 'lazy'}
          />
        </div>
      ))}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-slate-950/30" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-slate-950/40" />

      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">{subtitle}</p>
        </div>

        {slides.length > 1 && (
          <div className="mt-8 flex items-center gap-4">
            <button
              type="button"
              onClick={prev}
              className="rounded-full border border-white/20 bg-slate-950/50 p-2 text-white backdrop-blur-sm transition hover:bg-white/10"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
            </button>

            <div className="flex gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide}
                  type="button"
                  onClick={() => goTo(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === active ? 'w-8 bg-brand-400' : 'w-2 bg-white/40 hover:bg-white/60'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={index === active}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              className="rounded-full border border-white/20 bg-slate-950/50 p-2 text-white backdrop-blur-sm transition hover:bg-white/10"
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5 rtl:rotate-180" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
