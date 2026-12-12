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
  desktopGallery?: string[];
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
  {
    id: 'intok-academy',
    slug: 'intok-academy',
    number: '02',
    title: 'INTOK Academy',
    titleAr: 'أكاديمية INTOK للتعليم والتأهيل الدولي',
    category: {
      en: 'EdTech & Academic Placement',
      ar: 'منصة تعليمية وتأهيل دولي',
    },
    color: '#D4AF37',
    logo: '',
    desktopImage: '/images/projects/intok-academy/desktop.jpg',
    mobileImages: ['/images/projects/intok-academy/mobile-1.jpg'],
    liveUrl: 'https://intok.online/ar',
    specs: {
      industry: {
        en: 'International Education, Languages & Study Abroad',
        ar: 'التعليم الدولي وتعلم اللغات والدراسة بالخارج',
      },
      services: {
        en: 'Bilingual Architecture, Custom UI/UX, Lead & Admission Funnel',
        ar: 'تصميم واجهات مخصص، منصة ثنائية اللغة، ومسار تسجيل القبول',
      },
      runsOn: {
        en: 'Responsive Bilingual Web Platform',
        ar: 'منصة ويب متجاوبة ثنائية اللغة',
      },
      languages: {
        en: 'Arabic & English',
        ar: 'العربية والإنجليزية',
      },
    },
    overview: {
      en: 'INTOK Academy required a high-trust multilingual portal to showcase accredited language courses, certified translation services, vocational training, and university placement across more than 10 European destinations. We engineered an interactive 4-track hero showcase, clear trust counters (1,200+ trained students, 100% file completion), instant eligibility checks, and seamless consultation booking.',
      ar: 'احتاجت أكاديمية INTOK إلى منصة رقمية تعكس الثقة والاحترافية لعرض برامج اللغات والترجمة المعتمدة، التدريب المهني، والتأهيل للدراسة في أكثر من 10 دول أوروبية. قمنا ببناء تجربة مستخدم متكاملة تضم بطاقة مسارات تفاعلية، مؤشرات إنجاز واضحة (+1,200 طالب ومتدرب و100% استكمال ملفات)، فحص قبول فوري، وحجز استشارات بسهولة.',
    },
    whatWeBuilt: {
      en: [
        'Interactive 4-tab hero module spanning Study Abroad Prep, Languages & Translation, Vocational Training, and Academic Services',
        'Dedicated admission eligibility checker (فحص قبولك) and consultation booking CTA in navigation and hero',
        'Verified credibility indicators highlighting European university partnerships and certified translation workflows',
        'Study-interest registration funnel and direct WhatsApp student support button',
        'Clean RTL mobile-first adaptation preserving clear typography, badges, and key statistics cards',
      ],
      ar: [
        'وحدة عرض تفاعلية رباعية التبويبات تغطي التأهيل للدراسة، اللغات والترجمة، التدريب المهني، والخدمات الأكاديمية',
        'مسار فحص القبول وحجز الاستشارات المباشر من الشريط العلوي والهيرو مع صفحة تسجيل الاهتمام بالدراسة',
        'إبراز الشراكات وبروتوكولات التعاون مع الجامعات الأوروبية وإجراءات تجهيز وترجمة الملفات المعتمدة',
        'تكامل مباشر مع واتساب للتواصل السريع مع مستشاري القبول الأكاديمي',
        'تكييف كامل لواجهة الموبايل بالاتجاه العربي RTL مع وضوح الأرقام القياسية وأزرار الإجراء',
      ],
    },
  },
  {
    id: 'regalest-store',
    slug: 'regalest-store',
    number: '03',
    title: 'Regalest Store',
    titleAr: 'متجر ريجاليست — Regalest Store',
    category: {
      en: 'Luxury E-Commerce & Collectibles',
      ar: 'تجارة إلكترونية فاخرة ومقتنيات',
    },
    color: '#D4AF37',
    logo: '',
    desktopImage: '/images/projects/regalest-store/desktop.jpg',
    mobileImages: ['/images/projects/regalest-store/mobile-1.jpg'],
    liveUrl: 'https://regalest.stackway.cloud/',
    specs: {
      industry: {
        en: 'Luxury Decor, 3D LED Wall Art & Collectibles',
        ar: 'الديكور الفاخر، اللوحات المضيئة والمقتنيات',
      },
      services: {
        en: 'Custom E-Commerce Storefront, Multi-Currency & Brand UI',
        ar: 'متجر إلكتروني مخصص، تعدد العملات وتصميم هوية فاخرة',
      },
      runsOn: {
        en: 'Responsive Desktop & Mobile Storefront',
        ar: 'منصة متجر متجاوبة للكمبيوتر والموبايل',
      },
      languages: {
        en: 'Arabic RTL & English',
        ar: 'العربية والإنجليزية',
      },
    },
    overview: {
      en: 'Regalest Store specializes in curated 3D LED-backlit automotive and anime wall art, luxury car-inspired timepieces, and royal gift bundles. We designed a gold-and-obsidian storefront highlighting precision LED craftsmanship, seamless AR/EN and USD currency switching, curated discount bundles, nationwide cash-on-delivery trust messaging, and rapid WhatsApp conversion.',
      ar: 'يتخصص متجر ريجاليست في تقديم اللوحات الجدارية ثلاثية الأبعاد المضيئة بتقنية LED للسيارات والأنمي، وساعات السيارات الفاخرة، والباقات الموفرة للهدايا. صممنا واجهة متجر بطابع ذهبي وأسود فخم مع دعم العربية والإنجليزية وتعدد العملات (USD)، ونظام شحن لكافة المحافظات مع الدفع عند الاستلام وطلب فوري عبر واتساب.',
    },
    whatWeBuilt: {
      en: [
        'Editorial luxury hero slider showcasing 2026 Royal Collectibles edition with direct WhatsApp order action',
        'Top promo announcement bar highlighting fast delivery and cash-on-delivery across all governorates',
        'Smart product search, wishlist, customer account portal, live cart totals, and multi-currency USD switcher',
        'Circular visual category carousel for 3D car frames, LED automotive art, illuminated anime art, and watches',
        'Mobile-optimized storefront with streamlined header actions and Featured Best-Sellers grid',
      ],
      ar: [
        'سلايدر رئيسي بطابع فاخر يعرض تشكيلة المقتنيات الملكية 2026 مع أزرار استكشاف التشكيلة والطلب عبر واتساب',
        'شريط تنبيهات علوي لإبراز العروض السريعة والشحن الموثوق لكل المحافظات مع الدفع عند الاستلام',
        'محرك بحث ذكي، قائمة مفضلة، حسابات عملاء، سلة مشتريات فورية، وتبديل اللغة والعملة (USD)',
        'شريط أقسام دائري بصري للوحات السيارات ثلاثية الأبعاد والمضيئة، لوحات الأنمي، وساعات السيارات',
        'تجربة موبايل سريعة التصفح مع هيدر مدمج وعرض مباشر لقسم الأكثر مبيعا',
      ],
    },
  },
  {
    id: 'stylab-pharma',
    slug: 'stylab-pharma',
    number: '04',
    title: 'Stylab Pharma',
    titleAr: 'ستاي لاب فارما — Stylab Pharma',
    category: {
      en: 'Healthcare & Pharmaceutical',
      ar: 'رعاية صحية وأدوية',
    },
    color: '#D4AF37',
    logo: '',
    desktopImage: '/images/projects/stylab-pharma/desktop-1.jpg',
    desktopGallery: ['/images/projects/stylab-pharma/desktop-2.jpg'],
    liveUrl: 'https://www.stylabeg.com/',
    specs: {
      industry: {
        en: 'Pharmaceuticals, Dietary Supplements & Cosmetics',
        ar: 'الأدوية والمكملات الغذائية ومستحضرات التجميل',
      },
      services: {
        en: 'Corporate Web Platform, Medical Product Catalog, Search & Filtering',
        ar: 'منصة شركة أدوية، كتالوج مستحضرات طبية، نظام بحث وفلترة',
      },
      runsOn: {
        en: 'Modern Web Application',
        ar: 'تطبيق ويب متكامل',
      },
      languages: {
        en: 'English',
        ar: 'الإنجليزية',
      },
    },
    overview: {
      en: 'Stylab Pharma is an Egyptian pharmaceutical enterprise offering dietary supplements and cosmetic healthcare solutions through specialized manufacturing partnerships. We built a high-clarity corporate portal and searchable product directory featuring category filters (All Products, Dietary Supplements, Cosmetics), instant product search, corporate quality highlights, and direct medical catalog navigation.',
      ar: 'تُعد ستاي لاب فارما شركة أدوية مصرية تقدم منتجات الرعاية الصحية والمكملات الغذائية ومستحضرات التجميل عبر شراكات تصنيع متخصصة. قمنا ببناء بوابة رقمية واضحة وكتالوج منتجات تفاعلي يدعم البحث الفوري والتصفية حسب القسم (المكملات الغذائية ومستحضرات التجميل) مع إبراز معايير الجودة والابتكار الدوائي.',
    },
    whatWeBuilt: {
      en: [
        'Dynamic corporate hero slider showcasing innovation across nutritional supplements and cosmetic care',
        'Live interactive catalog with keyword search and category dropdown across All Products, Dietary Supplements, and Cosmetics',
        'Structured medical packaging cards for formulas including Styzyme, Tuno-Gen, Tunomune, Prosta-Tune, Tima ORS, and Tima-Vit',
        'Dedicated corporate pillars highlighting Quality and Innovation standards alongside News, Events, Blog, and Contact pages',
      ],
      ar: [
        'سلايدر تعريفي للشركة يبرز الابتكار العلمي في قطاعات التغذية العلاجية والتجميل',
        'كتالوج منتجات تفاعلي يتيح البحث السريع والفلترة عبر المكملات الغذائية ومستحضرات التجميل',
        'عرض منظم للمستحضرات مثل Styzyme وTuno-Gen وTunomune وProsta-Tune وTima ORS ومجموعة Tima-Vit',
        'صفحات مؤسسية متكاملة لمعايير الجودة والابتكار والأخبار والفعاليات والمدونة ونموذج التواصل',
      ],
    },
  },
  {
    id: 'tower-top',
    slug: 'tower-top',
    number: '05',
    title: 'Tower Top',
    titleAr: 'تاور توب للإنشاءات والتشطيبات الفاخرة',
    category: {
      en: 'Construction & Luxury Finishing',
      ar: 'إنشاءات وتشطيبات فاخرة',
    },
    color: '#D4AF37',
    logo: '',
    desktopImage: '/images/projects/tower-top/desktop.jpg',
    mobileImages: ['/images/projects/tower-top/mobile-1.jpg'],
    liveUrl: 'https://towertop-eg.com/',
    specs: {
      industry: {
        en: 'Architectural Engineering, Construction & Luxury Finishing',
        ar: 'الإنشاءات الهندسية والتشطيبات المعمارية الفاخرة',
      },
      services: {
        en: 'Architectural Brand Experience, Editorial UI/UX, Responsive Development',
        ar: 'تصميم واجهات معمارية، تجربة مستخدم تحريرية، وتطوير متجاوب',
      },
      runsOn: {
        en: 'Responsive Desktop & Mobile Web',
        ar: 'منصة ويب متجاوبة للديسكتوب والموبايل',
      },
      languages: {
        en: 'English',
        ar: 'الإنجليزية',
      },
    },
    overview: {
      en: 'Tower Top delivers turnkey premium construction and luxury interior/exterior finishing. We crafted a quiet-luxury architectural showcase defined by atmospheric twilight property photography, refined serif headlines ("We Build The Details That Make The Difference"), and focused conversion CTAs inviting clients to explore completed works or consult the engineering team.',
      ar: 'تقدم شركة تاور توب خدمات الإنشاءات المتكاملة والتشطيبات الفاخرة للوحدات السكنية والمعمارية الراقية. صممنا تجربة ويب بطابع فخامة معمارية هادئة تجمع بين التصوير الليلي للواجهات والتايبوجرافي التحريري، مع أزرار واضحة لاستكشاف سابقة الأعمال وحجز استشارة هندسية متخصصة.',
    },
    whatWeBuilt: {
      en: [
        'Edge-to-edge architectural photography framing with balanced overlay legibility on desktop and mobile screens',
        'Editorial serif typographic hierarchy anchored around Tower Top precision finishing standards',
        'Dual action pathways directly in the viewport: Explore Our Work and Consult Our Experts',
        'Tailored mobile hero framing featuring full-width stacked CTAs and animated vertical scroll indicator',
      ],
      ar: [
        'توظيف التصوير المعماري الكامل للشاشة مع تباين مضبوط لوضوح النصوص على الكمبيوتر والموبايل',
        'تسلسل تايبوجرافي تحريري يعكس الدقة الهندسية والفخامة المعمارية في التشطيبات',
        'مسارا تفاعل مباشران في الواجهة الأولى: استكشاف الأعمال واستشارة الخبراء',
        'تصميم مخصص لشاشات الموبايل مع ترتيب الأزرار عموديا ومؤشر تمرير أنيق للأسفل',
      ],
    },
  },
  {
    id: 'altawhid-market',
    slug: 'altawhid-market',
    number: '06',
    title: 'Al-Tawhid Dairy & Supermarket',
    titleAr: 'ألبان وسوبرماركت التوحيد',
    category: {
      en: 'Grocery E-Commerce & Quick Commerce',
      ar: 'تجارة إلكترونية وسوبرماركت',
    },
    color: '#D4AF37',
    logo: '',
    desktopImage: '/images/projects/altawhid-market/desktop-1.jpg',
    desktopGallery: ['/images/projects/altawhid-market/desktop-2.jpg'],
    liveUrl: 'https://altawhid.stackway.cloud/',
    specs: {
      industry: {
        en: 'Supermarket, Fresh Farm Dairy & Household Essentials',
        ar: 'السوبرماركت والألبان الفلاحي والسلع الغذائية',
      },
      services: {
        en: 'Quick-Commerce Storefront, Multi-Branch Catalog, Promo & Order Tracking',
        ar: 'متجر تسوق سريع، كتالوج متعدد الأقسام، كوبونات وتتبع طلبات',
      },
      runsOn: {
        en: 'Full-Stack Web Storefront',
        ar: 'منصة تجارة إلكترونية متكاملة',
      },
      languages: {
        en: 'Arabic RTL',
        ar: 'العربية RTL',
      },
    },
    overview: {
      en: 'Al-Tawhid Dairy & Supermarket serves Al-Amreya, Mariout villages, and Alexandria across 4 branches with fresh farm dairy, meats, groceries, and household essentials. We built a high-velocity RTL storefront featuring same-day cold-chain delivery scheduling (8 AM to 2 AM), free delivery above 300 EGP, faceted sidebar catalog filters, TAWHEED10 opening voucher banners, InstaPay/Cash support, and instant WhatsApp ordering.',
      ar: 'تخدم سلسلة ألبان وسوبرماركت التوحيد مناطق العامرية وقرى مريوط والإسكندرية عبر 4 فروع متخصصة في الألبان الفلاحي واللحوم والبقالة والمنظفات. قمنا بتصميم وبناء متجر إلكتروني سريع يدعم التوصيل المبرد في نفس اليوم (من 8 صباحًا حتى 2 بعد منتصف الليل)، شحن مجاني فوق 300 ج.م، فلاتر جانبية ذكية بالأقسام والخصومات، كوبون خصم الافتتاح، الدفع كاش أو إنستاباي، وتتبع الطلبات.',
    },
    whatWeBuilt: {
      en: [
        'Same-day chilled-fleet hero showcase highlighting free delivery over 300 EGP and extended 8 AM–2 AM hours',
        'Promotional coupon ribbon (TAWHEED10 for 10% opening discount) and dedicated Weekly Offers Magazine navigation',
        'Faceted sidebar catalog browser with live search, per-category SKU counters, discount badges, wishlist, and add-to-cart actions',
        'Multi-branch pickup coverage, live order tracking portal, Cash & InstaPay payment modes, and floating WhatsApp express ordering',
      ],
      ar: [
        'واجهة رئيسية تبرز أسطول التوصيل المبرد والتسليم في نفس اليوم مع شحن مجاني للطلبات فوق 300 ج.م',
        'شريط كوبون خصم الافتتاح (TAWHEED10) وقسم مخصص لمجلة العروض الأسبوعية وتحديثات التخفيضات',
        'تصفية متقدمة للمنتجات بالبحث والاسم والأقسام وعدد المنتجات في كل تصنيف مع عرض نسبة الخصم وإضافة فورية للسلة',
        'صفحات فروعنا الـ 4 وتتبع الطلب، مع دعم الدفع كاش وإنستاباي وزر الطلب السريع عبر واتساب',
      ],
    },
  },
  {
    id: 'elgendy-edu',
    slug: 'elgendy-edu',
    number: '07',
    title: 'El-Gendy Educational Center Platform',
    titleAr: 'منصة ونظام سنتر الأستاذ محمد الغندي التعليمي',
    category: {
      en: 'EdTech ERP & Multi-Portal SaaS',
      ar: 'نظام تعليمي متكامل (ERP + بوابات)',
    },
    color: '#D4AF37',
    logo: '',
    desktopImage: '/images/projects/elgendy-edu/desktop-1.jpg',
    desktopGallery: [
      '/images/projects/elgendy-edu/desktop-2.jpg',
      '/images/projects/elgendy-edu/desktop-3.jpg',
    ],
    liveUrl: 'https://elgendy.stackway.cloud',
    specs: {
      industry: {
        en: 'Education Management, Tutoring Centers & E-Learning ERP',
        ar: 'إدارة المراكز التعليمية ومنصات التعليم الإلكتروني',
      },
      services: {
        en: 'Custom ERP Architecture, Multi-Portal UX, Attendance & Finance Engine',
        ar: 'نظام ERP تعليمي متكامل، بوابات متعددة، محرك حضور وحسابات',
      },
      runsOn: {
        en: 'Full-Stack Web ERP + Student/Parent Portals',
        ar: 'منظومة ويب متكاملة + بوابة الطالب وولي الأمر',
      },
      languages: {
        en: 'Arabic RTL',
        ar: 'العربية RTL',
      },
    },
    overview: {
      en: 'Built for Mr. Mohamed El-Gendy Educational Center, this all-in-one platform unifies an authoritative public enrollment website, dedicated Student and Parent Portals, and an expansive Arabic RTL Admin ERP Dashboard covering academic stages, QR attendance, online registration requests, exam banks, and complete center financial accounting.',
      ar: 'تم بناء هذه المنصة المتكاملة لسنتر الأستاذ محمد الغندي التعليمي لتجمع بين الموقع التعريفي واستمارة التقديم أونلاين، وبوابة الطالب وبوابة ولي الأمر، ولوحة تحكم إدارية ومالية شاملة تدير المراحل الدراسية والحضور بماسح QR وبنك الأسئلة وكافة التدفقات المالية للسنتر.',
    },
    whatWeBuilt: {
      en: [
        'Executive KPI & Quick-Action Dashboard tracking daily attendance, absences, online enrollment applications, revenue, and expenses',
        'Full Academic Operations suite: primary/prep/secondary stages CRUD, subjects, study groups, session logs, and interactive weekly timetable',
        'QR code student check-in scanner paired with Excel student roster import, automated exams, question bank, and honor roll analytics',
        'Complete Financial & Governance suite: student fee collection, payment ledgers, payroll disbursement, expense reports, RBAC permissions, and backups',
        'Public Teacher Showcase & Admission Portal featuring direct Student Portal, Parent Portal, and Admin Control login entry points',
      ],
      ar: [
        'لوحة تحكم رئيسية بمؤشرات أداء لحظية للحضور والغياب وطلبات التقديم أونلاين والمتحصلات والمصروفات مع اختصارات الوصول السريع',
        'إدارة أكاديمية متكاملة للمراحل الدراسية (ابتدائي، إعدادي، ثانوي) والمواد والمجموعات وسجل الحصص والجدول الأسبوعي التفاعلي',
        'ماسح QR لتسجيل حضور الطلاب فورياً، استيراد قوائم الطلاب من Excel، بنك الأسئلة، الامتحانات والنتائج، ولوحة الشرف والأوائل',
        'منظومة حسابات شاملة لقبض الرسوم وسجل المدفوعات وصرف الرواتب والتقارير المالية مع صلاحيات المستخدمين والنسخ الاحتياطي',
        'واجهة عامة تعريفية للأستاذ محمد الغندي مع استمارة تقديم إلكترونية ومداخل مخصصة لبوابة الطالب وولي الأمر ولوحة التحكم',
      ],
    },
  },
  {
    id: 'stackway-petroleum-erp',
    slug: 'stackway-petroleum-erp',
    number: '08',
    title: 'Contracting & Petroleum Services ERP',
    titleAr: 'نظام ERP للمقاولات والخدمات البترولية',
    category: {
      en: 'Enterprise ERP & Petroleum Operations',
      ar: 'نظام ERP للمقاولات والخدمات البترولية',
    },
    color: '#D4AF37',
    logo: '',
    desktopImage: '/images/projects/stackway-petroleum-erp/desktop.jpg',
    liveUrl: 'https://stackway.cloud/admin',
    specs: {
      industry: {
        en: 'Oilfield Services, Heavy Contracting & Enterprise Finance',
        ar: 'المقاولات والخدمات البترولية والإدارة المالية',
      },
      services: {
        en: 'Custom Enterprise ERP, Executive KPIs, Accounting & Fleet Management',
        ar: 'تصميم نظام ERP متكامل، لوحة مؤشرات تنفيذية، حسابات وأسطول',
      },
      runsOn: {
        en: 'Cloud Enterprise Admin Web Application',
        ar: 'منظومة ويب سحابية لإدارة الموارد',
      },
      languages: {
        en: 'Arabic RTL + Financial Numerals',
        ar: 'العربية RTL والأرقام المالية',
      },
    },
    overview: {
      en: 'Engineered for high-stakes contracting and petroleum services firms, this custom ERP centers on an Executive Owner Cockpit providing instant visibility over safe/bank liquidity, open site custodies, IPC (Interim Payment Certificate) receivables with retention guarantees, and fleet readiness—connected seamlessly to POS billing, procurement, breakdown intake, inventory, and double-entry financial ledgers.',
      ar: 'صُمم هذا النظام المخصص لشركات المقاولات والخدمات البترولية ليوفر لوحة مالك تنفيذية (Owner Cockpit) تمنح الإدارة رؤية لحظية للسيولة بالخزائن والبنوك، وإجمالي العهد الميدانية المفتوحة، ومستحقات المستخلصات (IPC) مع محتجز ضمان الأعمال، وحالة أسطول السيارات والمعدات—متصلة مباشرة بنقاط البيع والمشتريات والمخزون واستلام الأعطال ودليل الحسابات والتقارير المالية.',
    },
    whatWeBuilt: {
      en: [
        'Owner Cockpit dashboard displaying real-time safe/bank cash liquidity, field custodies overdue tracking (>30 days), IPC progress billing & retention guarantees, and fleet operational status',
        'One-click navigation tabs for Field Custody (العهد الميدانية), IPC Certificates (المستخلصات IPC), and Fleet & Equipment operations',
        'Department-grouped quick-access ERP launchers spanning Sales POS, Breakdown Intake, Cash Receipts, Purchase Invoices, and Inventory Control',
        'Complete financial governance suite: Chart of Accounts, Client/Supplier Account Statements, and Real-Time Cash Treasury Ledger',
      ],
      ar: [
        'لوحة المالك التنفيذية لعرض السيولة المتاحة (خزائن وبنوك)، العهد الميدانية ومتابعة التأخير لأكثر من 30 يومًا، مستحقات المستخلصات IPC ومحتجز الضمان، وأسطول السيارات والمعدات',
        'أزرار وصول رئيسية مدمجة للتنقل الفوري بين العهد الميدانية، المستخلصات IPC، وإدارة الأسطول والمعدات',
        'شبكة اختصارات مصنفة حسب الإدارة تشمل نقطة البيع، استلام الأعطال، استلام النقدية، فواتير المشتريات، وإدارة المنتجات والمخزون',
        'منظومة التقارير والحسابات الكاملة: دليل الحسابات، كشف الحساب التفصيلي، وكشف الخزينة اللحظي',
      ],
    },
  },
  {
    id: 'kunuz-real-estate',
    slug: 'kunuz-real-estate',
    number: '09',
    title: 'Kunuz Real Estate Development',
    titleAr: 'كنوز العقارية للتطوير العقاري والاستثمار',
    category: {
      en: 'Real Estate & PropTech',
      ar: 'تطوير عقاري واستثمار',
    },
    color: '#D4AF37',
    logo: '',
    desktopImage: '/images/projects/kunuz-real-estate/desktop-1.jpg',
    desktopGallery: [
      '/images/projects/kunuz-real-estate/desktop-2.jpg',
      '/images/projects/kunuz-real-estate/desktop-3.jpg',
    ],
    liveUrl: 'https://kunuz.stackway.cloud',
    specs: {
      industry: {
        en: 'Real Estate Development, Commercial & Administrative Malls',
        ar: 'التطوير العقاري والمراكز التجارية والإدارية',
      },
      services: {
        en: 'Bilingual PropTech Platform, Installment Calculator & Live Project Progress',
        ar: 'منصة تطوير عقاري ثنائية اللغة، حاسبة الأقساط ومتابعة موقع العمل',
      },
      runsOn: {
        en: 'Responsive Bilingual Web Application',
        ar: 'تطبيق ويب متجاوب ثنائي اللغة',
      },
      languages: {
        en: 'Arabic RTL & English',
        ar: 'العربية والإنجليزية',
      },
    },
    overview: {
      en: 'Kunuz Real Estate Development spearheads commercial and administrative urban expansion across Badr City with over 15 years of leadership under CEO Eng. Ashraf Abo Raya. We built a bilingual dark-luxury PropTech portal centered around Orbit Mall double-face commercial units, integrating an interactive Installment & Investment Calculator, unit reservation triggers, executive credibility sections, and a live on-site construction progress log.',
      ar: 'تقود شركة كنوز العقارية مشروعات التطوير العمراني والتجاري والإداري في مدينة بدر والمدن الجديدة بخبرة تتجاوز 15 عامًا تحت قيادة م/ أشرف أبوريا. قمنا بتصميم وتطوير منصة عقارية ثنائية اللغة تبرز مشروع أوربيت مول وأنظمة السداد المرنة (0% مقدم وتقسيط 6 سنوات بدون فوائد)، مدعومة بحاسبة أقساط تفاعلية، قسم الرؤية التنفيذية، وتوثيق حي لتقدم أعمال الخرسانات والبناء في الموقع.',
    },
    whatWeBuilt: {
      en: [
        'Editorial PropTech hero presenting Orbit Mall double-face commercial & administrative units with 0% down payment and 6-year 0% interest plans',
        'Interactive Installment & Investment Calculator (حاسبة الأقساط والاستثمار) alongside instant unit booking CTA (احجز وحدتك الآن)',
        'Leadership & Vision module featuring CEO statement card, 3D architectural showcases, specialized feasibility pillars, and 24/7 facility management',
        'WE BUILD FOR REAL live construction feed highlighting concrete works, brick masonry, and timeline execution progress on-site',
        'Full Arabic RTL and English toggle with dual floating WhatsApp and phone consultation channels',
      ],
      ar: [
        'واجهة رئيسية فاخرة لمشروع أوربيت مول بإطلالة مزدوجة مع خطط 0% مقدم وتقسيط 6 سنوات بدون فوائد',
        'حاسبة الأقساط والاستثمار التفاعلية مع أزرار حجز الوحدات المباشر وسهولة الانتقال بين أقسام المشروع',
        'قسم الرؤية الاستثمارية وكلمة المدير التنفيذي م/ أشرف أبوريا مع إبراز دراسات الجدوى والتصاميم ثلاثية الأبعاد وإدارة المرافق 24/7',
        'قسم متابعة موقع العمل (WE BUILD FOR REAL) لنقل صور حية لأعمال الخرسانات والبناء والالتزام بالجدول الزمني',
        'تبديل سلس بين العربية والإنجليزية مع أزرار اتصال وواتساب عائمة لخدمة المستثمرين',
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
