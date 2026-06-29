import type { ContentBundle } from '../types'
import { images } from '../images'

export type ServiceItem = {
  title: string
  intro: string
  items: string[]
  result?: string
  image?: string
}

export type ServicesContent = {
  pageTitle: string
  hero: { title: string; paragraphs: string[] }
  services: ServiceItem[]
}

export const servicesContent: ContentBundle<ServicesContent> = {
  en: {
    pageTitle: 'Services',
    hero: {
      title: 'Complete Technical Support. Maximum Performance. Zero Compromise.',
      paragraphs: [
        'At Testron Engineering, We deliver high-impact technical services designed to maximize machine output, extend equipment life, and ensure uninterrupted production.',
        'We position ourselves not just as suppliers — but as long-term performance partners.',
      ],
    },
    services: [
      {
        title: 'Operator Training & Technical Upskilling',
        intro: 'We equip your team with the technical expertise required to operate and maintain high-performance extrusion systems.',
        items: [
          'Machine parameter control and optimization',
          'Screw configuration and mixing dynamics',
          'High-filler and specialty compound handling',
          'Preventive maintenance best practices',
          'Troubleshooting and root cause identification',
          'Safety and compliance procedures',
        ],
        result: 'Reduced rejection rates, improved output stability, and highly confident operators.',
        image: images.operatorTraining,
      },
      {
        title: 'Process & Formulation Consultation',
        intro:
          'For industries developing advanced masterbatches, speciality compounds, or engineering plastics, we provide expert technical guidance.',
        items: [
          'Formulation development',
          'Custom screw geometry selection',
          'Material and additive optimization',
          'Torque & output enhancement strategies',
          'Energy efficiency improvements',
          'Process stabilization for consistent dispersion & distribution',
        ],
        result: 'We help you achieve superior product performance while maintaining cost and efficiency',
        image: images.processConsultation,
      },
      {
        title: 'Rapid Breakdown Support',
        intro: 'Downtime costs money. We act fast.',
        items: [
          'Immediate remote technical assistance',
          'On-site intervention when required',
          'Fast spare dispatch',
          'Failure analysis and corrective strategy',
        ],
        result: 'Restore production quickly and prevent recurrence.',
        image: images.rapidBreakdown,
      },
      {
        title: 'Repairs & Component Refurbishment',
        intro: 'We restore performance and extend equipment life through precision repairs.',
        items: [
          'Screw reconditioning and hard-facing',
          'Barrel relining',
          'Gearbox overhaul',
          'Heater & electrical panel servicing',
          'Alignment correction & mechanical recalibration',
        ],
        result: 'Optimal functionality without unnecessary capital replacement.',
        image: images.repairs,
      },
      {
        title: 'Annual Maintenance Contracts (AMC)',
        intro: 'Preventive maintenance reduces unplanned failures and stabilizes long-term performance.',
        items: [
          'Scheduled inspections',
          'Wear component monitoring',
          'Gearbox lubrication & torque verification',
          'Temperature system calibration',
          'Performance reporting & analysis',
        ],
        result: 'Predictable maintenance planning and improved operational reliability.',
        image: images.amc,
      },
      {
        title: 'Machine Inspection & Performance Audit',
        intro: 'We conduct technical audits to unlock hidden performance potential.',
        items: [
          'Efficiency gap analysis',
          'Energy consumption review',
          'Output vs. capacity assessment',
          'Upgrade recommendations',
          'ROI-based improvement roadmap',
        ],
        result: 'Convert underperforming systems into high-efficiency production assets.',
        image: images.inspection,
      },
      {
        title: 'Machine Enhancement & Output Upgrades',
        intro: 'When production demands increase, we upgrade your existing machinery for higher output and better consistency.',
        items: [
          'High-torque gearbox upgrades',
          'Advanced screw profile redesign',
          'PLC & automation modernization',
          'Feeding system enhancements',
          'Melt pump integration',
          'Additional heating zones',
        ],
        result: 'Higher throughput, improved dispersion quality, and better process control.',
        image: images.enhancement,
      },
      {
        title: 'Manpower Consultation',
        intro: 'Strong machines require skilled operators.',
        items: [
          'Skilled extrusion operator sourcing',
          'Process engineering consultation',
          'Technical staffing advisory',
          'Short-term deployment of experienced personnel',
        ],
        result: 'Ensure your production team matches your technical capability.',
        image: images.manpower,
      },
    ],
  },
  ar: {
    pageTitle: 'الخدمات',
    hero: {
      title: 'دعم تقني كامل. أقصى أداء. بدون تنازلات.',
      paragraphs: [
        'في تسترون للهندسة، نقدم خدمات تقنية عالية التأثير مصممة لتعظيم إنتاج الآلات وإطالة عمر المعدات وضمان إنتاج غير منقطع.',
        'نحن لسنا مجرد موردين — بل شركاء أداء على المدى الطويل.',
      ],
    },
    services: [
      {
        title: 'تدريب المشغلين والتطوير التقني',
        intro: 'نزود فريقك بالخبرة التقنية اللازمة لتشغيل وصيانة أنظمة البثق عالية الأداء.',
        items: [
          'التحكم في معاملات الآلة وتحسينها',
          'تكوين البرغi وديناميكيات الخلط',
          'التعامل مع المركبات عالية الحشو والمتخصصة',
          'أفضل ممارسات الصيانة الوقائية',
          'استكشاف الأخطاء وتحديد السبب الجذري',
          'إجراءات السلامة والامتثال',
        ],
        result: 'معدلات رفض أقل واستقرار إنتاج محسّن ومشغلون واثقون.',
        image: images.operatorTraining,
      },
      {
        title: 'استشارة العمليات والتركيبات',
        intro: 'للصناعات التي تطور masterbatch متقدم أو مركبات متخصصة أو بلastics هندسية.',
        items: [
          'تطوير التركيبات',
          'اختيار هندسة البرغi المخصصة',
          'تحسين المواد والإضافات',
          'استراتيجيات تعزيز العزم والإنتاج',
          'تحسينات كفاءة الطاقة',
          'استقرار العملية للتشتت والتوزيع المتسق',
        ],
        image: images.processConsultation,
      },
      {
        title: 'دعم الأعطال السريع',
        intro: 'التوقف يكلف المال. نتحرك بسرعة.',
        items: [
          'مساعدة تقنية عن بُعد فورية',
          'تدخل في الموقع عند الحاجة',
          'إرسال قطع غيار سريع',
          'تحليل الأعطال واستراتيجية تصحيحية',
        ],
        result: 'استعادة الإنتاج بسرعة ومنع التكرار.',
        image: images.rapidBreakdown,
      },
      {
        title: 'الإصلاحات وتجديد المكونات',
        intro: 'نستعيد الأداء ونطيل عمر المعدات من خلال إصلاحات دقيقة.',
        items: [
          'إعادة تأهيل البراغi والتصلb',
          'إعادة بطانة الأسطوانة',
          'إصلاح علبة التروس',
          'صيانة السخانات ولوحة الكهرباء',
          'تصحيح المحاذاة وإعادة المعايرة الميكانيكية',
        ],
        image: images.repairs,
      },
      {
        title: 'عقود الصيانة السنوية (AMC)',
        intro: 'الصيانة الوقائية تقلل الأعطال غير المplanned وت stabilizes الأداء على المدى الطويل.',
        items: [
          'فحوصات مجدولة',
          'مراقبة مكونات التآكل',
          'تزييت علبة التروس والتحقق من العزm',
          'معايرة نظام درجة الحرارة',
          'تقارير وتحليل الأداء',
        ],
        image: images.amc,
      },
      {
        title: 'فحص الآلة ومراجعة الأداء',
        intro: 'نجري مراجعات تقنية لإطلاق إمكانات الأداء الم hidden.',
        items: [
          'تحليل فجوة الكفاءة',
          'مراجعة استهلاك الطاقة',
          'تقييم الإنتاج مقابل السعة',
          'توصيات الترقية',
          'خارطة طريق تحسين قائمة على ROI',
        ],
        image: images.inspection,
      },
      {
        title: 'تعزيز الآلة وترقيات الإنتاج',
        intro: 'عند زيادة متطلبات الإنتاج، نُرقّي آلاتك الحالية.',
        items: [
          'ترقيات علبة تروس عالية العزm',
          'إعادة تصميم ملف البرغi المتقدm',
          'تحديث PLC والأتمتة',
          'تحسينات نظام التغذية',
          'دمج مضخة الذوبان',
          'مناطق تسخين إضافية',
        ],
        image: images.enhancement,
      },
      {
        title: 'استشارة القوى العاملة',
        intro: 'الآلات القوية تحتاج مشغلين مهرة.',
        items: [
          'توفير مشغلي بثق مهرة',
          'استشارة هندسة العمليات',
          'استشارات التوظيف التقني',
          'نشر قصير الأمد لمو personnel ذوي خبرة',
        ],
        image: images.manpower,
      },
    ],
  },
}

export { images }
