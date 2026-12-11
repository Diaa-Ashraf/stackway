// Detailed project showcase structure ready for Stackway's new client portfolio case studies

export interface ProjectShowcaseItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  titleAr: string;
  category: { en: string; ar: string };
  color: string;
  logo: string;
  desktopImage?: string;
  mobileImages?: string[];
  liveUrl?: string;
  specs: {
    industry: { en: string; ar: string };
    services: { en: string; ar: string };
    runsOn: { en: string; ar: string };
    languages: { en: string; ar: string };
  };
  overview: { en: string; ar: string };
  whatWeBuilt: { en: string[]; ar: string[] };
}

export const PROJECTS_SHOWCASE: ProjectShowcaseItem[] = [
  {
    id: 'horus-group',
    slug: 'horus-group',
    number: '01',
    title: 'Horus Group Finishing & Decor',
    titleAr: 'حورس جروب للتشطيبات والديكور',
    category: {
      en: 'E-Commerce & B2B Supply',
      ar: 'تجارة إلكترونية وتوريد مقاولات',
    },
    color: '#D4AF37',
    logo: '',
    desktopImage: '/images/projects/horus-group/desktop.jpg',
    mobileImages: [
      '/images/projects/horus-group/mobile-1.jpg',
      '/images/projects/horus-group/mobile-2.jpg',
    ],
    liveUrl: 'https://hourosgroup.online/',
    specs: {
      industry: {
        en: 'Building Materials, Paints & Interior Decor',
        ar: 'مواد البناء والدهانات والديكور الداخلي',
      },
      services: {
        en: 'UI/UX Design, E-Commerce Platform, B2B WhatsApp Funnel',
        ar: 'تصميم UI/UX، متجر إلكتروني متكامل، ومسار تسعير مقاولات',
      },
      runsOn: {
        en: 'Responsive Web + Mobile Storefront',
        ar: 'منصة ويب وموبايل متجاوبة بالكامل',
      },
      languages: {
        en: 'Arabic RTL Commerce Experience',
        ar: 'تجربة تجارة إلكترونية عربية RTL',
      },
    },
    overview: {
      en: 'Horus Group needed an authoritative digital storefront capable of serving both retail homeowners and high-volume contracting firms across Greater Cairo and Giza. We engineered a structured multi-department commerce experience featuring SCIB computer-tinted paints, Knauf ceiling systems, Futec decorative cornices, wood/marble wall panels, live shipment tracking, delivery-zone selection, and instant WhatsApp wholesale quotation.',
      ar: 'احتاجت مؤسسة حورس جروب إلى منصة رقمية احترافية تخدم عملاء التشطيب الأفراد وشركات المقاولات الكبرى في الجيزة والقاهرة. قمنا ببناء تجربة تسوق منظمة تشمل خلط دهانات SCIB بالكمبيوتر، أنظمة الأسقف من كناوف، كرانيش وبانوهات فيوتك، بدائل الخشب والرخام، مع تتبع فوري للشحنات، تحديد منطقة التوصيل، وطلب تسعير جملة مباشرة عبر واتساب.',
    },
    whatWeBuilt: {
      en: [
        'Department-filtered search bar with live category scoping across SCIB paints, gypsum board, Futec cornices, and tools',
        'Location selector (Hadayek Al-Ahram / Giza) paired with real-time order and shipment tracking',
        'Dual B2C cart checkout and direct B2B WhatsApp quotation funnel for engineers and contractors',
        'High-conversion hero slider showcasing Knauf ceiling systems and Futec polyurethane collections',
        'Responsive 2-column mobile grid and sticky WhatsApp order action engineered for on-site purchasing',
      ],
      ar: [
        'شريط بحث مفلتر حسب القسم يشمل دهانات SCIB، الجبسون بورد، كرانيش فيوتك، وأدوات التشطيب',
        'محدد ذكي لعنوان التوصيل (حدائق الأهرام - الجيزة) مع صفحة تتبع الطلبات والشحنات',
        'مسار مزدوج للشراء الفوري عبر السلة وطلب تسعير الجملة عبر واتساب للمهندسين والمقاولين',
        'سلايدر رئيسي يعرض أنظمة كناوف ومجموعات فيوتك المقاومة للماء والرطوبة بوضوح تام',
        'تصميم موبايل متجاوب بنظام شبكة ثنائية الأعمدة وزر طلب واتساب سريع للمشتريات الميدانية',
      ],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectShowcaseItem | undefined {
  return PROJECTS_SHOWCASE.find((p) => p.slug === slug);
}

export function getAdjacentProjects(
  slug: string
): { prev: ProjectShowcaseItem | null; next: ProjectShowcaseItem | null } {
  if (PROJECTS_SHOWCASE.length === 0) {
    return { prev: null, next: null };
  }
  const index = PROJECTS_SHOWCASE.findIndex((p) => p.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const nextIndex = (safeIndex + 1) % PROJECTS_SHOWCASE.length;
  const prevIndex = (safeIndex - 1 + PROJECTS_SHOWCASE.length) % PROJECTS_SHOWCASE.length;
  return {
    prev: PROJECTS_SHOWCASE[prevIndex],
    next: PROJECTS_SHOWCASE[nextIndex],
  };
}
