import type { ContentBundle, SpecRow } from '../types'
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

export const machinesContent: ContentBundle<MachinesContent> = {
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
      rows: specRowsEn.map((r) => ({
        parameter: r.parameter,
        specification: r.specification,
      })),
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
}

export { images }
