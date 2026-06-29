import { createContentBundle, type ContentBundle } from '../localize'
import { images } from '../images'

export type SparesServicesContent = {
  pageTitle: string
  hero: { title: string; paragraphs: string[] }
  spares: { title: string; description: string }
  services: { title: string; description: string }
  tagline: string
}

export const sparesServicesContent: ContentBundle<SparesServicesContent> = createContentBundle({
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
  zh: {
    pageTitle: '备件与服务',
    hero: {
      title: '为耐久而设计。为性能而打造。',
      paragraphs: [
        '我们的精密备件不仅仅是替换件 — 它们是旨在延长设备寿命、提高产出一致性并降低运营成本的性能升级。',
        '凭借在印度的制造实力以及在阿联酋和海湾地区的不断扩展的支持，Testron Engineering 提供完整的生命周期解决方案 — 从培训和升级，到维护和人力支持。',
      ],
    },
    spares: {
      title: '备件',
      description:
        '精密制造的双螺杆元件、机筒、齿轮箱、模头、熔体泵和加热组件 — 内部生产，确保精确配合和长久使用寿命。',
    },
    services: {
      title: '服务',
      description:
        '全面的技术支持，包括操作员培训、工艺咨询、故障支持、维修、年度维护合同（AMC）、性能审计、机器升级和人力咨询。',
    },
    tagline: '我们不仅让您的机器持续运行，更使其发挥最佳性能。',
  },
  hi: {
    pageTitle: 'स्पेयर पार्ट्स और सेवाएँ',
    hero: {
      title: 'दीर्घायु के लिए इंजीनियर। प्रदर्शन के लिए निर्मित।',
      paragraphs: [
        'हमारे सटीक स्पेयर पार्ट्स केवल प्रतिस्थापन नहीं हैं — ये प्रदर्शन उन्नयन हैं जो उपकरण जीवन बढ़ाने, आउटपुट स्थिरता सुधारने और परिचालन लागत कम करने के लिए डिज़ाइन किए गए हैं।',
        'भारत में विनिर्माण शक्ति और UAE व GCC में विस्तारित सहायता के साथ, Testron Engineering प्रशिक्षण और उन्नयन से लेकर रखरखाव और मानव संसाधन सहायता तक पूर्ण जीवनचक्र समाधान प्रदान करती है।',
      ],
    },
    spares: {
      title: 'स्पेयर पार्ट्स',
      description:
        'सटीक निर्मित ट्विन-स्क्रू तत्व, बैरल, गियरबॉक्स, डाई, मेल्ट पंप और हीटिंग घटक — सटीक फिटमेंट और लंबे सेवा जीवन के लिए इन-हाउस निर्मित।',
    },
    services: {
      title: 'सेवाएँ',
      description:
        'ऑपरेटर प्रशिक्षण, प्रक्रिया परामर्श, ब्रेकडाउन सहायता, मरम्मत, AMC, प्रदर्शन ऑडिट, मशीन उन्नयन और मानव संसाधन परामर्श सहित पूर्ण तकनीकी सहायता।',
    },
    tagline: 'हम केवल आपकी मशीनें चालू नहीं रखते। हम उन्हें सर्वोत्तम प्रदर्शन कराते हैं।',
  },
  es: {
    pageTitle: 'Repuestos y servicios',
    hero: {
      title: 'Diseñado para durabilidad. Construido para rendimiento.',
      paragraphs: [
        'Nuestros repuestos de precisión no son solo reemplazos — son mejoras de rendimiento diseñadas para extender la vida útil del equipo, mejorar la consistencia de producción y reducir costos operativos.',
        'Con fortaleza manufacturera en India y soporte en expansión en los EAU y el GCC, Testron Engineering ofrece soluciones completas de ciclo de vida — desde capacitación y mejoras hasta mantenimiento y soporte de personal.',
      ],
    },
    spares: {
      title: 'Repuestos',
      description:
        'Elementos de doble tornillo, cilindros, cajas de engranajes, matrices, bombas de fusión y componentes de calefacción fabricados con precisión — producidos internamente para ajuste exacto y larga vida útil.',
    },
    services: {
      title: 'Servicios',
      description:
        'Soporte técnico completo que incluye capacitación de operadores, consultoría de procesos, soporte de averías, reparaciones, AMC, auditorías de rendimiento, mejoras de máquinas y consultoría de personal.',
    },
    tagline: 'No solo mantenemos sus máquinas en funcionamiento. Las hacemos rendir al máximo.',
  },
  fr: {
    pageTitle: 'Pièces détachées et services',
    hero: {
      title: 'Conçu pour la longévité. Bâti pour la performance.',
      paragraphs: [
        "Nos pièces de rechange de précision ne sont pas de simples remplacements — ce sont des améliorations de performance conçues pour prolonger la durée de vie de l'équipement, améliorer la constance de production et réduire les coûts opérationnels.",
        "Avec une force de fabrication en Inde et un support en expansion aux EAU et dans le GCC, Testron Engineering propose des solutions complètes de cycle de vie — de la formation et des mises à niveau à la maintenance et au support en personnel.",
      ],
    },
    spares: {
      title: 'Pièces détachées',
      description:
        'Éléments bi-vis, cylindres, réducteurs, filières, pompes à polymère fondu et composants de chauffage fabriqués avec précision — produits en interne pour un ajustement exact et une longue durée de service.',
    },
    services: {
      title: 'Services',
      description:
        "Support technique complet incluant formation des opérateurs, consultation process, support de panne, réparations, contrats de maintenance annuelle (AMC), audits de performance, mises à niveau de machines et consultation en personnel.",
    },
    tagline: 'Nous ne nous contentons pas de maintenir vos machines en marche. Nous les faisons performer au maximum.',
  },
  pt: {
    pageTitle: 'Peças de reposição e serviços',
    hero: {
      title: 'Projetado para longevidade. Construído para desempenho.',
      paragraphs: [
        'Nossas peças de reposição de precisão não são apenas substituições — são upgrades de desempenho projetados para estender a vida útil do equipamento, melhorar a consistência de produção e reduzir custos operacionais.',
        'Com força de manufatura na Índia e suporte em expansão nos EAU e GCC, a Testron Engineering oferece soluções completas de ciclo de vida — de treinamento e upgrades a manutenção e suporte de mão de obra.',
      ],
    },
    spares: {
      title: 'Peças de reposição',
      description:
        'Elementos de dupla rosca, barris, caixas de engrenagens, matrizes, bombas de fusão e componentes de aquecimento fabricados com precisão — produzidos internamente para encaixe exato e longa vida útil.',
    },
    services: {
      title: 'Serviços',
      description:
        'Suporte técnico completo incluindo treinamento de operadores, consultoria de processos, suporte a falhas, reparos, AMC, auditorias de desempenho, upgrades de máquinas e consultoria de mão de obra.',
    },
    tagline: 'Não apenas mantemos suas máquinas funcionando. Fazemos com que elas desempenhem ao máximo.',
  },
})

export { images }
