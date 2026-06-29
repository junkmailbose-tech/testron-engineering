import type { ContentBundle } from '../types'
import { images } from '../images'

export type SparesServicesContent = {
  pageTitle: string
  hero: { title: string; paragraphs: string[] }
  spares: { title: string; description: string }
  services: { title: string; description: string }
  tagline: string
}

export const sparesServicesContent: ContentBundle<SparesServicesContent> = {
  en: {
    pageTitle: 'Spares & Services',
    hero: {
      title: 'Engineered for Longevity. Built for Performance.',
      paragraphs: [
        'Our precision spares are not just replacements — they are performance upgrades designed to extend equipment life, improve output consistency, and reduce operational cost.',
        'With manufacturing strength in India and expanding support in the UAE & GCC, Testron Engineering delivers complete lifecycle solutions — from training and upgrades to maintenance and manpower support.',
      ],
    },
    spares: {
      title: 'Spares',
      description:
        'Precision-manufactured twin-screw elements, barrels, gearboxes, dies, melt pumps, and heating components — built in-house for exact fitment and long service life.',
    },
    services: {
      title: 'Services',
      description:
        'Complete technical support including operator training, process consultation, breakdown support, repairs, AMC, performance audits, machine upgrades, and manpower consultation.',
    },
    tagline: "We don't just keep your machines running. We make them perform at their best.",
  },
  ar: {
    pageTitle: 'قطع الغيار والخدمات',
    hero: {
      title: 'مصمم للدوام. مبني للأداء.',
      paragraphs: [
        'قطع الغيار الدقيقة لدينا ليست مجرد بدائل — بل ترقيات أداء مصممة لإطالة عمر المعدات وتحسين اتساق الإنتاج وتقليل التكلفة التشغيلية.',
        'بقوة تصنيعية في الهند ودعم مت expanding في الإمارات ودول الخليج، تسترون للهندسة تقدم حلول دورة حياة كاملة.',
      ],
    },
    spares: {
      title: 'قطع الغيار',
      description:
        'عناصر لولبية مزدوجة وأسطوانات وعلب تروس وقوالب ومضخات ذوبان ومكونات تسخين مصنعة بدقة داخلياً.',
    },
    services: {
      title: 'الخدمات',
      description:
        'دعم تقني كامل يشمل التدريb والاستشارة والدعm السريع والإصلاحات وAMC ومراجعات الأداء وترقيات الآلات.',
    },
    tagline: 'لا نكتفي بإبقاء آلاتكم تعمل. نجعلها تؤدي بأفضل ما لديها.',
  },
}

export { images }
