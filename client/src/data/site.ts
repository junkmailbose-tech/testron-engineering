export const routes = {
  home: '/',
  about: '/about',
  machines: '/custom-machinery',
  spares: '/spares',
  services: '/services',
  sparesServices: '/spares_services',
  contact: '/contact-us',
} as const

export type RouteKey = keyof typeof routes

export const navItems: { key: RouteKey; path: string }[] = [
  { key: 'home', path: routes.home },
  { key: 'about', path: routes.about },
  { key: 'machines', path: routes.machines },
  { key: 'sparesServices', path: routes.sparesServices },
  { key: 'contact', path: routes.contact },
]

export const footerLinks: { key: RouteKey; path: string }[] = [
  { key: 'about', path: routes.about },
  { key: 'machines', path: routes.machines },
  { key: 'spares', path: routes.spares },
  { key: 'services', path: routes.services },
  { key: 'contact', path: routes.contact },
]

export const navLabels = {
  en: {
    home: 'Home',
    about: 'About',
    machines: 'Machines',
    sparesServices: 'Spares & Services',
    spares: 'Spares',
    services: 'Services',
    contact: 'Contact Us',
  },
  ar: {
    home: 'الرئيسية',
    about: 'من نحن',
    machines: 'الآلات',
    sparesServices: 'قطع الغيار والخدمات',
    spares: 'قطع الغيار',
    services: 'الخدمات',
    contact: 'تواصل معنا',
  },
} as const

export const footerContent = {
  en: {
    tagline: 'Rooted in Values, Centered on You',
    locationLabel: 'We are at',
    location:
      'Amber Gem Tower One, CWS-2V-228017, 26th floor, Sheikh Khalifa Street, Rashideya 3, Ajman, United Arab Emirates.',
    quickLinks: 'Quick Links',
    emailLabel: 'email',
    email: 'enquiry@testronengineering.com',
    phoneLabel: 'Call or WhatsApp',
    phones: ['+91-95384 09062', '+971-52 148 6040', '+1-506 471 2650'],
    copyright: '© Copyright {{year}} | All Rights Reserved | Testron Engineering',
  },
  ar: {
    tagline: 'متجذرون في القيم، نركز عليك',
    locationLabel: 'موقعنا',
    location:
      'برج Amber Gem Tower One، CWS-2V-228017، الطابق 26، شارع الشيخ خليفة، راشدية 3، عجمان، الإمارات العربية المتحدة.',
    quickLinks: 'روابط سريعة',
    emailLabel: 'البريد الإلكتروني',
    email: 'enquiry@testronengineering.com',
    phoneLabel: 'اتصل أو واتساب',
    phones: ['+91-95384 09062', '+971-52 148 6040', '+1-506 471 2650'],
    copyright: '© حقوق النشر {{year}} | جميع الحقوق محفوظة | تسترون للهندسة',
  },
} as const

export const clientsSection = {
  en: { title: 'Our Clients' },
  ar: { title: 'عملاؤنا' },
} as const

export const contactFormLabels = {
  en: {
    name: 'Name *',
    phone: 'Phone Number *',
    email: 'E-mail *',
    city: 'City *',
    country: 'Select Country',
    address: 'Address *',
    subject: 'Subject',
    message: 'Message',
    submit: 'Send Message',
    sending: 'Sending...',
    success: 'Thank you for your message. It has been sent.',
    error: 'There was an error trying to send your message. Please try again later.',
  },
  ar: {
    name: 'الاسم *',
    phone: 'رقم الهاتف *',
    email: 'البريد الإلكتروني *',
    city: 'المدينة *',
    country: 'اختر الدولة',
    address: 'العنوان *',
    subject: 'الموضوع',
    message: 'الرسالة',
    submit: 'إرسال الرسالة',
    sending: 'جارٍ الإرسال...',
    success: 'شكراً لرسالتك. تم إرسالها بنجاح.',
    error: 'حدث خطأ أثناء إرسال رسالتك. يرجى المحاولة مرة أخرى لاحقاً.',
  },
} as const
