import type { ContentBundle } from '../types'
import { images } from '../images'

export type AboutContent = {
  pageTitle: string
  welcome: { label: string; title: string; paragraphs: string[] }
  aim: { label: string; title: string; paragraphs: string[] }
  values: { title: string; description: string }[]
  offerings: {
    title: string
    subtitle: string
    items: { title: string; description: string }[]
  }
}

export const aboutContent: ContentBundle<AboutContent> = {
  en: {
    pageTitle: 'About',
    welcome: {
      label: 'WELCOME TO TESTRON ENGINEERING',
      title: 'Testron is the perfect choice for your business machine needs.',
      paragraphs: [
        'Testron Engineering is a dynamic Plastic Processing & Polymer Solutions company built on strong engineering foundations and real industry experience. From our manufacturing base in Bangalore, India, we have successfully designed, built, and installed machinery for 50+ industries, helping manufacturers enhance productivity, precision, and profitability.',
        'Today, we are expanding our strong engineering footprint into the Global Market, bringing world-class machinery, customized polymer solutions, and expert consultation tailored to regional industry needs.',
      ],
    },
    aim: {
      label: 'Our Aim',
      title: "To be the engineering force behind our clients' production excellence.",
      paragraphs: [
        'We aim to transform complex processing requirements into robust, high-performance solutions that deliver consistency, efficiency, and reliability at scale. Our focus is not just on building machines, but on enabling industries to operate with confidence through precision, durability, and intelligent design.',
        'Every project we undertake is aligned with one goal — to create solutions that perform seamlessly in real manufacturing environments and stand the test of continuous industrial operation.',
      ],
    },
    values: [
      { title: 'Responsibility', description: 'We are serious people' },
      { title: 'Creativity', description: 'Through Creativity, Integrity & Innovation' },
      { title: 'Quality', description: 'Precision engineered. Performance guaranteed.' },
    ],
    offerings: {
      title: 'Fully Optimised: The Only machine You Need',
      subtitle:
        'Precision engineered. Performance guaranteed. One optimized solution for all your extrusion needs.',
      items: [
        {
          title: "Custom Machine's",
          description:
            "Every machine we deliver is engineered specifically for your material, output requirements, and production conditions. We don't adapt catalog products — we design solutions that fit your process perfectly, ensuring higher efficiency, consistency, and long-term performance.",
        },
        {
          title: 'Spares',
          description:
            'Our spares are manufactured to exact specifications using high-grade materials to ensure durability and consistent operation. From barrels and screws to critical wear parts, every component is built to minimize downtime and maintain peak machine performance.',
        },
        {
          title: 'Machinery Servicing',
          description:
            'We provide end-to-end servicing backed by deep technical expertise. From troubleshooting and refurbishment to performance optimization, our focus is to keep your operations running efficiently with minimal interruption.',
        },
        {
          title: 'Process Improvement',
          description:
            'We analyze your existing process and identify opportunities to enhance performance, product quality, and throughput. Our approach is practical and results-driven — delivering measurable improvements where it matters most.',
        },
      ],
    },
  },
  ar: {
    pageTitle: 'من نحن',
    welcome: {
      label: 'مرحباً بكم في تسترون للهندسة',
      title: 'تسترون هي الخيار الأمثل لاحتياجات آلات أعمالكم.',
      paragraphs: [
        'تسترون للهندسة شركة ديناميكية في معالجة البلاستيك وحلول البوليمر، مبنية على أسس هندسية قوية وخبرة صناعية حقيقية. من قاعدتنا التصنيعية في بنغalore، الهند، صممنا وبنينا ونصبنا آلاتاً لأكثر من 50 صناعة، مساعدة المصنعين على تعزيز الإنتاجية والدقة والربحية.',
        'اليوم، نوسّع بصمتنا الهندسية القوية إلى السوق العالمي، مقدمين آلات عالمية المستوى وحلول بوليمر مخصصة واستشارات خبراء مصممة لاحتياجات الصناعة الإقليمية.',
      ],
    },
    aim: {
      label: 'هدفنا',
      title: 'أن نكون القوة الهندسية وراء تميز إنتاج عملائنا.',
      paragraphs: [
        'نسعى لتحويل متطلبات المعالجة المعقدة إلى حلول قوية وعالية الأداء توفر الاتساق والكفاءة والموثوقية على نطاق واسع. تركيزنا ليس فقط على بناء الآلات، بل على تمكين الصناعات من العمل بثقة من خلال الدقة والمتانة والتصميم الذكي.',
        'كل مشروع نتولاه يتماشى مع هدف واحد — إنشاء حلول تعمل بسلاسة في بيئات التصنيع الحقيقية وتصمد أمام اختبار التشغيل الصناعي المستمر.',
      ],
    },
    values: [
      { title: 'المسؤولية', description: 'نحن جادون' },
      { title: 'الإبداع', description: 'من خلال الإبداع والنزاهة والابتكار' },
      { title: 'الجودة', description: 'هندسة دقيقة. أداء مضمون.' },
    ],
    offerings: {
      title: 'محسّن بالكامل: الآلة الوحيدة التي تحتاجها',
      subtitle: 'هندسة دقيقة. أداء مضمون. حل واحد محسّن لجميع احتياجات البثق.',
      items: [
        {
          title: 'آلات مخصصة',
          description:
            'كل آلة نسلمها مصممة هندسياً خصيصاً لمادتك ومتطلبات إنتاجك وظروف تشغيلك. لا نكيف منتجات كatalog — نصمم حلولاً تناسب عمليتك تماماً.',
        },
        {
          title: 'قطع الغيار',
          description:
            'قطع غيارنا مصنعة وفق المواصفات الدقيقة باستخدام مواد عالية الجودة لضمان المتانة والتشغيل المتسق.',
        },
        {
          title: 'خدمة الآلات',
          description:
            'نوفر خدمة شاملة مدعومة بخبرة تقنية عميقة. من استكشاف الأخطاء والتجديد إلى تحسين الأداء.',
        },
        {
          title: 'تحسين العمليات',
          description:
            'نحلل عمليتك الحالية ونحدد فرصاً لتعزيز الأداء وجودة المنتج والإنتاجية.',
        },
      ],
    },
  },
}

export { images }
