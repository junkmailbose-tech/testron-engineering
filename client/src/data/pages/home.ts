import type { ContentBundle } from '../types'
import { images } from '../images'

export type HomeContent = {
  hero: { title: string; subtitle: string }
  advantages: {
    sectionLabel: string
    title: string
    intro: string
    description: string
    items: { title: string; description: string }[]
  }
  contact: { sectionLabel: string }
}

export const homeContent: ContentBundle<HomeContent> = {
  en: {
    hero: {
      title: 'Powering Polymer Innovation.',
      subtitle:
        'Testron Engineering is a Dynamic Plastic Processing and Polymer Solutions company built on strong engineering foundations and real industry experience.',
    },
    advantages: {
      sectionLabel: 'The Testron Advantage',
      title: 'Engineered Precision. Proven Performance. Long-Term Partnership.',
      intro: 'Choosing an engineering partner is not a purchasing decision; it is a production decision.',
      description:
        'At Testron Engineering, we understand that every machine, every screw design, and every process configuration directly impacts your output, product quality, and profitability.',
      items: [
        {
          title: 'Manufacturing Driven Expertise',
          description: 'Deep hands-on knowledge from real production floors, not just theory.',
        },
        {
          title: 'Custom Solutions — No Catalog Products',
          description:
            'Every system is engineered for your specific polymer, throughput, and quality targets.',
        },
        {
          title: 'Built For Continuous Industrial Performance',
          description: 'Machines designed for 24/7 operation with minimal downtime.',
        },
        {
          title: 'Reliability You Can Measure',
          description: 'Consistent output, repeatable quality, and transparent performance metrics.',
        },
      ],
    },
    contact: {
      sectionLabel: "Let's Talk!!!",
    },
  },
  ar: {
    hero: {
      title: 'نقود ابتكار البوليمر.',
      subtitle:
        'تسترون للهندسة شركة ديناميكية في معالجة البلاستيك وحلول البوليمر، مبنية على أسس هندسية قوية وخبرة صناعية حقيقية.',
    },
    advantages: {
      sectionLabel: 'ميزة تسترون',
      title: 'دقة هندسية. أداء مثبت. شراكة طويلة الأمد.',
      intro: 'اختيار شريك هندسي ليس قرار شراء؛ بل قرار إنتاج.',
      description:
        'في تسترون للهندسة، ندرك أن كل آلة، وكل تصميم برغي، وكل تكوين عملية يؤثر مباشرة على إنتاجك وجودة منتجك وربحيتك.',
      items: [
        {
          title: 'خبرة مدفوعة بالتصنيع',
          description: 'معرفة عملية عميقة من أرضيات الإنتاج الحقيقية، وليس النظرية فقط.',
        },
        {
          title: 'حلول مخصصة — بدون منتجات جاهزة',
          description: 'كل نظام مصمم هندسياً لبوليمرك وإنتاجك وأهداف جودتك المحددة.',
        },
        {
          title: 'مصمم للأداء الصناعي المستمر',
          description: 'آلات مصممة للتشغيل على مدار الساعة مع الحد الأدنى من التوقف.',
        },
        {
          title: 'موثوقية يمكنك قياسها',
          description: 'إنتاج متسق وجودة قابلة للتكرار ومقاييس أداء شفافة.',
        },
      ],
    },
    contact: {
      sectionLabel: 'لنتحدث!!!',
    },
  },
}

export { images as homeImages }
