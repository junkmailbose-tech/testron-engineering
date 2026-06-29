import L from 'leaflet'
import type { Office } from '../data/types'

const pinIconSize = 44
const pinAnchor = pinIconSize / 2

const manufacturingIcon = L.divIcon({
  className: 'custom-map-marker',
  html: `
    <div class="map-marker map-marker--manufacturing">
      <div class="map-marker__pin">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7-5-7 5V20"/>
          <path d="M9 22v-6h6v6"/>
          <path d="M9 10h.01"/>
          <path d="M15 10h.01"/>
          <path d="M10 14h4"/>
        </svg>
      </div>
    </div>
  `,
  iconSize: [pinIconSize, pinIconSize],
  iconAnchor: [pinAnchor, pinAnchor],
  popupAnchor: [0, -pinAnchor],
})

const regionalIcon = L.divIcon({
  className: 'custom-map-marker',
  html: `
    <div class="map-marker map-marker--regional">
      <div class="map-marker__pin">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/>
          <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/>
          <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/>
          <path d="M10 6h4"/>
          <path d="M10 10h4"/>
          <path d="M10 14h4"/>
          <path d="M10 18h4"/>
        </svg>
        <svg class="map-marker__badge" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
        </svg>
      </div>
    </div>
  `,
  iconSize: [pinIconSize, pinIconSize],
  iconAnchor: [pinAnchor, pinAnchor],
  popupAnchor: [0, -pinAnchor],
})

export function getOfficeMarkerIcon(office: Office): L.DivIcon {
  return office.kind === 'manufacturing' ? manufacturingIcon : regionalIcon
}

export const officeKindLabels = {
  en: {
    manufacturing: 'Manufacturing HQ',
    regional: 'Marketing Office · Service Teams · Spares',
  },
  ar: {
    manufacturing: 'المقر التصنيعي',
    regional: 'مكتب تسويق · فرق الخدمة · قطع الغيار',
  },
} as const
