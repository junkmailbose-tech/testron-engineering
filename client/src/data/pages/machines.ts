import { createContentBundle, type ContentBundle } from '../localize'
import type { SpecRow } from '../types'
import { images } from '../images'

export type MachinesContent = {
  pageTitle: string
  hero: { title: string; paragraphs: string[]; strengths: string[] }
  applications: { title: string; items: string[]; note: string }
  specs: { title: string; rows: SpecRow[] }
  advantages: { title: string; items: string[] }
  customization: { title: string; intro: string; items: string[]; closing: string }
  support: { title: string; intro: string; items: string[] }
  closing: { title: string; paragraphs: string[] }
}

const specRowsEn: SpecRow[] = [
  { parameter: 'Screw Diameter', specification: '14 mm – 97 mm' },
  { parameter: 'Screw Type', specification: 'Co-rotating, modular segmented design' },
  { parameter: 'L/D Ratio', specification: '24:1 – 60:1 (customisable)' },
  { parameter: 'Throughput', specification: '0.5 kg/hr (30 ml) – 1200+ kg/hr @ density 1' },
  { parameter: 'Screw Speed', specification: '50 – 1200 rpm (VFD-controlled)' },
  { parameter: 'Main Motor Power', specification: '1 HP – 500+ HP (application dependent)' },
  { parameter: 'Gearbox', specification: 'Heavy-duty, high-torque transmission & coupling system' },
  { parameter: 'Heating Zones', specification: '4 – 16 PID angular phase-controlled zones' },
  { parameter: 'Max Processing Temperature', specification: 'Up to 400°C (depending on material)' },
  { parameter: 'Control System', specification: 'PLC + HMI interface with recipe control' },
  {
    parameter: 'Feeding Options',
    specification:
      'Gravimetric / Volumetric / Density Feeders / Forced spray Lubrication System',
  },
  {
    parameter: 'Downstream Options',
    specification: 'Strand Pelletizer / Underwater Pelletizer / Die Face Cutter / Conveyer',
  },
  {
    parameter: 'Cooling System',
    specification: 'Water cooling / forced air system / Plate type heat exchanger',
  },
  { parameter: 'Electrical Supply', specification: '380–440V, 3-Phase, 50/60Hz & 110V' },
  {
    parameter: 'Warranty',
    specification: '24 Months Standard (physical damage; electrical damage excluded)',
  },
]

export const machinesContent: ContentBundle<MachinesContent> = createContentBundle({
  en: {
    pageTitle: 'Machines',
    hero: {
      title: 'Twin Screw, Co-Rotating and Counter Rotating extruder varying from Ø14- Ø97mm.',
      paragraphs: [
        'At Testron Engineering, we manufacture co-rotating Twin-Screw Extruders ranging from Ø14 mm to Ø97 mm (Capable upto Ø150mm L/D 60), designed to support everything from R&D trials to full-scale industrial production.',
        'Built at our manufacturing facility in Bangalore, India, each machine is engineered with precision screw profiles, heavy-duty gearboxes, and modular barrel systems — ensuring superior mixing, high torque stability, and long service life.',
        'Whether you are developing a new formulation or running continuous masterbatch production, our extruders deliver consistent output, optimized energy usage, and process flexibility.',
      ],
      strengths: [
        'In-house screw & barrel manufacture (accurate metallurgy & hard-facing)',
        'Heavy-duty gearboxes and shafts built for high torque life',
        'Custom screw geometries for dispersive mixing and devolatilization',
        'Integrated PLC controls, dosing & downstream options',
        'Training, commissioning and Annual Maintenance Contracts (AMC)',
      ],
    },
    applications: {
      title: 'Application Areas',
      items: [
        'Color and Additive Masterbatch',
        'Polymer Compounding (Commodity and Bio)',
        'Engineering Plastics',
        'Filler & Mineral Compounds',
        'Reprocessing & Recycling',
        'Specialty Polymer Blends',
        'High-performance Materials',
        'Grafting',
        'Pultrusion (LFRTP)',
      ],
      note: '*Throughput depends on polymer type, filler percentage, screw configuration, and L/D ratio.',
    },
    specs: {
      title: 'Unified Technical Specifications (14 mm – 97 mm)',
      rows: specRowsEn,
    },
    advantages: {
      title: 'Key Engineering Advantages',
      items: [
        'Modular screw elements for customized mixing',
        'High-torque gearbox design for demanding compounds',
        'Optimized barrel metallurgy for wear resistance',
        'Low vibration and stable melt pressure',
        'Easy maintenance and quick screw replacement',
        'Designed for long operational life',
      ],
    },
    customization: {
      title: 'Customization Capability',
      intro: 'Every extrusion line is built based on:',
      items: [
        'Polymer additive combination',
        'Required output (kg/hr)',
        'Desired dispersion quality',
        'Energy optimization goals',
        'Automation level required',
        'Future scalability planning',
      ],
      closing:
        'We do not supply standard machines — we engineer the solutions aligned with your process and performance expectations.',
    },
    support: {
      title: 'Support Beyond Installation',
      intro: 'To ensure long-term operational success, we provide:',
      items: [
        'On-site commissioning',
        'Operator & maintenance training',
        'Spare screw, shaft and barrel supply',
        'Annual Maintenance Contracts (AMC)',
        'Process optimization consultation',
      ],
    },
    closing: {
      title: 'Engineered for Precision. Built for Performance. Scaled for Growth.',
      paragraphs: [
        'Our Ø14–Ø97 mm Twin-Screw Extruder Series represents a complete, scalable solution for modern polymer processing industries across India, UAE, GCC and the Global Markets.',
      ],
    },
  },
  ar: {
    pageTitle: 'الآلات',
    hero: {
      title: 'باثق لولبي مزدوج، متزامن الاتجاه ومتعاكس الاتجاه بقطر من Ø14 إلى Ø97 مم.',
      paragraphs: [
        'في تسترون للهندسة، نصنع باثقات لولبية مزدوجة متزامنة الاتجاه بقطر من Ø14 مم إلى Ø97 مم (قادرة حتى Ø150 مم L/D 60)، مصممة لدعم كل شيء من تجارب البحث والتطوير إلى الإنتاج الصناعي على نطاق واسع.',
        'مصنوعة في منشأتنا في بنغalore، الهند، كل آلة مصممة بملفات براغي دقيقة وعلب تروس ثقيلة وأنظمة أسطوانات معيارية.',
        'سواء كنت تطور تركيبة جديدة أو تدير إنتاج masterbatch مستمر، باثقاتنا توفر إنتاجاً متسقاً واستخداماً محسّناً للطاقة.',
      ],
      strengths: [
        'تصنيع البراغي والأسطوانات داخلياً (معادن دقيقة وتصلب)',
        'علب تروس ومحاور ثقيلة مصممة لعمر عزم دوران طويل',
        'هندسة براغي مخصصة للخلط التشتت وإزالة المتطايرات',
        'تحكم PLC متكامل وخيارات جرعات وخطوط downstream',
        'تدريب وتشغيل وعقود صيانة سنوية (AMC)',
      ],
    },
    applications: {
      title: 'مجالات التطبيق',
      items: [
        'Masterbatch للألوان والإضافات',
        'مركبات البوليمر (سلعية وحيوية)',
        'بلastics هندسية',
        'مركبات الحشو والمعادن',
        'إعادة المعالجة وإعادة التدوير',
        'خلطات بوليمر متخصصة',
        'مواد عالية الأداء',
        'Grafting',
        'Pultrusion (LFRTP)',
      ],
      note: '*يعتمد الإنتاجية على نوع البوليمر ونسبة الحشو وتكوين البرغi ونسبة L/D.',
    },
    specs: {
      title: 'المواصفات الفنية الموحدة (14 مم – 97 مم)',
      rows: specRowsEn,
    },
    advantages: {
      title: 'المزايا الهندسية الرئيسية',
      items: [
        'عناصر براغي معيارية للخلط المخصص',
        'تصميم علبة تروس عالية العزم للمركبات المتطلبة',
        'معادن أسطوانة محسّنة لمقاومة التآكل',
        'اهتزاز منخفض وضغط ذوبان مستقر',
        'صيانة سهلة واستبدال سريع للبراغi',
        'مصمم لعمر تشغيلي طويل',
      ],
    },
    customization: {
      title: 'قدرة التخصيص',
      intro: 'كل خط بثق يُبنى بناءً على:',
      items: [
        'تركيبة البوليمر والإضافات',
        'الإنتاج المطلوب (كجم/ساعة)',
        'جودة التشتت الم desired',
        'أهداف تحسين الطاقة',
        'مستوى الأتمتة المطلوب',
        'تخطيط قابلية التوسع المستقبلية',
      ],
      closing: 'لا نورد آلات قياسية — نصمم الحلول المتوافقة مع عمليتك وتوقعات أدائك.',
    },
    support: {
      title: 'الدعم بعد التركيب',
      intro: 'لضمان النجاح التشغيلي على المدى الطويل، نوفر:',
      items: [
        'تشغيل في الموقع',
        'تدريب المشغلين والصيانة',
        'توريد براغi ومحاور وأسطوانات احتياطية',
        'عقود صيانة سنوية (AMC)',
        'استشارة تحسين العمليات',
      ],
    },
    closing: {
      title: 'مصمم للدقة. مبني للأداء. قابل للتوسع.',
      paragraphs: [
        'سلسلة الباثق اللولبي المزدوج Ø14–Ø97 مم تمثل حلاً كاملاً وقابلاً للتوسع لصناعات معالجة البوليمر الحديثة في الهند والإمارات ودول الخليج والأسواق العالمية.',
      ],
    },
  },
  zh: {
    pageTitle: '机器设备',
    hero: {
      title: '双螺杆同向及异向挤出机，直径范围 Ø14–Ø97 mm。',
      paragraphs: [
        '在 Testron Engineering，我们制造直径从 Ø14 mm 到 Ø97 mm（最高可达 Ø150 mm，L/D 60）的同向双螺杆挤出机，适用于从研发试验到大规模工业生产的各种需求。',
        '在印度班加罗尔的制造工厂生产，每台机器均配备精密螺杆型面、重型齿轮箱和模块化机筒系统 — 确保卓越的混合效果、高扭矩稳定性和长久使用寿命。',
        '无论您是在开发新配方还是进行连续色母粒生产，我们的挤出机都能提供稳定的产量、优化的能耗和灵活的工艺适应性。',
      ],
      strengths: [
        '内部螺杆与机筒制造（精确冶金与硬面处理）',
        '为高扭矩寿命而设计的重型齿轮箱和轴',
        '用于分散混合和脱挥发的定制螺杆几何结构',
        '集成 PLC 控制、计量及下游选配',
        '培训、调试及年度维护合同（AMC）',
      ],
    },
    applications: {
      title: '应用领域',
      items: [
        '色母粒与添加剂母粒',
        '聚合物混炼（通用及生物基）',
        '工程塑料',
        '填料与矿物化合物',
        '再加工与回收',
        '特种聚合物共混',
        '高性能材料',
        '接枝改性',
        '拉挤成型（LFRTP）',
      ],
      note: '*产量取决于聚合物类型、填料比例、螺杆配置及 L/D 比。',
    },
    specs: {
      title: '统一技术规格（14 mm – 97 mm）',
      rows: specRowsEn,
    },
    advantages: {
      title: '核心工程优势',
      items: [
        '模块化螺杆元件，实现定制混合',
        '高扭矩齿轮箱设计，适用于高要求化合物',
        '优化机筒冶金，提高耐磨性',
        '低振动和稳定的熔体压力',
        '易于维护，螺杆更换快捷',
        '为长期运行寿命而设计',
      ],
    },
    customization: {
      title: '定制能力',
      intro: '每条挤出生产线均基于以下因素构建：',
      items: [
        '聚合物与添加剂组合',
        '所需产量（kg/hr）',
        '期望的分散质量',
        '能耗优化目标',
        '所需自动化水平',
        '未来扩展规划',
      ],
      closing: '我们不提供标准机器 — 我们根据您的工艺和性能期望进行工程化定制。',
    },
    support: {
      title: '安装后的持续支持',
      intro: '为确保长期运营成功，我们提供：',
      items: [
        '现场调试',
        '操作员与维护培训',
        '备用螺杆、轴和机筒供应',
        '年度维护合同（AMC）',
        '工艺优化咨询',
      ],
    },
    closing: {
      title: '为精度而设计。为性能而打造。为增长而扩展。',
      paragraphs: [
        '我们的 Ø14–Ø97 mm 双螺杆挤出机系列为印度、阿联酋、海湾地区及全球市场的现代聚合物加工行业提供完整、可扩展的解决方案。',
      ],
    },
  },
  hi: {
    pageTitle: 'मशीनें',
    hero: {
      title: 'ट्विन स्क्रू, को-रोटेटिंग और काउंटर रोटेटिंग एक्सट्रूडर Ø14–Ø97 mm तक।',
      paragraphs: [
        'Testron Engineering में, हम Ø14 mm से Ø97 mm (Ø150 mm L/D 60 तक सक्षम) तक को-रोटेटिंग ट्विन-स्क्रू एक्सट्रूडर का निर्माण करते हैं, जो R&D परीक्षणों से लेकर पूर्ण पैमाने के औद्योगिक उत्पादन तक सब कुछ समर्थन करने के लिए डिज़ाइन किए गए हैं।',
        'भारत के बेंगलुरु में हमारी विनिर्माण सुविधा में निर्मित, प्रत्येक मशीन सटीक स्क्रू प्रोफाइल, भारी-ड्यूटी गियरबॉक्स और मॉड्यूलर बैरल सिस्टम के साथ इंजीनियर की गई है — श्रेष्ठ मिक्सिंग, उच्च टॉर्क स्थिरता और लंबे सेवा जीवन को सुनिश्चित करती है।',
        'चाहे आप नया फॉर्मूलेशन विकसित कर रहे हों या निरंतर masterbatch उत्पादन चला रहे हों, हमारे एक्सट्रूडर सुसंगत आउटपुट, अनुकूलित ऊर्जा उपयोग और प्रक्रिया लचीलापन प्रदान करते हैं।',
      ],
      strengths: [
        'इन-हाउस स्क्रू और बैरल निर्माण (सटीक धातु विज्ञान और हार्ड-फेसिंग)',
        'उच्च टॉर्क जीवन के लिए निर्मित भारी-ड्यूटी गियरबॉक्स और शाफ्ट',
        'विभेदी मिक्सिंग और devolatilization के लिए कस्टम स्क्रू ज्यामिति',
        'एकीकृत PLC नियंत्रण, डोज़िंग और downstream विकल्प',
        'प्रशिक्षण, कमीशनिंग और वार्षिक रखरखाव अनुबंध (AMC)',
      ],
    },
    applications: {
      title: 'अनुप्रयोग क्षेत्र',
      items: [
        'रंग और एडिटिव Masterbatch',
        'पॉलिमर कंपाउंडिंग (कमोडिटी और बायो)',
        'इंजीनियरिंग प्लास्टिक',
        'फिलर और खनिज यौगिक',
        'पुनः प्रसंस्करण और पुनर्चक्रण',
        'विशेष पॉलिमर मिश्रण',
        'उच्च-प्रदर्शन सामग्री',
        'Grafting',
        'Pultrusion (LFRTP)',
      ],
      note: '*थ्रूपुट पॉलिमर प्रकार, फिलर प्रतिशत, स्क्रू कॉन्फ़िगरेशन और L/D अनुपात पर निर्भर करता है।',
    },
    specs: {
      title: 'एकीकृत तकनीकी विनिर्देश (14 mm – 97 mm)',
      rows: specRowsEn,
    },
    advantages: {
      title: 'प्रमुख इंजीनियरिंग लाभ',
      items: [
        'अनुकूलित मिक्सिंग के लिए मॉड्यूलर स्क्रू तत्व',
        'मांग वाले यौगिकों के लिए उच्च-टॉर्क गियरबॉक्स डिज़ाइन',
        'पहनाव प्रतिरोध के लिए अनुकूलित बैरल धातु विज्ञान',
        'कम कंपन और स्थिर मेल्ट दबाव',
        'आसान रखरखाव और त्वरित स्क्रू प्रतिस्थापन',
        'लंबे परिचालन जीवन के लिए डिज़ाइन',
      ],
    },
    customization: {
      title: 'अनुकूलन क्षमता',
      intro: 'प्रत्येक एक्सट्रूजन लाइन निम्नलिखित के आधार पर बनाई जाती है:',
      items: [
        'पॉलिमर एडिटिव संयोजन',
        'आवश्यक आउटपुट (kg/hr)',
        'वांछित dispersion गुणवत्ता',
        'ऊर्जा अनुकूलन लक्ष्य',
        'आवश्यक स्वचालन स्तर',
        'भविष्य की स्केलेबिलिटी योजना',
      ],
      closing:
        'हम मानक मशीनें आपूर्ति नहीं करते — हम आपकी प्रक्रिया और प्रदर्शन अपेक्षाओं के अनुरूप समाधान इंजीनियर करते हैं।',
    },
    support: {
      title: 'स्थापना के बाद सहायता',
      intro: 'दीर्घकालिक परिचालन सफलता सुनिश्चित करने के लिए, हम प्रदान करते हैं:',
      items: [
        'ऑन-साइट कमीशनिंग',
        'ऑपरेटर और रखरखाव प्रशिक्षण',
        'स्पेयर स्क्रू, शाफ्ट और बैरल आपूर्ति',
        'वार्षिक रखरखाव अनुबंध (AMC)',
        'प्रक्रिया अनुकूलन परामर्श',
      ],
    },
    closing: {
      title: 'सटीकता के लिए इंजीनियर। प्रदर्शन के लिए निर्मित। विकास के लिए स्केलेबल।',
      paragraphs: [
        'हमारी Ø14–Ø97 mm ट्विन-स्क्रू एक्सट्रूडर श्रृंखला भारत, UAE, GCC और वैश्विक बाजारों में आधुनिक पॉलिमर प्रसंस्करण उद्योगों के लिए एक पूर्ण, स्केलेबल समाधान का प्रतिनिधित्व करती है।',
      ],
    },
  },
  es: {
    pageTitle: 'Máquinas',
    hero: {
      title: 'Extrusora de doble tornillo co-rotante y contra-rotante de Ø14 a Ø97 mm.',
      paragraphs: [
        'En Testron Engineering, fabricamos extrusoras de doble tornillo co-rotante de Ø14 mm a Ø97 mm (capaces hasta Ø150 mm L/D 60), diseñadas para apoyar desde ensayos de I+D hasta producción industrial a gran escala.',
        'Construidas en nuestra planta de manufactura en Bangalore, India, cada máquina está diseñada con perfiles de tornillo de precisión, cajas de engranajes de alta resistencia y sistemas de cilindro modulares — garantizando mezcla superior, estabilidad de alto par y larga vida útil.',
        'Ya sea que esté desarrollando una nueva formulación o ejecutando producción continua de masterbatch, nuestras extrusoras ofrecen producción consistente, uso optimizado de energía y flexibilidad de proceso.',
      ],
      strengths: [
        'Fabricación interna de tornillo y cilindro (metalurgia precisa y recubrimiento duro)',
        'Cajas de engranajes y ejes de alta resistencia para vida útil de alto par',
        'Geometrías de tornillo personalizadas para mezcla dispersiva y desvolatilización',
        'Controles PLC integrados, dosificación y opciones downstream',
        'Capacitación, puesta en marcha y contratos de mantenimiento anual (AMC)',
      ],
    },
    applications: {
      title: 'Áreas de aplicación',
      items: [
        'Masterbatch de color y aditivos',
        'Compuesto de polímeros (commodity y bio)',
        'Plásticos de ingeniería',
        'Compuestos de relleno y minerales',
        'Reprocesamiento y reciclaje',
        'Mezclas de polímeros especiales',
        'Materiales de alto rendimiento',
        'Grafting',
        'Pultrusion (LFRTP)',
      ],
      note: '*El rendimiento depende del tipo de polímero, porcentaje de relleno, configuración del tornillo y relación L/D.',
    },
    specs: {
      title: 'Especificaciones técnicas unificadas (14 mm – 97 mm)',
      rows: specRowsEn,
    },
    advantages: {
      title: 'Ventajas de ingeniería clave',
      items: [
        'Elementos de tornillo modulares para mezcla personalizada',
        'Diseño de caja de engranajes de alto par para compuestos exigentes',
        'Metalurgia de cilindro optimizada para resistencia al desgaste',
        'Baja vibración y presión de fusión estable',
        'Mantenimiento fácil y reemplazo rápido de tornillo',
        'Diseñado para larga vida operativa',
      ],
    },
    customization: {
      title: 'Capacidad de personalización',
      intro: 'Cada línea de extrusión se construye según:',
      items: [
        'Combinación de polímero y aditivos',
        'Producción requerida (kg/hr)',
        'Calidad de dispersión deseada',
        'Objetivos de optimización energética',
        'Nivel de automatización requerido',
        'Planificación de escalabilidad futura',
      ],
      closing:
        'No suministramos máquinas estándar — diseñamos soluciones alineadas con su proceso y expectativas de rendimiento.',
    },
    support: {
      title: 'Soporte más allá de la instalación',
      intro: 'Para garantizar el éxito operativo a largo plazo, proporcionamos:',
      items: [
        'Puesta en marcha in situ',
        'Capacitación de operadores y mantenimiento',
        'Suministro de tornillo, eje y cilindro de repuesto',
        'Contratos de mantenimiento anual (AMC)',
        'Consultoría de optimización de procesos',
      ],
    },
    closing: {
      title: 'Diseñado para precisión. Construido para rendimiento. Escalable para crecimiento.',
      paragraphs: [
        'Nuestra serie de extrusoras de doble tornillo Ø14–Ø97 mm representa una solución completa y escalable para las industrias modernas de procesamiento de polímeros en India, EAU, GCC y mercados globales.',
      ],
    },
  },
  fr: {
    pageTitle: 'Machines',
    hero: {
      title: 'Extrudeuses bi-vis co-rotatives et contre-rotatives de Ø14 à Ø97 mm.',
      paragraphs: [
        "Chez Testron Engineering, nous fabriquons des extrudeuses bi-vis co-rotatives de Ø14 mm à Ø97 mm (capables jusqu'à Ø150 mm L/D 60), conçues pour supporter tout, des essais R&D à la production industrielle à grande échelle.",
        'Construites dans notre usine de fabrication à Bangalore, en Inde, chaque machine est conçue avec des profils de vis de précision, des réducteurs robustes et des systèmes de cylindre modulaires — garantissant un mélange supérieur, une stabilité de couple élevée et une longue durée de service.',
        'Que vous développiez une nouvelle formulation ou que vous meniez une production continue de masterbatch, nos extrudeuses offrent une production constante, une utilisation énergétique optimisée et une flexibilité de processus.',
      ],
      strengths: [
        'Fabrication interne de vis et cylindre (métallurgie précise et revêtement dur)',
        'Réducteurs et arbres robustes conçus pour une longue durée de vie en couple élevé',
        'Géométries de vis personnalisées pour mélange dispersif et dévolatilisation',
        'Contrôles PLC intégrés, dosage et options en aval',
        'Formation, mise en service et contrats de maintenance annuelle (AMC)',
      ],
    },
    applications: {
      title: "Domaines d'application",
      items: [
        'Masterbatch couleur et additifs',
        'Compoundage de polymères (commodity et bio)',
        'Plastiques techniques',
        'Composés de charge et minéraux',
        'Retraitement et recyclage',
        'Mélanges de polymères spécialisés',
        'Matériaux haute performance',
        'Grafting',
        'Pultrusion (LFRTP)',
      ],
      note: '*Le débit dépend du type de polymère, du pourcentage de charge, de la configuration de vis et du rapport L/D.',
    },
    specs: {
      title: 'Spécifications techniques unifiées (14 mm – 97 mm)',
      rows: specRowsEn,
    },
    advantages: {
      title: 'Avantages techniques clés',
      items: [
        'Éléments de vis modulaires pour mélange personnalisé',
        'Conception de réducteur haut couple pour composés exigeants',
        'Métallurgie de cylindre optimisée pour résistance à l\'usure',
        'Faible vibration et pression de fusion stable',
        'Maintenance facile et remplacement rapide de vis',
        'Conçu pour une longue durée de vie opérationnelle',
      ],
    },
    customization: {
      title: 'Capacité de personnalisation',
      intro: 'Chaque ligne d\'extrusion est construite en fonction de :',
      items: [
        'Combinaison polymère-additifs',
        'Production requise (kg/hr)',
        'Qualité de dispersion souhaitée',
        'Objectifs d\'optimisation énergétique',
        'Niveau d\'automatisation requis',
        'Planification de scalabilité future',
      ],
      closing:
        'Nous ne fournissons pas de machines standard — nous concevons des solutions alignées sur votre processus et vos attentes de performance.',
    },
    support: {
      title: 'Support au-delà de l\'installation',
      intro: 'Pour garantir le succès opérationnel à long terme, nous fournissons :',
      items: [
        'Mise en service sur site',
        'Formation des opérateurs et maintenance',
        'Fourniture de vis, arbre et cylindre de rechange',
        'Contrats de maintenance annuelle (AMC)',
        'Consultation en optimisation de processus',
      ],
    },
    closing: {
      title: 'Conçu pour la précision. Bâti pour la performance. Scalable pour la croissance.',
      paragraphs: [
        'Notre série d\'extrudeuses bi-vis Ø14–Ø97 mm représente une solution complète et scalable pour les industries modernes de transformation des polymères en Inde, aux EAU, dans le GCC et sur les marchés mondiaux.',
      ],
    },
  },
  pt: {
    pageTitle: 'Máquinas',
    hero: {
      title: 'Extrusora de dupla rosca co-rotativa e contra-rotativa de Ø14 a Ø97 mm.',
      paragraphs: [
        'Na Testron Engineering, fabricamos extrusoras de dupla rosca co-rotativa de Ø14 mm a Ø97 mm (capazes até Ø150 mm L/D 60), projetadas para suportar desde ensaios de P&D até produção industrial em larga escala.',
        'Construídas em nossa instalação de manufatura em Bangalore, Índia, cada máquina é projetada com perfis de rosca de precisão, caixas de engrenagens pesadas e sistemas de barril modulares — garantindo mistura superior, estabilidade de alto torque e longa vida útil.',
        'Seja desenvolvendo uma nova formulação ou executando produção contínua de masterbatch, nossas extrusoras entregam produção consistente, uso otimizado de energia e flexibilidade de processo.',
      ],
      strengths: [
        'Fabricação interna de rosca e barril (metalurgia precisa e hard-facing)',
        'Caixas de engrenagens e eixos pesados construídos para vida útil de alto torque',
        'Geometrias de rosca personalizadas para mistura dispersiva e devolatilização',
        'Controles PLC integrados, dosagem e opções downstream',
        'Treinamento, comissionamento e contratos de manutenção anual (AMC)',
      ],
    },
    applications: {
      title: 'Áreas de aplicação',
      items: [
        'Masterbatch de cor e aditivos',
        'Composto de polímeros (commodity e bio)',
        'Plásticos de engenharia',
        'Compostos de carga e minerais',
        'Reprocessamento e reciclagem',
        'Misturas de polímeros especiais',
        'Materiais de alto desempenho',
        'Grafting',
        'Pultrusion (LFRTP)',
      ],
      note: '*O throughput depende do tipo de polímero, percentual de carga, configuração da rosca e relação L/D.',
    },
    specs: {
      title: 'Especificações técnicas unificadas (14 mm – 97 mm)',
      rows: specRowsEn,
    },
    advantages: {
      title: 'Principais vantagens de engenharia',
      items: [
        'Elementos de rosca modulares para mistura personalizada',
        'Design de caixa de engrenagens de alto torque para compostos exigentes',
        'Metalurgia de barril otimizada para resistência ao desgaste',
        'Baixa vibração e pressão de fusão estável',
        'Manutenção fácil e substituição rápida de rosca',
        'Projetado para longa vida operacional',
      ],
    },
    customization: {
      title: 'Capacidade de personalização',
      intro: 'Cada linha de extrusão é construída com base em:',
      items: [
        'Combinação de polímero e aditivos',
        'Produção requerida (kg/hr)',
        'Qualidade de dispersão desejada',
        'Metas de otimização energética',
        'Nível de automação requerido',
        'Planejamento de escalabilidade futura',
      ],
      closing:
        'Não fornecemos máquinas padrão — projetamos soluções alinhadas ao seu processo e expectativas de desempenho.',
    },
    support: {
      title: 'Suporte além da instalação',
      intro: 'Para garantir sucesso operacional de longo prazo, fornecemos:',
      items: [
        'Comissionamento no local',
        'Treinamento de operadores e manutenção',
        'Fornecimento de rosca, eixo e barril sobressalentes',
        'Contratos de manutenção anual (AMC)',
        'Consultoria de otimização de processos',
      ],
    },
    closing: {
      title: 'Projetado para precisão. Construído para desempenho. Escalável para crescimento.',
      paragraphs: [
        'Nossa série de extrusoras de dupla rosca Ø14–Ø97 mm representa uma solução completa e escalável para indústrias modernas de processamento de polímeros na Índia, EAU, GCC e mercados globais.',
      ],
    },
  },
})

export { images }
