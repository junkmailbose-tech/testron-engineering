import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import { useTranslation } from 'react-i18next'
import L from 'leaflet'
import { Building2, Factory } from 'lucide-react'
import type { Office } from '../data/types'
import { getOfficeMarkerIcon, officeKindLabels } from './mapMarkers'
import OfficeKindBadge from './OfficeKindBadge'
import ConnectivityLines from './ConnectivityLines'
import 'leaflet/dist/leaflet.css'

function FitAllOffices({ offices }: { offices: Office[] }) {
  const map = useMap()

  useEffect(() => {
    if (offices.length === 0) return

    const bounds = L.latLngBounds(
      offices.map((office) => [office.lat, office.lng] as [number, number]),
    )

    map.fitBounds(bounds, { padding: [48, 48], maxZoom: 4 })
  }, [map, offices])

  return null
}

/** Page scroll passes through the map; zoom only with Ctrl/Cmd + wheel or +/- controls. */
function MapScrollBehavior() {
  const map = useMap()

  useEffect(() => {
    map.scrollWheelZoom.disable()

    const container = map.getContainer()

    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return

      e.preventDefault()
      e.stopPropagation()

      if (e.deltaY > 0) map.zoomOut()
      else if (e.deltaY < 0) map.zoomIn()
    }

    container.addEventListener('wheel', onWheel, { passive: false })
    return () => container.removeEventListener('wheel', onWheel)
  }, [map])

  return null
}

const zoomHintLabels = {
  en: 'Use Ctrl + scroll to zoom · +/- buttons also work',
  ar: 'استخدم Ctrl + التمرير للتكبير · أو أزرار +/-',
} as const

const connectivityLegend = {
  en: 'Connected to Manufacturing HQ',
  ar: 'متصل بالمقر التصنيعي',
} as const

type ContactMapProps = {
  offices: Office[]
  activeIndex: number
  onSelect: (index: number) => void
}

export default function ContactMap({ offices, activeIndex, onSelect }: ContactMapProps) {
  const { i18n } = useTranslation()
  const lang = i18n.language.startsWith('ar') ? 'ar' : 'en'
  const labels = officeKindLabels[lang]

  const center = offices.reduce(
    (acc, office) => ({ lat: acc.lat + office.lat, lng: acc.lng + office.lng }),
    { lat: 0, lng: 0 },
  )
  const mapCenter: [number, number] = [
    center.lat / offices.length,
    center.lng / offices.length,
  ]

  return (
    <section className="border-y border-white/10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-900/80 px-4 py-3 sm:px-6">
        <div className="flex flex-wrap gap-2">
          {offices.map((office, index) => (
            <button
              key={office.city}
              type="button"
              onClick={() => onSelect(index)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                index === activeIndex
                  ? office.kind === 'manufacturing'
                    ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30'
                    : 'bg-brand-600 text-white shadow-lg shadow-brand-600/30'
                  : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {office.kind === 'manufacturing' ? (
                <Factory className="h-3.5 w-3.5" />
              ) : (
                <Building2 className="h-3.5 w-3.5" />
              )}
              {office.city}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-amber-500" />
            {labels.manufacturing}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-brand-500" />
            {labels.regional}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0 w-5 border-t-2 border-dashed border-brand-400/70" />
            {connectivityLegend[lang]}
          </span>
        </div>
      </div>

      <div className="relative h-[420px] w-full sm:h-[480px]">
        <p className="pointer-events-none absolute bottom-3 start-3 z-[1000] rounded-lg bg-slate-950/85 px-3 py-1.5 text-[11px] text-slate-400 shadow-lg backdrop-blur-sm">
          {zoomHintLabels[lang]}
        </p>
        <MapContainer
          center={mapCenter}
          zoom={2}
          scrollWheelZoom={false}
          className="z-0 h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapScrollBehavior />
          <FitAllOffices offices={offices} />
          <ConnectivityLines offices={offices} activeIndex={activeIndex} />
          {offices.map((office, index) => (
            <Marker
              key={office.city}
              position={[office.lat, office.lng]}
              icon={getOfficeMarkerIcon(office)}
              eventHandlers={{ click: () => onSelect(index) }}
            >
              <Popup>
                <div className="text-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <strong>{office.city}</strong>
                    <OfficeKindBadge office={office} />
                  </div>
                  <p className="mt-1 max-w-[240px]">{office.address}</p>
                  {office.phone && <p className="mt-1">{office.phone}</p>}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </section>
  )
}
