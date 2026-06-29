import { createContentBundle, type ContentBundle } from '../localize'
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

export const aboutContent: ContentBundle<AboutContent> = createContentBundle({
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
  zh: {
    pageTitle: '关于我们',
    welcome: {
      label: '欢迎了解 TESTRON ENGINEERING',
      title: 'Testron 是您企业机器需求的理想选择。',
      paragraphs: [
        'Testron Engineering 是一家充满活力的塑料加工与聚合物解决方案公司，建立在坚实的工程基础和真实的行业经验之上。从我们在印度班加罗尔的制造基地出发，我们已成功为 50 多个行业设计、制造和安装设备，帮助制造商提升生产力、精度和盈利能力。',
        '如今，我们正将强大的工程足迹拓展至全球市场，提供世界级机器、定制聚合物解决方案以及针对区域行业需求的专业咨询。',
      ],
    },
    aim: {
      label: '我们的目标',
      title: '成为客户生产卓越背后的工程力量。',
      paragraphs: [
        '我们致力于将复杂的加工需求转化为稳健、高性能的解决方案，在大规模生产中实现一致性、效率和可靠性。我们的重点不仅是制造机器，更是通过精度、耐用性和智能设计，使各行业能够自信运营。',
        '我们承担的每个项目都围绕一个目标 — 创造在真实制造环境中无缝运行、并经得起持续工业运行考验的解决方案。',
      ],
    },
    values: [
      { title: '责任', description: '我们是认真专业的人' },
      { title: '创造力', description: '以创造力、诚信与创新为驱动' },
      { title: '品质', description: '精密工程。性能保证。' },
    ],
    offerings: {
      title: '全面优化：您唯一需要的机器',
      subtitle: '精密工程。性能保证。满足所有挤出需求的一体化优化方案。',
      items: [
        {
          title: '定制机器',
          description:
            '我们交付的每一台机器都针对您的材料、产量要求和生产条件进行专门工程设计。我们不改造目录产品 — 我们设计完美契合您工艺的解决方案，确保更高的效率、一致性和长期性能。',
        },
        {
          title: '备件',
          description:
            '我们的备件采用高等级材料按精确规格制造，确保耐用性和稳定运行。从机筒和螺杆到关键磨损件，每个组件都旨在减少停机时间并保持机器峰值性能。',
        },
        {
          title: '机器维护服务',
          description:
            '我们提供由深厚技术专长支持的全方位维护服务。从故障排查和翻新到性能优化，我们的重点是让您的运营高效运行，中断最小化。',
        },
        {
          title: '工艺改进',
          description:
            '我们分析您现有的工艺流程，识别提升性能、产品质量和产量的机会。我们的方法务实且以结果为导向 — 在最关键的地方交付可衡量的改进。',
        },
      ],
    },
  },
  hi: {
    pageTitle: 'हमारे बारे में',
    welcome: {
      label: 'TESTRON ENGINEERING में आपका स्वागत है',
      title: 'Testron आपकी व्यावसायिक मशीन आवश्यकताओं के लिए सही विकल्प है।',
      paragraphs: [
        'Testron Engineering एक गतिशील प्लास्टिक प्रोसेसिंग और पॉलिमर समाधान कंपनी है, जो मजबूत इंजीनियरिंग नींव और वास्तविक उद्योग अनुभव पर बनी है। भारत के बेंगलुरु में अपने विनिर्माण आधार से, हमने 50+ उद्योगों के लिए सफलतापूर्वक मशीनरी डिज़ाइन, निर्माण और स्थापित की है, जिससे निर्माताओं की उत्पादकता, सटीकता और लाभप्रदता बढ़ी है।',
        'आज, हम अपनी मजबूत इंजीनियरिंग उपस्थिति को वैश्विक बाजार में विस्तारित कर रहे हैं, विश्व-स्तरीय मशीनरी, अनुकूलित पॉलिमर समाधान और क्षेत्रीय उद्योग आवश्यकताओं के अनुरूप विशेषज्ञ परामर्श प्रदान करते हैं।',
      ],
    },
    aim: {
      label: 'हमारा उद्देश्य',
      title: 'हमारे ग्राहकों की उत्पादन उत्कृष्टता के पीछे की इंजीनियरिंग शक्ति बनना।',
      paragraphs: [
        'हमारा लक्ष्य जटिल प्रसंस्करण आवश्यकताओं को मजबूत, उच्च-प्रदर्शन समाधानों में बदलना है जो बड़े पैमाने पर स्थिरता, दक्षता और विश्वसनीयता प्रदान करें। हमारा ध्यान केवल मशीनें बनाने पर नहीं, बल्कि सटीकता, स्थायित्व और बुद्धिमान डिज़ाइन के माध्यम से उद्योगों को आत्मविश्वास के साथ संचालित करने में सक्षम बनाने पर है।',
        'हम जो भी परियोजना करते हैं, वह एक लक्ष्य के अनुरूप है — ऐसे समाधान बनाना जो वास्तविक विनिर्माण वातावरण में निर्बाध रूप से काम करें और निरंतर औद्योगिक संचालन की परीक्षा में खरे उतरें।',
      ],
    },
    values: [
      { title: 'जिम्मेदारी', description: 'हम गंभीर और पेशेवर लोग हैं' },
      { title: 'रचनात्मकता', description: 'रचनात्मकता, ईमानदारी और नवाचार के माध्यम से' },
      { title: 'गुणवत्ता', description: 'सटीक इंजीनियरिंग। प्रदर्शन की गारंटी।' },
    ],
    offerings: {
      title: 'पूर्ण रूप से अनुकूलित: आपको जो एकमात्र मशीन चाहिए',
      subtitle: 'सटीक इंजीनियरिंग। प्रदर्शन की गारंटी। आपकी सभी एक्सट्रूजन आवश्यकताओं के लिए एक अनुकूलित समाधान।',
      items: [
        {
          title: 'कस्टम मशीनें',
          description:
            'हम जो भी मशीन वितरित करते हैं, वह आपकी सामग्री, आउटपुट आवश्यकताओं और उत्पादन परिस्थितियों के लिए विशेष रूप से इंजीनियर की गई है। हम कैटलॉग उत्पादों को अनुकूलित नहीं करते — हम ऐसे समाधान डिज़ाइन करते हैं जो आपकी प्रक्रिया में पूर्ण रूप से फिट हों।',
        },
        {
          title: 'स्पेयर पार्ट्स',
          description:
            'हमारे स्पेयर पार्ट्स उच्च-ग्रेड सामग्रियों का उपयोग करके सटीक विनिर्देशों के अनुसार निर्मित होते हैं, जिससे स्थायित्व और सुसंगत संचालन सुनिश्चित होता है।',
        },
        {
          title: 'मशीनरी सर्विसिंग',
          description:
            'हम गहरी तकनीकी विशेषज्ञता द्वारा समर्थित एंड-टू-एंड सर्विसिंग प्रदान करते हैं। समस्या निवारण और नवीनीकरण से लेकर प्रदर्शन अनुकूलन तक।',
        },
        {
          title: 'प्रक्रिया सुधार',
          description:
            'हम आपकी मौजूदा प्रक्रिया का विश्लेषण करते हैं और प्रदर्शन, उत्पाद गुणवत्ता और थ्रूपुट बढ़ाने के अवसरों की पहचान करते हैं।',
        },
      ],
    },
  },
  es: {
    pageTitle: 'Acerca de',
    welcome: {
      label: 'BIENVENIDO A TESTRON ENGINEERING',
      title: 'Testron es la elección perfecta para las necesidades de maquinaria de su negocio.',
      paragraphs: [
        'Testron Engineering es una empresa dinámica de procesamiento de plásticos y soluciones de polímeros, construida sobre sólidos fundamentos de ingeniería y experiencia real en la industria. Desde nuestra base de manufactura en Bangalore, India, hemos diseñado, construido e instalado maquinaria con éxito para más de 50 industrias, ayudando a los fabricantes a mejorar la productividad, la precisión y la rentabilidad.',
        'Hoy, estamos expandiendo nuestra sólida presencia de ingeniería al mercado global, ofreciendo maquinaria de clase mundial, soluciones de polímeros personalizadas y consultoría experta adaptada a las necesidades de la industria regional.',
      ],
    },
    aim: {
      label: 'Nuestro objetivo',
      title: 'Ser la fuerza de ingeniería detrás de la excelencia productiva de nuestros clientes.',
      paragraphs: [
        'Nuestro objetivo es transformar requisitos de procesamiento complejos en soluciones robustas y de alto rendimiento que ofrezcan consistencia, eficiencia y confiabilidad a escala. Nuestro enfoque no es solo construir máquinas, sino permitir que las industrias operen con confianza a través de la precisión, la durabilidad y el diseño inteligente.',
        'Cada proyecto que emprendemos está alineado con un objetivo: crear soluciones que funcionen sin problemas en entornos de manufactura reales y resistan la prueba de la operación industrial continua.',
      ],
    },
    values: [
      { title: 'Responsabilidad', description: 'Somos personas serias' },
      { title: 'Creatividad', description: 'A través de creatividad, integridad e innovación' },
      { title: 'Calidad', description: 'Ingeniería de precisión. Rendimiento garantizado.' },
    ],
    offerings: {
      title: 'Totalmente optimizado: La única máquina que necesita',
      subtitle:
        'Ingeniería de precisión. Rendimiento garantizado. Una solución optimizada para todas sus necesidades de extrusión.',
      items: [
        {
          title: 'Máquinas personalizadas',
          description:
            'Cada máquina que entregamos está diseñada específicamente para su material, requisitos de producción y condiciones operativas. No adaptamos productos de catálogo — diseñamos soluciones que se ajustan perfectamente a su proceso.',
        },
        {
          title: 'Repuestos',
          description:
            'Nuestros repuestos se fabrican según especificaciones exactas utilizando materiales de alta calidad para garantizar durabilidad y operación consistente.',
        },
        {
          title: 'Servicio de maquinaria',
          description:
            'Proporcionamos servicio integral respaldado por profunda experiencia técnica. Desde diagnóstico y reacondicionamiento hasta optimización de rendimiento.',
        },
        {
          title: 'Mejora de procesos',
          description:
            'Analizamos su proceso existente e identificamos oportunidades para mejorar el rendimiento, la calidad del producto y el throughput.',
        },
      ],
    },
  },
  fr: {
    pageTitle: 'À propos',
    welcome: {
      label: 'BIENVENUE CHEZ TESTRON ENGINEERING',
      title: 'Testron est le choix idéal pour vos besoins en machines industrielles.',
      paragraphs: [
        "Testron Engineering est une entreprise dynamique de transformation des plastiques et de solutions polymères, fondée sur de solides bases d'ingénierie et une expérience industrielle réelle. Depuis notre base de fabrication à Bangalore, en Inde, nous avons conçu, construit et installé avec succès des machines pour plus de 50 industries, aidant les fabricants à améliorer leur productivité, leur précision et leur rentabilité.",
        "Aujourd'hui, nous étendons notre forte empreinte d'ingénierie sur le marché mondial, apportant des machines de classe mondiale, des solutions polymères personnalisées et une consultation d'experts adaptée aux besoins régionaux de l'industrie.",
      ],
    },
    aim: {
      label: 'Notre objectif',
      title: "Être la force d'ingénierie derrière l'excellence de production de nos clients.",
      paragraphs: [
        "Nous visons à transformer des exigences de transformation complexes en solutions robustes et hautes performances qui offrent constance, efficacité et fiabilité à grande échelle. Notre focus n'est pas seulement de construire des machines, mais de permettre aux industries d'opérer en confiance grâce à la précision, la durabilité et la conception intelligente.",
        "Chaque projet que nous entreprenons est aligné sur un objectif — créer des solutions qui fonctionnent parfaitement dans des environnements de fabrication réels et résistent à l'épreuve du fonctionnement industriel continu.",
      ],
    },
    values: [
      { title: 'Responsabilité', description: 'Nous sommes des personnes sérieuses' },
      { title: 'Créativité', description: 'Par la créativité, l\'intégrité et l\'innovation' },
      { title: 'Qualité', description: 'Ingénierie de précision. Performance garantie.' },
    ],
    offerings: {
      title: 'Entièrement optimisé : La seule machine dont vous avez besoin',
      subtitle:
        'Ingénierie de précision. Performance garantie. Une solution optimisée pour tous vos besoins d\'extrusion.',
      items: [
        {
          title: 'Machines sur mesure',
          description:
            "Chaque machine que nous livrons est conçue spécifiquement pour votre matériau, vos exigences de production et vos conditions opérationnelles. Nous n'adaptons pas de produits catalogue — nous concevons des solutions parfaitement adaptées à votre processus.",
        },
        {
          title: 'Pièces détachées',
          description:
            'Nos pièces de rechange sont fabriquées selon des spécifications exactes avec des matériaux de haute qualité pour garantir durabilité et fonctionnement constant.',
        },
        {
          title: 'Service de machines',
          description:
            "Nous fournissons un service complet soutenu par une expertise technique approfondie. Du dépannage et la remise à neuf à l'optimisation des performances.",
        },
        {
          title: 'Amélioration des processus',
          description:
            'Nous analysons votre processus existant et identifions des opportunités pour améliorer les performances, la qualité du produit et le débit.',
        },
      ],
    },
  },
  pt: {
    pageTitle: 'Sobre nós',
    welcome: {
      label: 'BEM-VINDO À TESTRON ENGINEERING',
      title: 'A Testron é a escolha perfeita para as necessidades de maquinário do seu negócio.',
      paragraphs: [
        'A Testron Engineering é uma empresa dinâmica de processamento de plásticos e soluções em polímeros, construída sobre sólidas bases de engenharia e experiência real no setor. A partir de nossa base de manufatura em Bangalore, Índia, projetamos, construímos e instalamos maquinário com sucesso para mais de 50 indústrias, ajudando fabricantes a aumentar produtividade, precisão e rentabilidade.',
        'Hoje, estamos expandindo nossa forte presença de engenharia para o mercado global, trazendo maquinário de classe mundial, soluções personalizadas em polímeros e consultoria especializada adaptada às necessidades regionais da indústria.',
      ],
    },
    aim: {
      label: 'Nosso objetivo',
      title: 'Ser a força de engenharia por trás da excelência produtiva de nossos clientes.',
      paragraphs: [
        'Buscamos transformar requisitos complexos de processamento em soluções robustas e de alto desempenho que entreguem consistência, eficiência e confiabilidade em escala. Nosso foco não é apenas construir máquinas, mas capacitar indústrias a operar com confiança por meio de precisão, durabilidade e design inteligente.',
        'Cada projeto que empreendemos está alinhado a um objetivo — criar soluções que funcionem perfeitamente em ambientes reais de manufatura e resistam ao teste da operação industrial contínua.',
      ],
    },
    values: [
      { title: 'Responsabilidade', description: 'Somos pessoas sérias' },
      { title: 'Criatividade', description: 'Por meio de criatividade, integridade e inovação' },
      { title: 'Qualidade', description: 'Engenharia de precisão. Desempenho garantido.' },
    ],
    offerings: {
      title: 'Totalmente otimizado: A única máquina que você precisa',
      subtitle:
        'Engenharia de precisão. Desempenho garantido. Uma solução otimizada para todas as suas necessidades de extrusão.',
      items: [
        {
          title: 'Máquinas personalizadas',
          description:
            'Cada máquina que entregamos é projetada especificamente para seu material, requisitos de produção e condições operacionais. Não adaptamos produtos de catálogo — projetamos soluções que se encaixam perfeitamente ao seu processo.',
        },
        {
          title: 'Peças de reposição',
          description:
            'Nossas peças de reposição são fabricadas conforme especificações exatas usando materiais de alta qualidade para garantir durabilidade e operação consistente.',
        },
        {
          title: 'Serviço de maquinário',
          description:
            'Fornecemos serviço completo respaldado por profunda expertise técnica. Desde diagnóstico e recondicionamento até otimização de desempenho.',
        },
        {
          title: 'Melhoria de processos',
          description:
            'Analisamos seu processo existente e identificamos oportunidades para melhorar desempenho, qualidade do produto e throughput.',
        },
      ],
    },
  },
})

export { images }
