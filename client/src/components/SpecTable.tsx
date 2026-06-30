import type { SpecRow } from '../data/types'

type SpecTableProps = {
  title: string
  rows: SpecRow[]
  parameterLabel: string
  specificationLabel: string
}

export default function SpecTable({
  title,
  rows,
  parameterLabel,
  specificationLabel,
}: SpecTableProps) {
  return (
    <section className="py-12">
      <h2 className="mb-6 text-2xl font-bold text-white">{title}</h2>
      <div className="overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full min-w-[640px] text-start text-sm">
          <thead className="bg-white/5 text-slate-300">
            <tr>
              <th className="px-4 py-3 font-semibold">{parameterLabel}</th>
              <th className="px-4 py-3 font-semibold">{specificationLabel}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.parameter} className="border-t border-white/10">
                <td className="px-4 py-3 font-medium text-brand-300">{row.parameter}</td>
                <td className="px-4 py-3 text-slate-400">{row.specification}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
