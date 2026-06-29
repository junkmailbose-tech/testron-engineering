import { createContentBundle, type ContentBundle } from '../localize'
import type { Office } from '../types'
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

const officesZh: Office[] = [
  {
    city: '阿治曼，阿联酋',
    address:
      'Amber Gem Tower One，CWS-2V-228017，26 层，Sheikh Khalifa Street，Rashideya 3，阿治曼，阿拉伯联合酋长国 — 营销办公室 · 服务团队 · 备件',
    phone: '+971-52 148 6040',
    lat: 25.3940927,
    lng: 55.4314831,
    kind: 'regional' as const,
  },
  {
    city: '班加罗尔，印度',
    address: 'Bangalore，Karnataka，印度 — 制造总部',
    phone: '+91-95384 09062',
    lat: 12.9920663,
    lng: 77.7087676,
    kind: 'manufacturing' as const,
  },
  {
    city: 'Hawkesbury，安大略省',
    address: 'Hawkesbury，安大略省，加拿大 — 营销办公室 · 服务团队 · 备件',
    phone: '+1-506 471 2650',
    lat: 46.2106818,
    lng: -71.4191122,
    kind: 'regional' as const,
  },
  {
    city: '诺里奇，英国',
    address: 'Norwich，英国 — 营销办公室 · 服务团队 · 备件',
    lat: 52.6409747,
    lng: 1.2040937,
    kind: 'regional' as const,
  },
  {
    city: '利雅得，沙特阿拉伯',
    address: '利雅得，沙特阿拉伯 — 营销办公室 · 服务团队 · 备件',
    lat: 24.7231093,
    lng: 46.1633149,
    kind: 'regional' as const,
  },
]

const officesHi: Office[] = [
  {
    city: 'अजमान, UAE',
    address:
      'Amber Gem Tower One, CWS-2V-228017, 26वीं मंजिल, Sheikh Khalifa Street, Rashideya 3, अजमान, संयुक्त अरब अमीरात — मार्केटिंग कार्यालय · सेवा टीम · स्पेयर पार्ट्स',
    phone: '+971-52 148 6040',
    lat: 25.3940927,
    lng: 55.4314831,
    kind: 'regional' as const,
  },
  {
    city: 'बेंगलुरु, भारत',
    address: 'Bangalore, Karnataka, भारत — विनिर्माण मुख्यालय',
    phone: '+91-95384 09062',
    lat: 12.9920663,
    lng: 77.7087676,
    kind: 'manufacturing' as const,
  },
  {
    city: 'Hawkesbury, Ontario',
    address: 'Hawkesbury, Ontario, कनाडा — मार्केटिंग कार्यालय · सेवा टीम · स्पेयर पार्ट्स',
    phone: '+1-506 471 2650',
    lat: 46.2106818,
    lng: -71.4191122,
    kind: 'regional' as const,
  },
  {
    city: 'Norwich, UK',
    address: 'Norwich, यूनाइटेड किंगडम — मार्केटिंग कार्यालय · सेवा टीम · स्पेयर पार्ट्स',
    lat: 52.6409747,
    lng: 1.2040937,
    kind: 'regional' as const,
  },
  {
    city: 'रियाद, सऊदी अरब',
    address: 'रियाद, सऊदी अरब — मार्केटिंग कार्यालय · सेवा टीम · स्पेयर पार्ट्स',
    lat: 24.7231093,
    lng: 46.1633149,
    kind: 'regional' as const,
  },
]

const officesEs: Office[] = [
  {
    city: 'Ajman, EAU',
    address:
      'Amber Gem Tower One, CWS-2V-228017, piso 26, Sheikh Khalifa Street, Rashideya 3, Ajman, Emiratos Árabes Unidos — Oficina comercial · Equipos de servicio · Repuestos',
    phone: '+971-52 148 6040',
    lat: 25.3940927,
    lng: 55.4314831,
    kind: 'regional' as const,
  },
  {
    city: 'Bengaluru, India',
    address: 'Bangalore, Karnataka, India — Sede de manufactura',
    phone: '+91-95384 09062',
    lat: 12.9920663,
    lng: 77.7087676,
    kind: 'manufacturing' as const,
  },
  {
    city: 'Hawkesbury, Ontario',
    address: 'Hawkesbury, Ontario, Canadá — Oficina comercial · Equipos de servicio · Repuestos',
    phone: '+1-506 471 2650',
    lat: 46.2106818,
    lng: -71.4191122,
    kind: 'regional' as const,
  },
  {
    city: 'Norwich, Reino Unido',
    address: 'Norwich, Reino Unido — Oficina comercial · Equipos de servicio · Repuestos',
    lat: 52.6409747,
    lng: 1.2040937,
    kind: 'regional' as const,
  },
  {
    city: 'Riad, Arabia Saudita',
    address: 'Riad, Arabia Saudita — Oficina comercial · Equipos de servicio · Repuestos',
    lat: 24.7231093,
    lng: 46.1633149,
    kind: 'regional' as const,
  },
]

const officesFr: Office[] = [
  {
    city: 'Ajman, EAU',
    address:
      'Amber Gem Tower One, CWS-2V-228017, 26e étage, Sheikh Khalifa Street, Rashideya 3, Ajman, Émirats arabes unis — Bureau commercial · Équipes de service · Pièces détachées',
    phone: '+971-52 148 6040',
    lat: 25.3940927,
    lng: 55.4314831,
    kind: 'regional' as const,
  },
  {
    city: 'Bengaluru, Inde',
    address: 'Bangalore, Karnataka, Inde — Siège de fabrication',
    phone: '+91-95384 09062',
    lat: 12.9920663,
    lng: 77.7087676,
    kind: 'manufacturing' as const,
  },
  {
    city: 'Hawkesbury, Ontario',
    address: 'Hawkesbury, Ontario, Canada — Bureau commercial · Équipes de service · Pièces détachées',
    phone: '+1-506 471 2650',
    lat: 46.2106818,
    lng: -71.4191122,
    kind: 'regional' as const,
  },
  {
    city: 'Norwich, Royaume-Uni',
    address: 'Norwich, Royaume-Uni — Bureau commercial · Équipes de service · Pièces détachées',
    lat: 52.6409747,
    lng: 1.2040937,
    kind: 'regional' as const,
  },
  {
    city: 'Riyad, Arabie saoudite',
    address: 'Riyad, Arabie saoudite — Bureau commercial · Équipes de service · Pièces détachées',
    lat: 24.7231093,
    lng: 46.1633149,
    kind: 'regional' as const,
  },
]

const officesPt: Office[] = [
  {
    city: 'Ajman, EAU',
    address:
      'Amber Gem Tower One, CWS-2V-228017, 26º andar, Sheikh Khalifa Street, Rashideya 3, Ajman, Emirados Árabes Unidos — Escritório comercial · Equipes de serviço · Peças de reposição',
    phone: '+971-52 148 6040',
    lat: 25.3940927,
    lng: 55.4314831,
    kind: 'regional' as const,
  },
  {
    city: 'Bengaluru, Índia',
    address: 'Bangalore, Karnataka, Índia — Sede de manufatura',
    phone: '+91-95384 09062',
    lat: 12.9920663,
    lng: 77.7087676,
    kind: 'manufacturing' as const,
  },
  {
    city: 'Hawkesbury, Ontário',
    address: 'Hawkesbury, Ontário, Canadá — Escritório comercial · Equipes de serviço · Peças de reposição',
    phone: '+1-506 471 2650',
    lat: 46.2106818,
    lng: -71.4191122,
    kind: 'regional' as const,
  },
  {
    city: 'Norwich, Reino Unido',
    address: 'Norwich, Reino Unido — Escritório comercial · Equipes de serviço · Peças de reposição',
    lat: 52.6409747,
    lng: 1.2040937,
    kind: 'regional' as const,
  },
  {
    city: 'Riade, Arábia Saudita',
    address: 'Riade, Arábia Saudita — Escritório comercial · Equipes de serviço · Peças de reposição',
    lat: 24.7231093,
    lng: 46.1633149,
    kind: 'regional' as const,
  },
]

export const contactContent: ContentBundle<ContactContent> = createContentBundle({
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
  zh: {
    pageTitle: '我们的布局与办事处',
    intro: {
      title: '联系我们！',
      description: '让我们为您的工艺打造合适的解决方案。联系我们，我们的团队将以清晰、务实的方式回复您。',
    },
    offices: officesZh,
  },
  hi: {
    pageTitle: 'हमारी उपस्थिति और कार्यालय',
    intro: {
      title: 'आइए बात करें!!!',
      description:
        'आइए आपकी प्रक्रिया के लिए काम करने वाला समाधान बनाएं। संपर्क करें और हमारी टीम स्पष्ट, व्यावहारिक दृष्टिकोण के साथ जवाब देगी।',
    },
    offices: officesHi,
  },
  es: {
    pageTitle: 'Nuestra presencia y oficinas',
    intro: {
      title: '¡Hablemos!',
      description:
        'Construyamos una solución que funcione para su proceso. Contáctenos y nuestro equipo responderá con un enfoque claro y práctico.',
    },
    offices: officesEs,
  },
  fr: {
    pageTitle: 'Notre présence et nos bureaux',
    intro: {
      title: 'Parlons-en !!!',
      description:
        'Construisons une solution adaptée à votre processus. Contactez-nous et notre équipe vous répondra avec une approche claire et pragmatique.',
    },
    offices: officesFr,
  },
  pt: {
    pageTitle: 'Nossa presença e escritórios',
    intro: {
      title: 'Vamos conversar!!!',
      description:
        'Vamos construir uma solução que funcione para o seu processo. Entre em contato e nossa equipe responderá com uma abordagem clara e prática.',
    },
    offices: officesPt,
  },
})

export { images }
