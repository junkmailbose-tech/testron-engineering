import { createContentBundle, type ContentBundle } from '../localize'
import { images } from '../images'

export type SpareSection = {
  title: string
  description: string
  specs?: string[]
  image?: string
}

export type SparesContent = {
  pageTitle: string
  sections: SpareSection[]
  whyChoose: { title: string; items: string[] }
}

export const sparesContent: ContentBundle<SparesContent> = createContentBundle({
  en: {
    pageTitle: 'Spares',
    sections: [
      {
        title: 'Twin-Screw Elements (Ø14 mm –Ø97 mm)',
        description:
          'Modular segmented design (conveying, kneading, mixing, reverse, barrier elements). Optimized flight geometry for superior dispersion. Wear-resistant metallurgy with nitriding / hard-facing options. Balanced for high RPM stability. Designed for high filler and mineral-loaded compounds.',
        specs: [
          'Diameter Range: Ø14 mm – Ø97 mm',
          'Material: Wear resistance element = CR12 MOV/ D2/ D3/ M2/M34/ A11 Corossion resistance = Dufelx, Encolin, 316,700 grades Corossion & wear resistance = 1742CH , 52-58HRC',
          'Surface Treatment: Gas Nitrided (EN41B) / Tungsten Carbide Coating',
          'Hardness: 55–62 HRC (core), surface up to 900–1100 HV',
          'L/D Compatibility: 24:1 – 60:1 systems',
          'Max RPM: Up to 1200 rpm (size dependent)',
          'Torque Compatibility: High torque & coupling configurations available',
          'Application: Masterbatch, Compounding, Recycling, Engineering Plastics, Grafting',
        ],
        image: images.sparesBanner,
      },
      {
        title: 'Barrel & Barrel Liners',
        description:
          'Replaceable liner design reduces maintenance cost. Superior wear resistance for abrasive compounds. Precision machining for accurate screw-barrel clearance. Enhanced thermal control zones.',
        specs: [
          'Diameter Compatibility: Ø14 mm – Ø97 mm',
          'Material: Alloy & Tool Steel (Corrosion & Wear)',
          'Inner Surface: Nitrided / Bimetallic liner option',
          'Hardness: 55–65 HRC surface',
          'Heating Compatibility: HD Cartridge / Cast-in heaters / Band',
          'Cooling: Water & air channel integrated',
          'Max Operating Temp: Up to 400°C',
        ],
        image: images.barrelLiners,
      },
      {
        title: 'Heavy-Duty Extruder Gearbox',
        description:
          'High torque transmission design. Hardened & ground grind helical gears. Long operational life under continuous load. Low vibration & optimized lubrication system. Custom torque rating based on extrusion load. Coupling (Sandwich).',
        specs: [
          'Torque Range: Custom-built per application',
          'Gear Type: Helical / Hardened and Ground grinding Finish',
          'Gear Material: Alloy Steel (Case Hardened & through hardened) , 20MNCR5 & EN353',
          'Lubrication: Oil bath / Forced spray system',
          'Efficiency: Max mechanical efficiency (lower specific energy target between 0.2 – 0.3)',
          'Cooling Option: Water/ Oil/ Forced-air coolers/ Plate-type heat exchangers are available',
        ],
        image: images.gearbox,
      },
      {
        title: 'Dies & Die Heads (Strand / Profile)',
        description:
          'Strand dies (MOC alloy steel), underwater pelletizer (MOC M34). Die face head & cutter (MOC M2). Optimized melt flow channel design. Uniform pressure distribution. Reduced melt stagnation zones. Custom die geometry as per product.',
        image: images.dieHeads,
      },
      {
        title: 'Melt Pumps & Auto-filtration Systems',
        description:
          'Stable melt pressure control. Improved output consistency. Reduced pulsation. Extended die life. Replaceable screen packs. Increase gear box life.',
        image: images.meltPump,
      },
      {
        title: 'Heating & Temperature Control Components',
        description:
          'Fast response heating. Energy-efficient insulation. Uniform temperature control. Sensor type – Universal & Angle type phase controllers.',
      },
    ],
    whyChoose: {
      title: 'Why Choose Testron Spares?',
      items: [
        'Manufactured in-house for precise fitment',
        'High wear resistance for abrasive compounds',
        'Custom-built for your exact screw configuration',
        'Faster delivery & reduced downtime',
        'Performance-focused metallurgy',
        'Technical support & AMC availability',
      ],
    },
  },
  ar: {
    pageTitle: 'قطع الغيار',
    sections: [
      {
        title: 'عناصر البرغi اللولبية المزدوجة (Ø14 مم – Ø97 مم)',
        description:
          'تصميم معياري مقسم (نقل، عجن، خلط، عكسي، عناصر حاجز). هندسة ريش محسّنة لتشتت فائق. معادن مقاومة للتآكل مع خيارات النitriding والتصلب.',
        specs: [
          'نطاق القطر: Ø14 مم – Ø97 مم',
          'المادة: عناصر مقاومة التآكل = CR12 MOV/ D2/ D3/ M2/M34/ A11',
          'المعالجة السطحية: Gas Nitrided (EN41B) / طلاء Tungsten Carbide',
          'الصلابة: 55–62 HRC (النواة)، السطح حتى 900–1100 HV',
          'توافق L/D: أنظمة 24:1 – 60:1',
          'أقصى RPM: حتى 1200 rpm',
        ],
        image: images.sparesBanner,
      },
      {
        title: 'الأسطوانة وبطانات الأسطوانة',
        description:
          'تصميم بطانة قابلة للاستبدال يقلل تكلفة الصيانة. مقاومة تآكل فائقة للمركبات الكاشطة.',
        image: images.barrelLiners,
      },
      {
        title: 'علبة تروس الباثق الثقيلة',
        description: 'تصميم نقل عزم دوران عالي. تروس helical مُصلبة ومُground. عمر تشغيلي طويل.',
        image: images.gearbox,
      },
      {
        title: 'قوالب ورؤوس القالب (Strand / Profile)',
        description: 'قوالب strand، pelletizer تحت الماء، رأس die face وقاطع.',
        image: images.dieHeads,
      },
      {
        title: 'مضخات الذوبان وأنظمة التصفية التلقائية',
        description: 'تحكم مستقر بضغط الذوبان. اتساق إنتاج محسّن. نبضات مخفضة.',
        image: images.meltPump,
      },
      {
        title: 'مكونات التسخين والتحكم في درجة الحرارة',
        description: 'تسخين سريع الاستجابة. عزل موفر للطاقة. تحكم uniform في درجة الحرارة.',
      },
    ],
    whyChoose: {
      title: 'لماذا تختار قطع غيار تسترون؟',
      items: [
        'مصنعة داخلياً لملاءمة دقيقة',
        'مقاومة تآكل عالية للمركبات الكاشطة',
        'مصممة خصيصاً لتكوين براغيك',
        'تسليم أسرع وتوقف أقل',
        'معادن تركز على الأداء',
        'دعم فني وتوفر AMC',
      ],
    },
  },
  zh: {
    pageTitle: '备件',
    sections: [
      {
        title: '双螺杆元件（Ø14 mm – Ø97 mm）',
        description:
          '模块化分段设计（输送、捏合、混合、反向、屏障元件）。优化的螺棱几何结构，实现卓越分散效果。耐磨冶金材料，可选氮化/堆焊处理。高转速运行平衡稳定。专为高填充及矿物负载化合物设计。',
        specs: [
          '直径范围：Ø14 mm – Ø97 mm',
          '材料：耐磨元件 = CR12 MOV/ D2/ D3/ M2/M34/ A11 耐腐蚀 = Dufelx, Encolin, 316,700 牌号 耐腐蚀与耐磨 = 1742CH , 52-58HRC',
          '表面处理：气体氮化（EN41B）/ 碳化钨涂层',
          '硬度：55–62 HRC（芯部），表面高达 900–1100 HV',
          'L/D 兼容性：24:1 – 60:1 系统',
          '最高转速：最高 1200 rpm（视尺寸而定）',
          '扭矩兼容性：可提供高扭矩及联轴器配置',
          '应用：色母粒、混炼、回收、工程塑料、接枝',
        ],
        image: images.sparesBanner,
      },
      {
        title: '机筒与机筒衬套',
        description:
          '可更换衬套设计降低维护成本。对磨料性化合物具有卓越的耐磨性能。精密加工确保螺杆-机筒间隙准确。增强型温控分区。',
        specs: [
          '直径兼容性：Ø14 mm – Ø97 mm',
          '材料：合金钢与工具钢（耐腐蚀与耐磨）',
          '内表面：氮化 / 双金属衬套可选',
          '硬度：表面 55–65 HRC',
          '加热兼容性：HD Cartridge / 浇铸加热器 / 带状加热器',
          '冷却：集成水冷与气冷通道',
          '最高工作温度：最高 400°C',
        ],
        image: images.barrelLiners,
      },
      {
        title: '重型挤出机齿轮箱',
        description:
          '高扭矩传动设计。硬化并精磨的斜齿轮。连续负载下使用寿命长。低振动及优化润滑系统。根据挤出负载定制扭矩等级。联轴器（Sandwich 型）。',
        specs: [
          '扭矩范围：按应用定制制造',
          '齿轮类型：斜齿轮 / 硬化并精磨',
          '齿轮材料：合金钢（渗碳硬化与整体淬火），20MNCR5 及 EN353',
          '润滑：油浴 / 强制喷射系统',
          '效率：最大机械效率（比能耗目标低至 0.2 – 0.3）',
          '冷却选项：水冷/油冷/强制风冷/板式换热器可选',
        ],
        image: images.gearbox,
      },
      {
        title: '口模与机头（条料 / 型材）',
        description:
          '条料口模（MOC 合金钢）、水下切粒机（MOC M34）。模面热切机头与切刀（MOC M2）。优化的熔体流道设计。均匀的压力分布。减少熔体滞留区。按产品定制口模几何形状。',
        image: images.dieHeads,
      },
      {
        title: '熔体泵与自动过滤系统',
        description:
          '稳定的熔体压力控制。提高产出一致性。降低脉动。延长口模使用寿命。可更换滤网组件。延长齿轮箱使用寿命。',
        image: images.meltPump,
      },
      {
        title: '加热与温控组件',
        description:
          '快速响应加热。节能保温。均匀的温度控制。传感器类型——通用型及角型相位控制器。',
      },
    ],
    whyChoose: {
      title: '为何选择 Testron 备件？',
      items: [
        '自主制造，精准配合',
        '对磨料性化合物具有高耐磨性',
        '按您的螺杆配置定制制造',
        '更快交付，减少停机时间',
        '以性能为导向的冶金工艺',
        '提供技术支持与 AMC 服务',
      ],
    },
  },
  hi: {
    pageTitle: 'स्पेयर पार्ट्स',
    sections: [
      {
        title: 'ट्विन-स्क्रू एलिमेंट्स (Ø14 mm – Ø97 mm)',
        description:
          'मॉड्यूलर सेगमेंटेड डिज़ाइन (परिवहन, नीडिंग, मिक्सिंग, रिवर्स, बैरियर एलिमेंट्स)। बेहतर डिस्पर्शन के लिए अनुकूलित फ्लाइट ज्योमेट्री। नाइट्राइडिंग / हार्ड-फेसिंग विकल्पों के साथ घर्षण-प्रतिरोधी धातुकर्म। उच्च RPM स्थिरता के लिए संतुलित। उच्च फिलर और खनिज-लोडेड कंपाउंड के लिए डिज़ाइन किया गया।',
        specs: [
          'व्यास सीमा: Ø14 mm – Ø97 mm',
          'सामग्री: घर्षण प्रतिरोध एलिमेंट = CR12 MOV/ D2/ D3/ M2/M34/ A11 संक्षारण प्रतिरोध = Dufelx, Encolin, 316,700 grades संक्षारण और घर्षण प्रतिरोध = 1742CH , 52-58HRC',
          'सतह उपचार: Gas Nitrided (EN41B) / Tungsten Carbide Coating',
          'कठोरता: 55–62 HRC (कोर), सतह 900–1100 HV तक',
          'L/D संगतता: 24:1 – 60:1 सिस्टम',
          'अधिकतम RPM: 1200 rpm तक (आकार पर निर्भर)',
          'टॉर्क संगतता: उच्च टॉर्क और कपलिंग कॉन्फ़िगरेशन उपलब्ध',
          'अनुप्रयोग: मास्टरबैच, कंपाउंडिंग, रीसाइक्लिंग, इंजीनियरिंग प्लास्टिक, ग्राफ्टिंग',
        ],
        image: images.sparesBanner,
      },
      {
        title: 'बैरल और बैरल लाइनर',
        description:
          'प्रतिस्थापनीय लाइनर डिज़ाइन रख-रखाव लागत कम करता है। abrasive कंपाउंड के लिए बेहतर घर्षण प्रतिरोध। सटीक स्क्रू-बैरल क्लीयरेंस के लिए सटीक मशीनिंग। उन्नत थर्मल नियंत्रण ज़ोन।',
        specs: [
          'व्यास संगतता: Ø14 mm – Ø97 mm',
          'सामग्री: मिश्र धातु और टूल स्टील (संक्षारण और घर्षण)',
          'आंतरिक सतह: नाइट्राइडेड / बाइमेटैलिक लाइनर विकल्प',
          'कठोरता: 55–65 HRC सतह',
          'हीटिंग संगतता: HD Cartridge / Cast-in heaters / Band',
          'कूलिंग: जल और वायु चैनल एकीकृत',
          'अधिकतम संचालन तापमान: 400°C तक',
        ],
        image: images.barrelLiners,
      },
      {
        title: 'हैवी-ड्यूटी एक्सट्रूडर गियरबॉक्स',
        description:
          'उच्च टॉर्क ट्रांसमिशन डिज़ाइन। कठोर और ग्राउंड हेलिकल गियर। निरंतर भार में लंबा परिचालन जीवन। कम कंपन और अनुकूलित स्नेहन प्रणाली। एक्सट्रूजन भार के आधार पर कस्टम टॉर्क रेटिंग। कपलिंग (Sandwich)।',
        specs: [
          'टॉर्क सीमा: अनुप्रयोग के अनुसार कस्टम-निर्मित',
          'गियर प्रकार: Helical / Hardened and Ground grinding Finish',
          'गियर सामग्री: Alloy Steel (Case Hardened & through hardened), 20MNCR5 & EN353',
          'स्नेहन: Oil bath / Forced spray system',
          'दक्षता: अधिकतम यांत्रिक दक्षता (विशिष्ट ऊर्जा लक्ष्य 0.2 – 0.3 के बीच)',
          'कूलिंग विकल्प: Water/ Oil/ Forced-air coolers/ Plate-type heat exchangers उपलब्ध',
        ],
        image: images.gearbox,
      },
      {
        title: 'डाइज़ और डाइ हेड (Strand / Profile)',
        description:
          'Strand dies (MOC alloy steel), underwater pelletizer (MOC M34)। Die face head और cutter (MOC M2)। अनुकूलित melt flow channel डिज़ाइन। समान दबाव वितरण। कम melt stagnation zones। उत्पाद के अनुसार कस्टम die geometry।',
        image: images.dieHeads,
      },
      {
        title: 'मेल्ट पंप और ऑटो-फिल्ट्रेशन सिस्टम',
        description:
          'स्थिर melt pressure नियंत्रण। बेहतर output consistency। कम pulsation। बढ़ी हुई die life। प्रतिस्थापनीय screen packs। gear box life बढ़ाएँ।',
        image: images.meltPump,
      },
      {
        title: 'हीटिंग और तापमान नियंत्रण घटक',
        description:
          'तेज़ प्रतिक्रिया वाली हीटिंग। ऊर्जा-कुशल इंसुलेशन। समान तापमान नियंत्रण। सेंसर प्रकार – Universal और Angle type phase controllers।',
      },
    ],
    whyChoose: {
      title: 'Testron स्पेयर पार्ट्स क्यों चुनें?',
      items: [
        'सटीक फिटमेंट के लिए in-house निर्मित',
        'abrasive कंपाउंड के लिए उच्च घर्षण प्रतिरोध',
        'आपके सटीक स्क्रू कॉन्फ़िगरेशन के लिए कस्टम-निर्मित',
        'तेज़ डिलीवरी और कम डाउनटाइम',
        'प्रदर्शन-केंद्रित धातुकर्म',
        'तकनीकी सहायता और AMC उपलब्धता',
      ],
    },
  },
  es: {
    pageTitle: 'Repuestos',
    sections: [
      {
        title: 'Elementos de doble tornillo (Ø14 mm – Ø97 mm)',
        description:
          'Diseño modular segmentado (transporte, amasado, mezcla, reverso, elementos de barrera). Geometría de vuelo optimizada para una dispersión superior. Metalurgia resistente al desgaste con opciones de nitruración / recubrimiento duro. Equilibrado para estabilidad a altas RPM. Diseñado para compuestos con alto contenido de cargas y minerales.',
        specs: [
          'Rango de diámetro: Ø14 mm – Ø97 mm',
          'Material: Elemento resistente al desgaste = CR12 MOV/ D2/ D3/ M2/M34/ A11 Resistencia a la corrosión = Dufelx, Encolin, 316,700 grades Resistencia a corrosión y desgaste = 1742CH , 52-58HRC',
          'Tratamiento superficial: Nitruración gaseosa (EN41B) / Recubrimiento de carburo de tungsteno',
          'Dureza: 55–62 HRC (núcleo), superficie hasta 900–1100 HV',
          'Compatibilidad L/D: Sistemas 24:1 – 60:1',
          'RPM máx.: Hasta 1200 rpm (según tamaño)',
          'Compatibilidad de par: Configuraciones de alto par y acoplamiento disponibles',
          'Aplicación: Masterbatch, compuestos, reciclaje, plásticos de ingeniería, injerto',
        ],
        image: images.sparesBanner,
      },
      {
        title: 'Barril y camisas de barril',
        description:
          'Diseño de camisa reemplazable que reduce el costo de mantenimiento. Superior resistencia al desgaste para compuestos abrasivos. Mecanizado de precisión para una holgura tornillo-barril exacta. Zonas de control térmico mejoradas.',
        specs: [
          'Compatibilidad de diámetro: Ø14 mm – Ø97 mm',
          'Material: Acero aleado y de herramientas (corrosión y desgaste)',
          'Superficie interior: Nitrurado / opción de camisa bimetálica',
          'Dureza: 55–65 HRC en superficie',
          'Compatibilidad de calentamiento: Cartucho HD / Calentadores fundidos / Banda',
          'Refrigeración: Canales de agua y aire integrados',
          'Temp. máx. de operación: Hasta 400°C',
        ],
        image: images.barrelLiners,
      },
      {
        title: 'Caja reductora de extrusora de servicio pesado',
        description:
          'Diseño de transmisión de alto par. Engranajes helicoidales endurecidos y rectificados. Larga vida operativa bajo carga continua. Baja vibración y sistema de lubricación optimizado. Clasificación de par personalizada según la carga de extrusión. Acoplamiento (Sandwich).',
        specs: [
          'Rango de par: Fabricación personalizada según aplicación',
          'Tipo de engranaje: Helicoidal / Endurecido y rectificado',
          'Material del engranaje: Acero aleado (cementado y endurecido completo), 20MNCR5 y EN353',
          'Lubricación: Baño de aceite / Sistema de aspersión forzada',
          'Eficiencia: Máxima eficiencia mecánica (objetivo de energía específica entre 0.2 – 0.3)',
          'Opción de refrigeración: Enfriadores de agua/aceite/aire forzado/intercambiadores de placas disponibles',
        ],
        image: images.gearbox,
      },
      {
        title: 'Matrices y cabezales (Strand / Perfil)',
        description:
          'Matrices strand (MOC acero aleado), pelletizador submarino (MOC M34). Cabezal de corte en caliente y cortador (MOC M2). Diseño optimizado del canal de flujo de fundido. Distribución uniforme de presión. Zonas de estancamiento de fundido reducidas. Geometría de matriz personalizada según producto.',
        image: images.dieHeads,
      },
      {
        title: 'Bombas de fundido y sistemas de autofiltración',
        description:
          'Control estable de la presión del fundido. Mayor consistencia de producción. Pulsación reducida. Mayor vida útil de la matriz. Paquetes de malla reemplazables. Prolonga la vida útil de la caja reductora.',
        image: images.meltPump,
      },
      {
        title: 'Componentes de calentamiento y control de temperatura',
        description:
          'Calentamiento de respuesta rápida. Aislamiento eficiente en energía. Control uniforme de temperatura. Tipo de sensor – Controladores de fase universales y angulares.',
      },
    ],
    whyChoose: {
      title: '¿Por qué elegir repuestos Testron?',
      items: [
        'Fabricados internamente para un ajuste preciso',
        'Alta resistencia al desgaste para compuestos abrasivos',
        'Fabricación personalizada para su configuración exacta de tornillo',
        'Entrega más rápida y menor tiempo de inactividad',
        'Metalurgia orientada al rendimiento',
        'Soporte técnico y disponibilidad de AMC',
      ],
    },
  },
  fr: {
    pageTitle: 'Pièces de rechange',
    sections: [
      {
        title: 'Éléments bi-vis (Ø14 mm – Ø97 mm)',
        description:
          'Conception modulaire segmentée (transport, malaxage, mélange, inversé, éléments de barrage). Géométrie de filets optimisée pour une dispersion supérieure. Métallurgie résistante à l\'usure avec options de nitruration / revêtement dur. Équilibré pour une stabilité à haut régime. Conçu pour les composés fortement chargés en fillers et minéraux.',
        specs: [
          'Plage de diamètre : Ø14 mm – Ø97 mm',
          'Matériau : Élément résistant à l\'usure = CR12 MOV/ D2/ D3/ M2/M34/ A11 Résistance à la corrosion = Dufelx, Encolin, 316,700 grades Résistance corrosion et usure = 1742CH , 52-58HRC',
          'Traitement de surface : Nitruration gazeuse (EN41B) / Revêtement en carbure de tungstène',
          'Dureté : 55–62 HRC (cœur), surface jusqu\'à 900–1100 HV',
          'Compatibilité L/D : Systèmes 24:1 – 60:1',
          'RPM max. : Jusqu\'à 1200 rpm (selon la taille)',
          'Compatibilité couple : Configurations haut couple et accouplement disponibles',
          'Application : Masterbatch, compoundage, recyclage, plastiques techniques, greffage',
        ],
        image: images.sparesBanner,
      },
      {
        title: 'Baril et douilles de baril',
        description:
          'Conception de douille remplaçable réduisant les coûts de maintenance. Résistance à l\'usure supérieure pour les composés abrasifs. Usinage de précision pour un jeu vis-baril exact. Zones de contrôle thermique améliorées.',
        specs: [
          'Compatibilité diamètre : Ø14 mm – Ø97 mm',
          'Matériau : Acier allié et outil (corrosion et usure)',
          'Surface intérieure : Nitruré / option de douille bimétallique',
          'Dureté : 55–65 HRC en surface',
          'Compatibilité chauffage : Cartouche HD / Chauffages coulés / Bande',
          'Refroidissement : Canaux eau et air intégrés',
          'Temp. max. de fonctionnement : Jusqu\'à 400°C',
        ],
        image: images.barrelLiners,
      },
      {
        title: 'Réducteur d\'extrudeuse robuste',
        description:
          'Conception de transmission haut couple. Engrenages hélicoïdaux trempés et rectifiés. Longue durée de vie en charge continue. Faible vibration et système de lubrification optimisé. Couple personnalisé selon la charge d\'extrusion. Accouplement (Sandwich).',
        specs: [
          'Plage de couple : Fabrication sur mesure selon l\'application',
          'Type d\'engrenage : Hélicoïdal / Trempé et rectifié',
          'Matériau des engrenages : Acier allié (cémentation et trempe complète), 20MNCR5 et EN353',
          'Lubrification : Bain d\'huile / Système de pulvérisation forcée',
          'Efficacité : Efficacité mécanique maximale (objectif d\'énergie spécifique entre 0.2 – 0.3)',
          'Option de refroidissement : Refroidisseurs eau/huile/air forcé/échangeurs à plaques disponibles',
        ],
        image: images.gearbox,
      },
      {
        title: 'Filières et têtes (Strand / Profil)',
        description:
          'Filières strand (MOC acier allié), pelletiseur sous-marin (MOC M34). Tête de coupe en filière et cutter (MOC M2). Conception optimisée du canal d\'écoulement de la fonte. Distribution uniforme de la pression. Zones de stagnation de fonte réduites. Géométrie de filière personnalisée selon le produit.',
        image: images.dieHeads,
      },
      {
        title: 'Pompes à fonte et systèmes d\'autofiltration',
        description:
          'Contrôle stable de la pression de fonte. Meilleure constance de production. Pulsation réduite. Durée de vie prolongée de la filière. Packs de tamis remplaçables. Prolonge la durée de vie du réducteur.',
        image: images.meltPump,
      },
      {
        title: 'Composants de chauffage et contrôle de température',
        description:
          'Chauffage à réponse rapide. Isolation économe en énergie. Contrôle uniforme de la température. Type de capteur – Contrôleurs de phase universels et angulaires.',
      },
    ],
    whyChoose: {
      title: 'Pourquoi choisir les pièces Testron ?',
      items: [
        'Fabriquées en interne pour un ajustement précis',
        'Haute résistance à l\'usure pour les composés abrasifs',
        'Fabrication sur mesure pour votre configuration exacte de vis',
        'Livraison plus rapide et temps d\'arrêt réduit',
        'Métallurgie axée sur la performance',
        'Support technique et disponibilité AMC',
      ],
    },
  },
  pt: {
    pageTitle: 'Peças de reposição',
    sections: [
      {
        title: 'Elementos de parafuso duplo (Ø14 mm – Ø97 mm)',
        description:
          'Design modular segmentado (transporte, amassamento, mistura, reverso, elementos de barreira). Geometria de vôos otimizada para dispersão superior. Metalurgia resistente ao desgaste com opções de nitruração / revestimento duro. Balanceado para estabilidade em altas RPM. Projetado para compostos com alto teor de cargas e minerais.',
        specs: [
          'Faixa de diâmetro: Ø14 mm – Ø97 mm',
          'Material: Elemento resistente ao desgaste = CR12 MOV/ D2/ D3/ M2/M34/ A11 Resistência à corrosão = Dufelx, Encolin, 316,700 grades Resistência à corrosão e desgaste = 1742CH , 52-58HRC',
          'Tratamento superficial: Nitruração gasosa (EN41B) / Revestimento de carbeto de tungstênio',
          'Dureza: 55–62 HRC (núcleo), superfície até 900–1100 HV',
          'Compatibilidade L/D: Sistemas 24:1 – 60:1',
          'RPM máx.: Até 1200 rpm (dependendo do tamanho)',
          'Compatibilidade de torque: Configurações de alto torque e acoplamento disponíveis',
          'Aplicação: Masterbatch, compounding, reciclagem, plásticos de engenharia, enxertia',
        ],
        image: images.sparesBanner,
      },
      {
        title: 'Barril e revestimentos de barril',
        description:
          'Design de revestimento substituível reduz o custo de manutenção. Superior resistência ao desgaste para compostos abrasivos. Usinagem de precisão para folga parafuso-barril exata. Zonas de controle térmico aprimoradas.',
        specs: [
          'Compatibilidade de diâmetro: Ø14 mm – Ø97 mm',
          'Material: Aço liga e ferramenta (corrosão e desgaste)',
          'Superfície interna: Nitrurado / opção de revestimento bimetálico',
          'Dureza: 55–65 HRC na superfície',
          'Compatibilidade de aquecimento: Cartucho HD / Aquecedores fundidos / Banda',
          'Resfriamento: Canais de água e ar integrados',
          'Temp. máx. de operação: Até 400°C',
        ],
        image: images.barrelLiners,
      },
      {
        title: 'Caixa de engrenagens de extrusora pesada',
        description:
          'Design de transmissão de alto torque. Engrenagens helicoidais endurecidas e retificadas. Longa vida operacional sob carga contínua. Baixa vibração e sistema de lubrificação otimizado. Classificação de torque personalizada conforme a carga de extrusão. Acoplamento (Sandwich).',
        specs: [
          'Faixa de torque: Fabricação personalizada por aplicação',
          'Tipo de engrenagem: Helicoidal / Endurecida e retificada',
          'Material da engrenagem: Aço liga (cementado e endurecido integral), 20MNCR5 e EN353',
          'Lubrificação: Banho de óleo / Sistema de spray forçado',
          'Eficiência: Máxima eficiência mecânica (meta de energia específica entre 0.2 – 0.3)',
          'Opção de resfriamento: Resfriadores água/óleo/ar forçado/trocadores de placas disponíveis',
        ],
        image: images.gearbox,
      },
      {
        title: 'Matrizes e cabeçotes (Strand / Perfil)',
        description:
          'Matrizes strand (MOC aço liga), pelletizador subaquático (MOC M34). Cabeçote de corte em matriz e cortador (MOC M2). Design otimizado do canal de fluxo de fundido. Distribuição uniforme de pressão. Zonas de estagnação de fundido reduzidas. Geometria de matriz personalizada conforme o produto.',
        image: images.dieHeads,
      },
      {
        title: 'Bombas de fundido e sistemas de autofiltração',
        description:
          'Controle estável da pressão do fundido. Melhor consistência de produção. Pulsação reduzida. Maior vida útil da matriz. Pacotes de tela substituíveis. Aumenta a vida útil da caixa de engrenagens.',
        image: images.meltPump,
      },
      {
        title: 'Componentes de aquecimento e controle de temperatura',
        description:
          'Aquecimento de resposta rápida. Isolamento energeticamente eficiente. Controle uniforme de temperatura. Tipo de sensor – Controladores de fase universais e angulares.',
      },
    ],
    whyChoose: {
      title: 'Por que escolher peças Testron?',
      items: [
        'Fabricadas internamente para encaixe preciso',
        'Alta resistência ao desgaste para compostos abrasivos',
        'Fabricação personalizada para sua configuração exata de parafuso',
        'Entrega mais rápida e menor tempo de inatividade',
        'Metalurgia focada em desempenho',
        'Suporte técnico e disponibilidade de AMC',
      ],
    },
  },
})

export { images }
