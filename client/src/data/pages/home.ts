import { createContentBundle, type ContentBundle } from '../localize'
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

export const homeContent: ContentBundle<HomeContent> = createContentBundle({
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
  zh: {
    hero: {
      title: '驱动聚合物创新。',
      subtitle:
        'Testron Engineering 是一家充满活力的塑料加工与聚合物解决方案公司，建立在坚实的工程基础和真实的行业经验之上。',
    },
    advantages: {
      sectionLabel: 'Testron 优势',
      title: '精密工程。可靠性能。长期合作。',
      intro: '选择工程合作伙伴不是采购决策，而是生产决策。',
      description:
        '在 Testron Engineering，我们深知每一台机器、每一个螺杆设计以及每一项工艺配置都会直接影响您的产量、产品质量和盈利能力。',
      items: [
        {
          title: '以制造为驱动的专业能力',
          description: '来自真实生产车间的深厚实践经验，而非纸上谈兵。',
        },
        {
          title: '定制解决方案 — 无目录化产品',
          description: '每一套系统都针对您的特定聚合物、产量和品质目标进行工程设计。',
        },
        {
          title: '为持续工业运行而打造',
          description: '机器专为 7×24 小时运行而设计，停机时间最短。',
        },
        {
          title: '可量化的可靠性',
          description: '稳定的产出、可重复的品质以及透明的性能指标。',
        },
      ],
    },
    contact: {
      sectionLabel: '联系我们！',
    },
  },
  hi: {
    hero: {
      title: 'पॉलिमर नवाचार को शक्ति देना।',
      subtitle:
        'Testron Engineering एक गतिशील प्लास्टिक प्रोसेसिंग और पॉलिमर समाधान कंपनी है, जो मजबूत इंजीनियरिंग नींव और वास्तविक उद्योग अनुभव पर बनी है।',
    },
    advantages: {
      sectionLabel: 'Testron का लाभ',
      title: 'इंजीनियर की सटीकता। सिद्ध प्रदर्शन। दीर्घकालिक साझेदारी।',
      intro: 'इंजीनियरिंग साझेदार चुनना कोई खरीद निर्णय नहीं; यह एक उत्पादन निर्णय है।',
      description:
        'Testron Engineering में, हम समझते हैं कि हर मशीन, हर स्क्रू डिज़ाइन और हर प्रक्रिया कॉन्फ़िगरेशन सीधे आपके आउटपुट, उत्पाद गुणवत्ता और लाभप्रदता को प्रभावित करता है।',
      items: [
        {
          title: 'विनिर्माण-संचालित विशेषज्ञता',
          description: 'वास्तविक उत्पादन फर्श से गहरी व्यावहारिक ज्ञान, केवल सिद्धांत नहीं।',
        },
        {
          title: 'कस्टम समाधान — कोई कैटलॉग उत्पाद नहीं',
          description:
            'हर सिस्टम आपके विशिष्ट पॉलिमर, थ्रूपुट और गुणवत्ता लक्ष्यों के लिए इंजीनियर किया गया है।',
        },
        {
          title: 'निरंतर औद्योगिक प्रदर्शन के लिए निर्मित',
          description: 'न्यूनतम डाउनटाइम के साथ 24/7 संचालन के लिए डिज़ाइन की गई मशीनें।',
        },
        {
          title: 'विश्वसनीयता जिसे आप माप सकते हैं',
          description: 'सुसंगत आउटपुट, दोहराने योग्य गुणवत्ता और पारदर्शी प्रदर्शन मेट्रिक्स।',
        },
      ],
    },
    contact: {
      sectionLabel: 'आइए बात करें!!!',
    },
  },
  es: {
    hero: {
      title: 'Impulsando la innovación en polímeros.',
      subtitle:
        'Testron Engineering es una empresa dinámica de procesamiento de plásticos y soluciones de polímeros, construida sobre sólidos fundamentos de ingeniería y experiencia real en la industria.',
    },
    advantages: {
      sectionLabel: 'La ventaja Testron',
      title: 'Precisión de ingeniería. Rendimiento probado. Asociación a largo plazo.',
      intro: 'Elegir un socio de ingeniería no es una decisión de compra; es una decisión de producción.',
      description:
        'En Testron Engineering, entendemos que cada máquina, cada diseño de tornillo y cada configuración de proceso impacta directamente su producción, la calidad del producto y la rentabilidad.',
      items: [
        {
          title: 'Experiencia impulsada por la manufactura',
          description: 'Conocimiento práctico profundo de plantas de producción reales, no solo teoría.',
        },
        {
          title: 'Soluciones personalizadas — Sin productos de catálogo',
          description:
            'Cada sistema está diseñado para su polímero específico, rendimiento y objetivos de calidad.',
        },
        {
          title: 'Diseñado para rendimiento industrial continuo',
          description: 'Máquinas diseñadas para operación 24/7 con tiempo de inactividad mínimo.',
        },
        {
          title: 'Confiabilidad que puede medir',
          description: 'Producción consistente, calidad repetible y métricas de rendimiento transparentes.',
        },
      ],
    },
    contact: {
      sectionLabel: '¡Hablemos!',
    },
  },
  fr: {
    hero: {
      title: "Propulser l'innovation en polymères.",
      subtitle:
        "Testron Engineering est une entreprise dynamique de transformation des plastiques et de solutions polymères, fondée sur de solides bases d'ingénierie et une expérience industrielle réelle.",
    },
    advantages: {
      sectionLabel: "L'avantage Testron",
      title: 'Précision technique. Performance éprouvée. Partenariat durable.',
      intro: "Choisir un partenaire d'ingénierie n'est pas une décision d'achat ; c'est une décision de production.",
      description:
        "Chez Testron Engineering, nous comprenons que chaque machine, chaque conception de vis et chaque configuration de processus impacte directement votre production, la qualité de vos produits et votre rentabilité.",
      items: [
        {
          title: 'Expertise orientée fabrication',
          description: 'Connaissance pratique approfondie des ateliers de production réels, pas seulement la théorie.',
        },
        {
          title: 'Solutions sur mesure — Pas de produits catalogue',
          description:
            'Chaque système est conçu pour votre polymère, votre débit et vos objectifs de qualité spécifiques.',
        },
        {
          title: 'Conçu pour une performance industrielle continue',
          description: 'Machines conçues pour un fonctionnement 24h/24 avec un temps d\'arrêt minimal.',
        },
        {
          title: 'Une fiabilité mesurable',
          description: 'Production constante, qualité reproductible et indicateurs de performance transparents.',
        },
      ],
    },
    contact: {
      sectionLabel: 'Parlons-en !!!',
    },
  },
  pt: {
    hero: {
      title: 'Impulsionando a inovação em polímeros.',
      subtitle:
        'A Testron Engineering é uma empresa dinâmica de processamento de plásticos e soluções em polímeros, construída sobre sólidas bases de engenharia e experiência real no setor.',
    },
    advantages: {
      sectionLabel: 'A vantagem Testron',
      title: 'Precisão de engenharia. Desempenho comprovado. Parceria de longo prazo.',
      intro: 'Escolher um parceiro de engenharia não é uma decisão de compra; é uma decisão de produção.',
      description:
        'Na Testron Engineering, entendemos que cada máquina, cada projeto de rosca e cada configuração de processo impacta diretamente sua produção, qualidade do produto e rentabilidade.',
      items: [
        {
          title: 'Expertise orientada à manufatura',
          description: 'Conhecimento prático profundo de chão de fábrica real, não apenas teoria.',
        },
        {
          title: 'Soluções personalizadas — Sem produtos de catálogo',
          description:
            'Cada sistema é projetado para seu polímero específico, throughput e metas de qualidade.',
        },
        {
          title: 'Construído para desempenho industrial contínuo',
          description: 'Máquinas projetadas para operação 24/7 com tempo de parada mínimo.',
        },
        {
          title: 'Confiabilidade que você pode medir',
          description: 'Produção consistente, qualidade repetível e métricas de desempenho transparentes.',
        },
      ],
    },
    contact: {
      sectionLabel: 'Vamos conversar!!!',
    },
  },
})

export { images as homeImages }
