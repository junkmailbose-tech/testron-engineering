import type { ContentBundle } from '../types'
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

export const sparesContent: ContentBundle<SparesContent> = {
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
}

export { images }
