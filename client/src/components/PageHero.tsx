export default function PageHero({ title }: { title: string }) {
  return (
    <section className="border-b border-white/10 bg-gradient-to-b from-brand-950/80 to-slate-950 pt-28 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h1>
      </div>
    </section>
  )
}
