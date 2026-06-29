import type { ContentBundle, Office } from '../types'
import { images } from '../images'

export type ContactContent = {
  pageTitle: string
  intro: { title: string; description: string }
  offices: Office[]
}

const officesEn: Office[] = [
  {
    city: 'Ajman, UAE',
    address:
      'Amber Gem Tower One, CWS-2V-228017, 26th floor, Sheikh Khalifa Street, Rashideya 3, Ajman, United Arab Emirates — Marketing Office · Service Teams · Spares',
    phone: '+971-52 148 6040',
    lat: 25.3940927,
    lng: 55.4314831,
    kind: 'regional' as const,
  },
  {
    city: 'Bengaluru, India',
    address: 'Bangalore, Karnataka, India — Manufacturing Headquarters',
    phone: '+91-95384 09062',
    lat: 12.9920663,
    lng: 77.7087676,
    kind: 'manufacturing' as const,
  },
  {
    city: 'Hawkesbury, Ontario',
    address: 'Hawkesbury, Ontario, Canada — Marketing Office · Service Teams · Spares',
    phone: '+1-506 471 2650',
    lat: 46.2106818,
    lng: -71.4191122,
    kind: 'regional' as const,
  },
  {
    city: 'Norwich, UK',
    address: 'Norwich, United Kingdom — Marketing Office · Service Teams · Spares',
    lat: 52.6409747,
    lng: 1.2040937,
    kind: 'regional' as const,
  },
  {
    city: 'Riyadh, Saudi Arabia',
    address: 'Riyadh, Saudi Arabia — Marketing Office · Service Teams · Spares',
    lat: 24.7231093,
    lng: 46.1633149,
    kind: 'regional' as const,
  },
]

const officesAr: Office[] = [
  {
    city: 'عجمان، الإمارات',
    address:
      'برج Amber Gem Tower One، CWS-2V-228017، الطابق 26، شارع الشيخ خليفة، راشدية 3، عجمان، الإمارات العربية المتحدة — مكتب تسويق · فرق الخدمة · قطع الغيار',
    phone: '+971-52 148 6040',
    lat: 25.3940927,
    lng: 55.4314831,
    kind: 'regional' as const,
  },
  {
    city: 'بengaluru، الهند',
    address: 'بengaluru، Karnataka، الهند — المقر التصنيعي',
    phone: '+91-95384 09062',
    lat: 12.9920663,
    lng: 77.7087676,
    kind: 'manufacturing' as const,
  },
  {
    city: 'Hawkesbury، Ontario',
    address: 'Hawkesbury، Ontario، كanada — مكتب تسويق · فرق الخدمة · قطع الغيار',
    phone: '+1-506 471 2650',
    lat: 46.2106818,
    lng: -71.4191122,
    kind: 'regional' as const,
  },
  {
    city: 'Norwich، المملكة المتحدة',
    address: 'Norwich، المملكة المتحدة — مكتب تسويق · فرق الخدمة · قطع الغيار',
    lat: 52.6409747,
    lng: 1.2040937,
    kind: 'regional' as const,
  },
  {
    city: 'الرياض، السعودية',
    address: 'الرياض، المملكة العربية السعودية — مكتب تسويق · فرق الخدمة · قطع الغيار',
    lat: 24.7231093,
    lng: 46.1633149,
    kind: 'regional' as const,
  },
]

export const contactContent: ContentBundle<ContactContent> = {
  en: {
    pageTitle: 'Our Presence and Offices',
    intro: {
      title: "Let's Talk!!!",
      description:
        "Let's build a solution that works for your process. Reach out and our team will get back with a clear, practical approach.",
    },
    offices: officesEn,
  },
  ar: {
    pageTitle: 'تواجدنا ومكاتبنا',
    intro: {
      title: 'لنتحدث!!!',
      description:
        'لنبني حلاً يناسب عمليتك. تواصل معنا وسيرد فريقنا بم approach عملي وواضح.',
    },
    offices: officesAr,
  },
}

export { images }
