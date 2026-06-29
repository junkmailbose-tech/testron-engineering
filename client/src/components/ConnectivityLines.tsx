import { Polyline } from 'react-leaflet'
import type { Office } from '../data/types'
import { createConnectionArc } from '../utils/connectionArc'

type ConnectivityLinesProps = {
  offices: Office[]
  activeIndex: number
}

export default function ConnectivityLines({ offices, activeIndex }: ConnectivityLinesProps) {
  const hub = offices.find((office) => office.kind === 'manufacturing')
  const regional = offices.filter((office) => office.kind !== 'manufacturing')

  if (!hub) return null

  const hubIndex = offices.indexOf(hub)
  const hubPoint: [number, number] = [hub.lat, hub.lng]

  return (
    <>
      {regional.map((office) => {
        const officeIndex = offices.indexOf(office)
        const highlighted = activeIndex === hubIndex || activeIndex === officeIndex

        const positions = createConnectionArc(hubPoint, [office.lat, office.lng])

        return (
          <Polyline
            key={office.city}
            positions={positions}
            pathOptions={{
              color: highlighted ? '#59c0ff' : '#33a3ff',
              weight: highlighted ? 2.5 : 1.5,
              opacity: highlighted ? 0.66 : 0.26,
              dashArray: highlighted ? '10 6' : '6 10',
              lineCap: 'round',
              lineJoin: 'round',
            }}
            interactive={false}
          />
        )
      })}
    </>
  )
}
