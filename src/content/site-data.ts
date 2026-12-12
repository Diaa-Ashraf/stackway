export interface ServiceItem {
  id: string;
  slug: string;
  code: string;
  number: string;
  group: 'technology' | 'infrastructure' | 'growth' | 'brand';
  groupName: { en: string; ar: string };
  title: { en: string; ar: string };
  subtitle: { en: string; ar: string };
  description: { en: string; ar: string };
  deliverables: { en: string[]; ar: string[] };
  iconType: string;
  popular?: boolean;
}

export interface ProjectItem {
  id: string;
  slug: string;
  number: string;
  title: { en: string; ar: string };
  subtitle: { en: string; ar: string };
  category: { en: string; ar: string };
  tags: { en: string[]; ar: string[] };
  summary: { en: string; ar: string };
  whatWeBuilt: { en: string[]; ar: string[] };
  stats: { label: { en: string; ar: string }; value: string }[];
  image: string;
  mobileImages?: string[];
  logo?: string;
  color?: string;
  liveUrl?: string;
}

export interface ProcessStage {
  step: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  output: { en: string; ar: string };
}

export interface TechItem {
  number: string;
  name: string;
  role: { en: string; ar: string };
  description: { en: string; ar: string };
}

export interface HostingPlan {
  id: string;
  name: { en: string; ar: string };
  tagline: { en: string; ar: string };
  popular?: boolean;
  priceEGP: number;
  priceUSD: number;
  specs: { en: string[]; ar: string[] };
}

export interface InsightArticle {
  slug: string;
  category: { en: string; ar: string };
  readTime: string;
  title: { en: string; ar: string };
  excerpt: { en: string; ar: string };
  date: string;
  content: { en: string; ar: string };
}

export interface SolutionItem {
  id: string;
  slug: string;
  number: string;
  title: { en: string; ar: string };
  subtitle: { en: string; ar: string };
  challenges: { en: string[]; ar: string[] };
  solutions: { en: string[]; ar: string[] };
  techStack: string[];
}

export const CLIENT_NAMES = [
  "Kid Zeal", "Golden Era General Trading", "Energyex", "Elfaleh Tours", 
  "Brandware", "Beta & Alpha for Trading", "Edge Heating", "Mumanta Construction", 
  "Laft Spa Beauty Center", "Learnuva", "Network Knowledge", "B.Connect", 
  "King Tut Industrial", "Shurfah Building Technologies", "AS Architecture Interiors", 
  "Aliaa Inc", "Molvoo", "DB Global Logistic", "Shifa Way", 
  "Eagles Economic Consultancy", "Alimomo Tours", "Aalaf", "Bayan Digital", 
  "Alraya", "Alferdaws", "Diyar Projects", "Tabsira", "Adhar", "Falcon Spice Co."
];

export const CLIENT_NAMES_AR = [
  "شركة كينج توت الصناعية", "شرفة لتكنولوجيا البناء", "ديار للاستثمار والتطوير",
  "بيان للحلول والأنظمة الرقمية", "النسر للاستشارات الاقتصادية", "شبكة المعرفة للبرمجيات",
  "الفالح للسياحة والخدمات", "مجموعة جولدن إيرا التجارية", "إينرجيكس للطاقة",
  "إيدج للتدفئة والتبريد", "مومانتا للمقاولات", "ليرنوفا للتعليم الرقمي",
  "بي كونيكت", "أيه إس للهندسة المعمارية", "دي بي جلوبال للخدمات اللوجستية",
  "الراية", "تبصرة", "شركة فالكون"
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "web",
    slug: "web-development",
    code: "WEB",
    number: "01",
    group: "technology",
    groupName: { en: "Technology", ar: "التكنولوجيا البرمجية" },
    title: { en: "Web Design & Development", ar: "تصميم وتطوير المواقع والمنصات" },
    subtitle: { 
      en: "Fast, search-ready websites and web platforms, engineered rather than assembled.", 
      ar: "مواقع ومنصات رقمية فائقة السرعة ومتوافقة مع محركات البحث، مبنية بهندسة برمجية متماسكة." 
    },
    description: {
      en: "We engineer performant Next.js, React, and bespoke web platforms designed for high conversion, rock-solid security, and seamless user experiences across all screen sizes.",
      ar: "نطور مواقع ومنصات ويب تفاعلية باستخدام أحدث المعايير البرمجية لضمان سرعة تحميل فائقة وتجربة مستخدم سلسة تحقق أعلى معدلات التحويل."
    },
    deliverables: {
      en: ["Custom Next.js & React architecture", "Fluid responsive UI & animations", "Core Web Vitals 95+ score", "Enterprise CMS integrations"],
      ar: ["بنية متطورة بنظام Next.js و React", "واجهات تفاعلية متجاوبة بدقة عالية", "معدل سرعة 95+ في مؤشرات أداء الويب", "ربط متكامل مع أنظمة إدارة المحتوى"]
    },
    iconType: "browser",
    popular: true,
  },
  {
    id: "app",
    slug: "mobile-development",
    code: "APP",
    number: "02",
    group: "technology",
    groupName: { en: "Technology", ar: "التكنولوجيا البرمجية" },
    title: { en: "Mobile Development", ar: "تطوير تطبيقات الهواتف الذكية" },
    subtitle: { 
      en: "Native-grade iOS & Android applications with flawless offline states and instant responses.", 
      ar: "تطبيقات جوال لأجهزة iOS و Android بأداء أصيل واستجابة فورية تدعم العمل بدون اتصال." 
    },
    description: {
      en: "Cross-platform and native mobile apps built with React Native and Flutter. We emphasize tactile interactions, biometric authentication, and cloud data synchronization.",
      ar: "نصمم ونبني تطبيقات الهواتف الذكية بمرونة تقنية عالية تدعم التزامن السحابي الفوري والأمان البيومتري."
    },
    deliverables: {
      en: ["iOS and Android production builds", "Push notifications engine", "App Store & Google Play compliance", "Offline-first data sync"],
      ar: ["إصدارات رسمية لمتاجر App Store و Google Play", "منظومة إشعارات فورية متقدمة", "أمان مالي وبيومتري مدمج", "تزامن سحابي فوري وسريع"]
    },
    iconType: "phone",
  },
  {
    id: "shop",
    slug: "ecommerce",
    code: "SHOP",
    number: "03",
    group: "technology",
    groupName: { en: "Technology", ar: "التكنولوجيا البرمجية" },
    title: { en: "E-Commerce", ar: "المتاجر الإلكترونية والتجارة الرقمية" },
    subtitle: { 
      en: "High-scale commerce architectures that maximize average order value and checkout speed.", 
      ar: "منصات تجارة إلكترونية سريعة مصممة لرفع قيمة الطلبات وتسريع عمليات الشراء والدفع." 
    },
    description: {
      en: "From custom headless storefronts to specialized checkout flows, we engineer frictionless shopping experiences with multi-currency support, payment gateways, and inventory syncing.",
      ar: "نبني متاجر إلكترونية متطورة تدعم تعدد العملات وبوابات الدفع المحلية والعالمية وإدارة المخزون بدقة تامة."
    },
    deliverables: {
      en: ["Frictionless 1-step checkout", "Payment gateways (Visa, Apple Pay, Mada, Fawry)", "Real-time inventory & ERP connection", "Conversion rate optimization"],
      ar: ["تجربة إتمام الشراء بخطوة واحدة", "ربط مع بوابات الدفع الإلكتروني المعتمدة", "مزامنة لحظية مع المخزون وأنظمة ERP", "تحسين مستمر لمعدل إتمام الشراء"]
    },
    iconType: "cart",
  },
  {
    id: "sys",
    slug: "software-development",
    code: "SYS",
    number: "04",
    group: "technology",
    groupName: { en: "Technology", ar: "التكنولوجيا البرمجية" },
    title: { en: "Custom Software & Systems", ar: "البرمجيات الخاصة والأنظمة السحابية" },
    subtitle: { 
      en: "Bespoke SaaS platforms, internal ERP engines, and automation systems tailored to your workflows.", 
      ar: "منصات SaaS خاصة، وأنظمة ERP داخلية، وحلول أتمتة برمجية مفصلة خصيصاً لاحتياجات أعمالك." 
    },
    description: {
      en: "Complex software shouldn't feel complicated. We craft tailored CRM, ERP, client portals, and multi-tenant SaaS applications built with secure, resilient architectures.",
      ar: "نبتكر أنظمة إدارة أعمال متكاملة ومنصات SaaS متعددة المشتركين وبوابات عملاء مخصصة وفق أعلى معايير الحماية والاستقرار."
    },
    deliverables: {
      en: ["Multi-tenant SaaS architecture", "Role-based access control (RBAC)", "Custom API integrations", "Comprehensive automated test suites"],
      ar: ["هيكلة SaaS متعددة المشتركين", "صلاحيات دقيقة وتشفير آمن للبيانات", "ربط برمجي مع الأنظمة الخارجية APIs", "اختبارات برمجية مؤتمتة"]
    },
    iconType: "nodes",
  },
  {
    id: "infra",
    slug: "cloud-hosting",
    code: "INFRA",
    number: "05",
    group: "infrastructure",
    groupName: { en: "Infrastructure & Digital Services", ar: "البنية التحتية والخدمات الرقمية" },
    title: { en: "Hosting & Infrastructure", ar: "الاستضافة السحابية والبنية التحتية" },
    subtitle: { 
      en: "Managed NVMe cloud servers, LiteSpeed optimization, and 99.9% uptime monitored around the clock.", 
      ar: "خوادم سحابية فائقة السرعة بأقراص NVMe وتقنية LiteSpeed مع مراقبة مدار الساعة وضمان تشغيل 99.9%." 
    },
    description: {
      en: "Host your digital assets on hardware optimized for real workload demands. Powered by CloudLinux account isolation, LiteSpeed Web Server, and proactive patch management.",
      ar: "استضافة مُدارة بالكامل تحمي بياناتك بعزل CloudLinux وتسرع استجابة صفحاتك بنظام LiteSpeed المعتمد عالمياً."
    },
    deliverables: {
      en: ["Enterprise NVMe SSD storage arrays", "LiteSpeed cache integration", "Automated daily offsite backups", "24/7 proactive infrastructure telemetry"],
      ar: ["أقراص تخزين NVMe فائقة السرعة", "تسريع فوري مع LiteSpeed Cache", "نسخ احتياطي يومي آمن ومستقل", "مراقبة مستمرة للأداء على مدار الساعة"]
    },
    iconType: "server",
  },
  {
    id: "dns",
    slug: "domains",
    code: "DNS",
    number: "06",
    group: "infrastructure",
    groupName: { en: "Infrastructure & Digital Services", ar: "البنية التحتية والخدمات الرقمية" },
    title: { en: "Domains & DNS", ar: "النطاقات وإدارة نظام DNS" },
    subtitle: { 
      en: "Enterprise domain registration, Anycast DNS routing, and proactive DNSSEC protection.", 
      ar: "تسجيل رسمي لنطاقات الأعمال، توجيه Anycast DNS العالمي، وحماية متقدمة ضد هجمات التزييف." 
    },
    description: {
      en: "Your domain is your brand's digital address. We manage global TLD registrations, DNS Anycast routing for sub-millisecond resolutions, and domain theft protection.",
      ar: "تسجيل وإدارة النطاقات العالمية والمحلية بدقة مع تسريع التوجيه وحماية الملكية وحماية الخصوصية."
    },
    deliverables: {
      en: ["Instant TLD registration and renewals", "Ultra-fast Anycast DNS network", "WHOIS privacy protection", "DNSSEC and SPF/DKIM automated records"],
      ar: ["تسجيل فوري لجميع امتدادات النطاقات", "شبكة توجيه DNS موزعة عالمياً", "حماية خصوصية بيانات المالك WHOIS", "ضبط سجلات الأمان SPF و DKIM"]
    },
    iconType: "globe",
  },
  {
    id: "mail",
    slug: "business-email",
    code: "MAIL",
    number: "07",
    group: "infrastructure",
    groupName: { en: "Infrastructure & Digital Services", ar: "البنية التحتية والخدمات الرقمية" },
    title: { en: "Business Email", ar: "البريد الإلكتروني للشركات والمؤسسات" },
    subtitle: { 
      en: "Professional mailbox setups with 100% inbox delivery, anti-spam filters, and mobile sync.", 
      ar: "بريد إلكتروني رسمي باسم شركتك يضمن وصول الرسائل إلى صندوق الوارد ومحمياً من الرسائل المزعجة." 
    },
    description: {
      en: "Empower your team with domain-branded email accounts protected by strict SPF, DKIM, and DMARC policies that prevent your messages from hitting spam filters.",
      ar: "حلول بريد إلكتروني موثوقة لأعضاء فريقك تدعم التوافق مع برامج Outlook وتطبيقات الهواتف الذكية مع حماية تامة ضد التجسس."
    },
    deliverables: {
      en: ["Domain branded emails (name@yourdomain.com)", "DMARC, DKIM & SPF inbox deliverability", "Enterprise spam & virus shield", "Cross-device webmail and IMAP/SMTP sync"],
      ar: ["بريد رسمي بنطاق شركتك", "تهيئة سجلات تسليم البريد لصندوق الوارد", "فلترة صارمة للفيروسات والسبام", "مزامنة فورية عبر أجهزة الموظفين"]
    },
    iconType: "mail",
  },
  {
    id: "sec",
    slug: "cybersecurity",
    code: "SEC",
    number: "08",
    group: "infrastructure",
    groupName: { en: "Infrastructure & Digital Services", ar: "البنية التحتية والخدمات الرقمية" },
    title: { en: "Cybersecurity", ar: "الأمن السيبراني وحماية المواقع" },
    subtitle: { 
      en: "Web Application Firewalls, automated malware scanners, and hardening for zero breaches.", 
      ar: "جدران حماية للتطبيقات (WAF)، وفحص دوري للبرمجيات الخبيثة، وتأمين وحماية ضد محاولات الاختراق." 
    },
    description: {
      en: "Security is non-negotiable. We implement multi-layered defenses including WAF, DDoS mitigation, real-time vulnerability checks, and automated SSL certificate management.",
      ar: "حلول حماية سيبرانية شاملة تحصن بنيتك الرقمية من الهجمات وهجمات حجب الخدمة DDoS وتسريب البيانات."
    },
    deliverables: {
      en: ["Web Application Firewall (WAF)", "Automated malware isolation & removal", "DDoS mitigation & rate limiting", "Security patch audits & hardening"],
      ar: ["جدار حماية ذكي WAF للتطبيقات", "فحص دوري وعزل للبرمجيات الخبيثة", "حماية متقدمة من هجمات DDoS", "تدقيق أمني دوري وسد الثغرات"]
    },
    iconType: "shield",
  },
  {
    id: "grow",
    slug: "digital-marketing",
    code: "GROW",
    number: "09",
    group: "growth",
    groupName: { en: "Growth", ar: "النمو والتسويق الرقمي" },
    title: { en: "Digital Marketing", ar: "التسويق الرقمي واستراتيجيات النمو" },
    subtitle: { 
      en: "Data-led omnichannel campaigns engineered to acquire, convert, and retain high-value customers.", 
      ar: "حملات تسويقية تعتمد على تحليل البيانات تهدف لجذب عملاء محتملين ورفع معدلات الولاء والمبيعات." 
    },
    description: {
      en: "Growth is a deliberate discipline. We blend audience segmentation, conversion funnel design, and creative messaging to drive measurable ROI across every digital touchpoint.",
      ar: "استراتيجيات تسويق موجهة بالأرقام والنتائج، تركز على مسار تحويل العميل من الوعي بالخدمة إلى إتمام الشراء المتكرر."
    },
    deliverables: {
      en: ["Omnichannel growth strategy", "Full-funnel attribution tracking", "Audience research & persona building", "Monthly ROI & unit economics reporting"],
      ar: ["استراتيجية نمو متكاملة عبر القنوات", "تتبع دقيق لمصادر العملاء والمبيعات", "دراسة سلوك الجمهور المستهدف", "تقارير أداء دورية توضح العائد الاستثماري"]
    },
    iconType: "trending",
  },
  {
    id: "ppc",
    slug: "ppc",
    code: "PPC",
    number: "10",
    group: "growth",
    groupName: { en: "Growth", ar: "النمو والتسويق الرقمي" },
    title: { en: "Google Ads & PPC", ar: "إعلانات جوجل والحملات المدفوعة" },
    subtitle: { 
      en: "High-intent search, display, and social ad campaigns optimized for maximum return on ad spend.", 
      ar: "حملات إعلانية دقيقة تستهدف العملاء الباحثين عن خدماتك لتحقيق أعلى عائد على الإنفاق الإعلاني (ROAS)." 
    },
    description: {
      en: "Stop burning ad budget on low-intent clicks. We engineer search campaigns targeting high-intent keywords with tight negative lists and continuous bid optimization.",
      ar: "إدارة متخصصة لحملات Google Ads وشبكات الإعلانات المدفوعة، تركز على الكلمات المفتاحية ذات نية الشراء العالية لخفض كلفة الاستحواذ."
    },
    deliverables: {
      en: ["Google Search & Performance Max ads", "Conversion tracking & server-side events", "Negative keyword harvesting", "A/B copy and landing page testing"],
      ar: ["إعلانات Google Search و Performance Max", "ربط أحداث التحويل وسيرفرات القياس بدقة", "فلترة الكلمات السلبية لتقليل الهدر المالي", "اختبارات A/B دورية للنصوص الإعلانية"]
    },
    iconType: "target",
  },
  {
    id: "seo",
    slug: "seo",
    code: "SEO",
    number: "11",
    group: "growth",
    groupName: { en: "Growth", ar: "النمو والتسويق الرقمي" },
    title: { en: "Search Engine Optimization (SEO)", ar: "تحسين محركات البحث وتصدر النتائج" },
    subtitle: { 
      en: "Technical SEO, topical authority architecture, and quality links that dominate Google page one.", 
      ar: "تهيئة تقنية متقدمة لموقعك، وبناء سلطة المحتوى، لتصدر نتائج البحث الأولى في جوجل بشكل مستدام." 
    },
    description: {
      en: "Organic search is the highest-value long-term distribution channel. We fix technical crawl errors, optimize schema markup, and build topical clusters that rank consistently.",
      ar: "نرفع ظهور موقعك بين المنافسين بمعالجة كافة الأخطاء البرمجية وإعداد مخطط البيانات الهيكلية Schema وتطوير محتوى يفضله محرك البحث."
    },
    deliverables: {
      en: ["Technical crawl & indexability audit", "Semantic content cluster strategy", "Schema & rich snippet implementation", "White-hat domain authority building"],
      ar: ["تدقيق تقني شامل لسرعة وفهرسة الصفحات", "خطة محتوى مبنية على الكلمات المفتاحية الأكثر ربحية", "تطبيق بيانات Schema للظهور المميز", "بناء روابط خارجية موثوقة ونظيفة"]
    },
    iconType: "search",
  },
  {
    id: "social",
    slug: "social-media",
    code: "SOCIAL",
    number: "12",
    group: "growth",
    groupName: { en: "Growth", ar: "النمو والتسويق الرقمي" },
    title: { en: "Social Media Management", ar: "إدارة منصات التواصل الاجتماعي" },
    subtitle: { 
      en: "Editorial calendars, distinctive motion visuals, and active community engagement.", 
      ar: "صناعة محتوى إبداعي وجذاب، وتصميمات تفاعلية، وبناء مجتمع مخلص لعلامتك التجارية." 
    },
    description: {
      en: "Build a brand people remember. We handle content ideation, striking visual design, motion snippets, and ongoing community interaction across LinkedIn, Instagram, and X.",
      ar: "إدارة احترافية لحسابات التواصل تترجم هوية شركتك إلى محتوى بصري وفيديوهات تفاعلية تعزز التفاعل وتجذب المتابعين المستهدفين."
    },
    deliverables: {
      en: ["Strategic monthly content calendars", "High-fidelity static and motion creatives", "Community moderation and DM handling", "Analytics on reach and engagement velocity"],
      ar: ["جدولة دورية للمحتوى التسويقي الهادف", "تصاميم ورسوم متحركة تعكس هوية الشركة", "إدارة التفاعل والرد على استفسارات الجمهور", "تقارير أداء دورية تقيس الوصول والتفاعل"]
    },
    iconType: "share",
  },
  {
    id: "brand",
    slug: "branding",
    code: "BRAND",
    number: "13",
    group: "brand",
    groupName: { en: "Brand", ar: "الهوية والتواصل البصري" },
    title: { en: "Branding & Identity", ar: "بناء وتصميم الهوية التجارية" },
    subtitle: { 
      en: "Enduring visual systems, typography rules, and complete identity guidelines.", 
      ar: "هويات بصرية متكاملة، ونظم طباعية متقنة، ودليل إرشادي شامل يضمن حضوراً مميزاً لشركتك." 
    },
    description: {
      en: "A great brand stands out instantly. We build thoughtful identity systems comprising logos, color palettes, custom typography pairings, iconography, and exhaustive brand books.",
      ar: "نصمم هويات بصرية أصيلة تخلد في ذاكرة عملائك، تشمل الشعارات، ودراسة درجات الألوان، والخطوط، ومطبوعات الشركات، والأصول الرقمية."
    },
    deliverables: {
      en: ["Primary & responsive logo marks", "Harmonious color palettes & type pairing", "Comprehensive Brand Guidelines PDF", "Digital & print asset ready exports"],
      ar: ["شعار رئيسي بنسخ مرنة لكافة الاستخدامات", "لوحة ألوان متناسقة واختيار مدروس للخطوط", "دليل إرشادي كامل للهوية التجارية Brandbook", "ملفات جاهزة للطباعة والتطبيقات الرقمية"]
    },
    iconType: "sparkles",
  },
  {
    id: "copy",
    slug: "copywriting",
    code: "COPY",
    number: "14",
    group: "brand",
    groupName: { en: "Brand", ar: "الهوية والتواصل البصري" },
    title: { en: "Marketing Copywriting", ar: "كتابة المحتوى التسويقي والإعلاني" },
    subtitle: { 
      en: "Persuasive landing page copy, value propositions, and messaging that turns visitors into buyers.", 
      ar: "نصوص تسويقية مقنعة وصفحات هبوط مصممة بأساليب سيكولوجية تحول الزائر إلى عميل فعلي." 
    },
    description: {
      en: "Words do the selling. We craft crisp, clear, jargon-free copy for websites, pitch decks, and ad campaigns that clearly states your value proposition and eliminates hesitation.",
      ar: "كلمات واضحة تبرز قيمة ما تقدمه وتبدد تردد المشتري. نكتب نصوص صفحات الهبوط، وحملات البريد، والإعلانات بأسلوب إقناعي مباشر."
    },
    deliverables: {
      en: ["High-converting landing page copy", "Product messaging & value propositions", "Email onboarding & nurturing sequences", "Microcopy and UX call-to-actions"],
      ar: ["نصوص صفحات هبوط تحقق أعلى تحويل", "صياغة المزايا التنافسية للخدمات والمنتجات", "سلاسل رسائل البريد الإلكتروني الترحيبية", "نصوص الأزرار والتوجيه الداخلي UX Copy"]
    },
    iconType: "file-text",
  },
  {
    id: "keys",
    slug: "digital-products",
    code: "KEYS",
    number: "15",
    group: "brand",
    groupName: { en: "Brand", ar: "الهوية والتواصل البصري" },
    title: { en: "Licenses & Digital Products", ar: "التراخيص والمنتجات الرقمية" },
    subtitle: { 
      en: "Authentic software licensing, server control panel keys, and enterprise digital solutions.", 
      ar: "تراخيص برمجية أصلية، ومفاتيح لوحات التحكم بالخوادم، وحلول رقمية معتمدة للشركات." 
    },
    description: {
      en: "We supply official licenses for cPanel, CloudLinux, LiteSpeed, WHMCS, SSL certificates, and enterprise tools with instant provisioning and local currency billing.",
      ar: "نوفر تراخيص أصلية لكافة برمجيات إدارة الخوادم مثل cPanel و CloudLinux و LiteSpeed وتراخيص الأمان بأسعار تنافسية وسرعة تفعيل فورية."
    },
    deliverables: {
      en: ["Official cPanel & WHM server licenses", "LiteSpeed Web Server licenses", "CloudLinux OS enterprise keys", "Commercial Wildcard & EV SSLs"],
      ar: ["تراخيص رسمية لـ cPanel و WHM", "تراخيص خوادم الويب LiteSpeed", "مفاتيح أنظمة CloudLinux OS المعتمدة", "شهادات أمان SSL تجارية موثوقة"]
    },
    iconType: "key",
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'horus-group',
    slug: 'horus-group',
    number: '01',
    title: {
      en: 'Horus Group Finishing & Decor',
      ar: 'حورس جروب للتشطيبات والديكور',
    },
    subtitle: {
      en: 'Omnichannel E-Commerce & B2B Finishing Materials Supply Platform',
      ar: 'منصة تجارة إلكترونية وتوريد خامات التشطيب والديكور للعملاء والمقاولين',
    },
    category: {
      en: 'E-Commerce / Finishing & Decor',
      ar: 'تجارة إلكترونية / تشطيبات وديكور',
    },
    tags: {
      en: ['E-Commerce', 'B2B Supply', 'WhatsApp Checkout', 'RTL Arabic'],
      ar: ['متجر إلكتروني', 'توريد مقاولات', 'طلب عبر واتساب', 'عربي RTL'],
    },
    summary: {
      en: 'Full digital commerce platform for Horus Group (Authorized SCIB Paints & Knauf/Futec distributor in Egypt), engineered with smart category search, delivery-zone pricing, direct WhatsApp B2B contracting quotes, and real-time shipment tracking.',
      ar: 'منصة تجارة إلكترونية متكاملة لمؤسسة حورس جروب (الموزع المعتمد لدهانات SCIB وخامات كناوف وفيوتك)، مصممة ببحث ذكي عبر الأقسام، تحديد نطاق التوصيل، تسعير جملة مباشر للمقاولين عبر واتساب، وتتبع فوري للشحنات.',
    },
    whatWeBuilt: {
      en: [
        'Department-scoped storefront covering SCIB paints, Knauf gypsum board, Futec cornices, wood/marble alternatives, and contracting tools',
        'Location-aware delivery zone selector and live shipment/order tracking workflow',
        'Direct WhatsApp B2B quotation and express order flow tailored for engineers and contractors',
        'Responsive desktop and mobile catalog architecture with Arabic RTL precision and conversion CTAs',
      ],
      ar: [
        'واجهة متجر مقسمة حسب التخصص تشمل دهانات SCIB، جبسون بورد كناوف، كرانيش فيوتك، بدائل الخشب والرخام، ومستلزمات البناء',
        'محدد ذكي لنطاق التوصيل مع نظام متكامل لتتبع الطلبات والشحنات لحظيا',
        'مسار تسعير جملة وطلب مباشر عبر واتساب مصمم خصيصا للمهندسين وشركات المقاولات',
        'تصميم متجاوب بالكامل للكمبيوتر والموبايل بواجهة عربية RTL دقيقة وسريعة التحويل',
      ],
    },
    stats: [
      {
        label: { en: 'Core Catalog Divisions', ar: 'أقسام المتجر الرئيسية' },
        value: '5+',
      },
      {
        label: { en: 'Channel Modes', ar: 'قنوات البيع' },
        value: 'B2C + B2B',
      },
      {
        label: { en: 'Express Quote Flow', ar: 'تسعير المقاولات' },
        value: 'WhatsApp',
      },
    ],
    image: '/images/projects/horus-group/desktop.jpg',
    mobileImages: [
      '/images/projects/horus-group/mobile-1.jpg',
      '/images/projects/horus-group/mobile-2.jpg',
    ],
    color: '#D4AF37',
    liveUrl: 'https://hourosgroup.online/',
  },
  {
    id: 'intok-academy',
    slug: 'intok-academy',
    number: '02',
    title: {
      en: 'INTOK Academy',
      ar: 'أكاديمية INTOK للتعليم والتأهيل الدولي',
    },
    subtitle: {
      en: 'European Study Abroad, Languages, Certified Translation & Vocational Training Platform',
      ar: 'منصة الدراسة في أوروبا، تعلم اللغات، الترجمة المعتمدة والتدريب المهني',
    },
    category: {
      en: 'EdTech / Academic Placement',
      ar: 'منصة تعليمية وتأهيل دولي',
    },
    tags: {
      en: ['EdTech', 'Study Abroad', 'Bilingual AR/EN', 'Admission Funnel'],
      ar: ['منصة تعليمية', 'الدراسة بأوروبا', 'ثنائي اللغة', 'فحص القبول'],
    },
    summary: {
      en: 'Comprehensive bilingual platform for INTOK Academy connecting students with 10+ European study destinations, certified translation, language programs, vocational tracks, admission eligibility checks, and end-to-end file preparation.',
      ar: 'منصة تعليمية شاملة لأكاديمية INTOK تربط الطلاب بأكثر من 10 وجهات دراسية أوروبية، مع برامج تعلم اللغات، الترجمة المعتمدة، التأهيل المهني، فحص القبول الفوري، وتجهيز ملفات التقديم بنسبة اكتمال 100%.',
    },
    whatWeBuilt: {
      en: [
        'Interactive 4-track academic & vocational showcase covering Study Prep, Languages & Translation, Career Training, and Academic Services',
        'Admission eligibility checker (فحص قبولك) paired with direct consultation booking and study-interest registration forms',
        'Partner network & document readiness workflow tracking over 1,200 qualified students across 10+ European countries',
        'Bilingual Arabic/English interface with quick WhatsApp inquiry integration across desktop and mobile viewports',
      ],
      ar: [
        'بطاقة مسارات تفاعلية تغطي التأهيل للدراسة، اللغات والترجمة المعتمدة، التدريب المهني، والخدمات الأكاديمية',
        'نظام فحص القبول وحجز الاستشارات ونموذج تسجيل الاهتمام بالدراسة في الجامعات الأوروبية',
        'لوحة مؤشرات توثق تأهيل أكثر من 1,200 طالب عبر أكثر من 10 وجهات أوروبية بنسبة تجهيز ملفات 100%',
        'واجهة عربية وإنجليزية متجاوبة بالكامل مع ربط فوري بواتساب لمتابعة ملفات الطلاب على الكمبيوتر والموبايل',
      ],
    },
    stats: [
      {
        label: { en: 'European Destinations', ar: 'وجهات دراسية أوروبية' },
        value: '10+',
      },
      {
        label: { en: 'Qualified Students', ar: 'طالب ومتدرب مؤهل' },
        value: '1,200+',
      },
      {
        label: { en: 'File Preparation', ar: 'استكمال الملفات' },
        value: '100%',
      },
    ],
    image: '/images/projects/intok-academy/desktop.jpg',
    mobileImages: ['/images/projects/intok-academy/mobile-1.jpg'],
    color: '#D4AF37',
    liveUrl: 'https://intok.online/ar',
  },
  {
    id: 'regalest-store',
    slug: 'regalest-store',
    number: '03',
    title: {
      en: 'Regalest Store',
      ar: 'متجر ريجاليست — Regalest Store',
    },
    subtitle: {
      en: 'Luxury Automotive & Anime LED Wall Art, Gifts & Collectibles E-Commerce',
      ar: 'متجر إلكتروني فاخر للوحات السيارات ثلاثية الأبعاد، لوحات الأنمي المضيئة والهدايا الملكية',
    },
    category: {
      en: 'Luxury E-Commerce / Collectibles',
      ar: 'تجارة إلكترونية فاخرة ومقتنيات',
    },
    tags: {
      en: ['E-Commerce', 'Multi-Currency', 'Bilingual AR/EN', 'COD & WhatsApp'],
      ar: ['متجر فاخر', 'متعدد العملات', 'ثنائي اللغة', 'دفع عند الاستلام'],
    },
    summary: {
      en: 'Bespoke luxury e-commerce storefront for Regalest Store specializing in LED-illuminated 3D automotive and anime wall frames, luxury watches, savings bundles, bilingual AR/EN shopping, multi-currency checkout, and instant WhatsApp ordering.',
      ar: 'متجر إلكتروني فاخر لعلامة Regalest Store متخصص في لوحات السيارات ثلاثية الأبعاد المضيئة بتقنية LED، لوحات الأنمي، ساعات السيارات، والباقات الموفرة، بتجربة ثنائية اللغة، تعدد العملات، الدفع عند الاستلام، والطلب الفوري عبر واتساب.',
    },
    whatWeBuilt: {
      en: [
        'Department-indexed storefront for 3D LED automotive frames, illuminated anime art, royal gift collections, and automotive watches',
        'Interactive hero slider with dual conversion actions: Collection Explorer and instant WhatsApp direct order',
        'Multi-currency pricing toggle (USD switcher), Arabic/English language switch, wishlist, customer accounts, and live cart',
        'Nationwide cash-on-delivery shipping banners paired with an interactive circular category carousel on desktop and mobile',
      ],
      ar: [
        'واجهة متجر مقسمة تشمل لوحات السيارات ثلاثية الأبعاد، لوحات الأنمي المضيئة، ساعات السيارات، والباقات الموفرة',
        'سلايدر عرض رئيسي بمساري تحويل مباشرين: استكشاف التشكيلة أو الطلب الفوري عبر واتساب',
        'تبديل اللغة العربية والإنجليزية وتعدد العملات مع قائمة المفضلة، حسابات العملاء، وسلة التسوق اللحظية',
        'تغطية شحن لكل المحافظات مع الدفع عند الاستلام وشريط أقسام دائري تفاعلي متجاوب للموبايل والديسكتوب',
      ],
    },
    stats: [
      {
        label: { en: 'Curated Divisions', ar: 'أقسام المقتنيات' },
        value: '6+',
      },
      {
        label: { en: 'Storefront Languages', ar: 'لغات المتجر' },
        value: 'AR + EN',
      },
      {
        label: { en: 'Direct Checkout', ar: 'مسارات الطلب' },
        value: 'COD + WA',
      },
    ],
    image: '/images/projects/regalest-store/desktop.jpg',
    mobileImages: ['/images/projects/regalest-store/mobile-1.jpg'],
    color: '#D4AF37',
    liveUrl: 'https://regalest.stackway.cloud/',
  },
  {
    id: 'stylab-pharma',
    slug: 'stylab-pharma',
    number: '04',
    title: {
      en: 'Stylab Pharma',
      ar: 'ستاي لاب فارما — Stylab Pharma',
    },
    subtitle: {
      en: 'Egyptian Pharmaceutical, Dietary Supplements & Cosmetics Corporate Portal',
      ar: 'البوابة الرقمية والكتالوج الطبي لشركة ستاي لاب فارما للأدوية والمكملات الغذائية',
    },
    category: {
      en: 'Healthcare / Pharmaceutical',
      ar: 'رعاية صحية وأدوية',
    },
    tags: {
      en: ['Pharmaceutical', 'Product Catalog', 'Search & Filter', 'Corporate Portal'],
      ar: ['شركة أدوية', 'كتالوج منتجات', 'بحث وفلترة', 'بوابة مؤسسية'],
    },
    summary: {
      en: 'Corporate digital portal and searchable medical product catalog for Stylab Pharma, showcasing dietary supplements and skincare/cosmetics lines developed through specialized pharmaceutical manufacturing partnerships.',
      ar: 'بوابة مؤسسية متكاملة وكتالوج منتجات طبية قابل للبحث لشركة ستاي لاب فارما المصرية، لعرض المكملات الغذائية ومستحضرات التجميل المصنعة وفق أعلى معايير الجودة والابتكار.',
    },
    whatWeBuilt: {
      en: [
        'Modern pharmaceutical hero experience highlighting scientific innovation across nutrition and beauty divisions',
        'Live searchable and category-filterable product catalog (All Products, Dietary Supplements, Cosmetics)',
        'Structured medical product cards for formulas including Styzyme, Tuno-Gen, Tunomune, Prosta-Tune, Tima ORS, and Tima-Vit',
        'Dedicated corporate sections for Company Commitment, News & Events, Blog articles, and Contact portal',
      ],
      ar: [
        'واجهة رئيسية حديثة تعكس الهوية الدوائية والابتكار العلمي عبر قطاعات التغذية والتجميل',
        'كتالوج منتجات تفاعلي مع بحث فوري وفلترة حسب القسم (جميع المنتجات، المكملات الغذائية، مستحضرات التجميل)',
        'بطاقات عرض تفصيلية للمستحضرات الطبية مثل Styzyme وTuno-Gen وTunomune وProsta-Tune وTima ORS وTima-Vit',
        'أقسام مؤسسية متكاملة للتعريف بالشركة ومعايير الجودة والأخبار والفعاليات والمدونة والتواصل',
      ],
    },
    stats: [
      {
        label: { en: 'Core Divisions', ar: 'الأقسام الرئيسية' },
        value: '2+',
      },
      {
        label: { en: 'Featured Formulas', ar: 'مستحضرات طبية' },
        value: '10+',
      },
      {
        label: { en: 'Catalog Discovery', ar: 'تصفح المنتجات' },
        value: 'Live Filter',
      },
    ],
    image: '/images/projects/stylab-pharma/desktop-1.jpg',
    color: '#D4AF37',
    liveUrl: 'https://www.stylabeg.com/',
  },
  {
    id: 'tower-top',
    slug: 'tower-top',
    number: '05',
    title: {
      en: 'Tower Top',
      ar: 'تاور توب للإنشاءات والتشطيبات الفاخرة',
    },
    subtitle: {
      en: 'Premium Construction, Architectural Engineering & Luxury Finishing Showcase',
      ar: 'منصة عرض أعمال للإنشاءات المعمارية والتشطيبات الفاخرة بأعلى معايير الدقة',
    },
    category: {
      en: 'Construction / Luxury Finishing',
      ar: 'إنشاءات وتشطيبات فاخرة',
    },
    tags: {
      en: ['Architecture', 'Luxury Finishing', 'Editorial Web', 'Responsive'],
      ar: ['هندسة معمارية', 'تشطيبات فاخرة', 'تصميم تحريري', 'متجاوب'],
    },
    summary: {
      en: 'Editorial luxury web presence for Tower Top Construction & Finishing, pairing dramatic twilight architectural visuals and bespoke serif typography with streamlined project exploration and expert consultation flows.',
      ar: 'منصة رقمية بطابع معماري فاخر لشركة تاور توب للإنشاءات والتشطيبات، تجمع بين التصوير المعماري عالي الجودة والتايبوجرافي التحريري مع مسارات واضحة لاستكشاف الأعمال وحجز استشارة هندسية.',
    },
    whatWeBuilt: {
      en: [
        'Full-bleed architectural hero highlighting precision craftsmanship ("We Build The Details That Make The Difference")',
        'Dual conversion CTAs guiding visitors directly to Featured Projects exploration or Expert Engineering Consultation',
        'Custom responsive portrait layout on mobile devices with clear typography hierarchy and smooth scroll indicator',
        'Cohesive luxury brand atmosphere calibrated for high-end residential and commercial finishing clients',
      ],
      ar: [
        'واجهة هيرو معمارية كاملة الشاشة تبرز جودة التنفيذ والتفاصيل الدقيقة في المشاريع الفاخرة',
        'مسارا تحويل رئيسيان لاستكشاف سابقة الأعمال أو حجز استشارة مع فريق الخبراء الهندسيين',
        'تكييف مخصص لنسخة الموبايل مع الحفاظ على توازن النصوص التحريرية ووضوح أزرار الإجراء ومؤشر التمرير',
        'هوية بصرية هادئة ومتماسكة تعكس مستوى مشاريع السكن الفاخر والتشطيبات المعمارية المتكاملة',
      ],
    },
    stats: [
      {
        label: { en: 'Delivery Scope', ar: 'نطاق التنفيذ' },
        value: 'Turnkey',
      },
      {
        label: { en: 'Design Direction', ar: 'الطابع البصري' },
        value: 'Editorial',
      },
      {
        label: { en: 'Viewport Adaptation', ar: 'التجاوب' },
        value: '100% Mobile',
      },
    ],
    image: '/images/projects/tower-top/desktop.jpg',
    mobileImages: ['/images/projects/tower-top/mobile-1.jpg'],
    color: '#D4AF37',
    liveUrl: 'https://towertop-eg.com/',
  },
  {
    id: 'altawhid-market',
    slug: 'altawhid-market',
    number: '06',
    title: {
      en: 'Al-Tawhid Dairy & Supermarket',
      ar: 'ألبان وسوبرماركت التوحيد',
    },
    subtitle: {
      en: 'Multi-Branch Grocery, Fresh Farm Dairy & Same-Day Chilled Delivery E-Commerce',
      ar: 'متجر إلكتروني متعدد الفروع للألبان الطازجة والبقالة مع توصيل مبرد في نفس اليوم',
    },
    category: {
      en: 'Grocery E-Commerce / Quick Commerce',
      ar: 'تجارة إلكترونية وسوبرماركت',
    },
    tags: {
      en: ['Grocery E-Commerce', 'Multi-Branch', 'InstaPay & COD', 'Promo Flyers'],
      ar: ['سوبرماركت أونلاين', '4 فروع', 'إنستاباي وكاش', 'مجلة عروض'],
    },
    summary: {
      en: 'Full Arabic quick-commerce grocery & farm-dairy platform serving 4 branches across Al-Amreya and Alexandria with same-day chilled delivery (free over 300 EGP), faceted sidebar filtering, coupon banners (TAWHEED10), weekly promo flyers, live order tracking, and Cash/InstaPay checkout.',
      ar: 'منصة تسوق سريع وتجارة إلكترونية شاملة لألبان وسوبرماركت التوحيد عبر 4 فروع في العامرية والإسكندرية، تضم توصيلًا مبردًا في نفس اليوم، مجلة عروض أسبوعية، كوبون خصم الافتتاح، تصفية ذكية للمنتجات حسب القسم والسعر، دفع كاش أو إنستاباي، وتتبع لحظي للطلبات.',
    },
    whatWeBuilt: {
      en: [
        'Same-day chilled delivery storefront operating 8:00 AM to 2:00 AM with free shipping threshold over 300 EGP',
        'Faceted sidebar product filter with instant search, department counts (fresh dairy, cheeses, farm ghee, groceries, canned goods, household care), and offers-only toggles',
        'Promo ribbon with instant copy/apply voucher (TAWHEED10) alongside a dedicated Weekly Offers Magazine section',
        'Multi-branch support banner highlighting 4 pickup/dispatch branches plus Cash, InstaPay, wishlist, and direct WhatsApp ordering',
      ],
      ar: [
        'واجهة متجر للتوصيل المبرد في نفس اليوم (من 8 صباحًا حتى 2 بعد منتصف الليل) مع شحن مجاني للطلبات فوق 300 ج.م',
        'شريط تصفية جانبي متقدم يشمل البحث بالاسم، عدد المنتجات بكل قسم (الألبان، الأجبان، السمن البلدي، البقالة، المنظفات)، وفلتر العروض فقط',
        'شريط كوبون خصم الافتتاح (TAWHEED10) مع مجلة العروض الأسبوعية وعلامات نسبة الخصم المباشرة على المنتجات',
        'دعم 4 فروع بالعامرية مع خيارات الدفع كاش أو إنستاباي، تتبع الطلب، قائمة المفضلة، والطلب المباشر عبر واتساب',
      ],
    },
    stats: [
      {
        label: { en: 'Active Branches', ar: 'فروع التغطية' },
        value: '4',
      },
      {
        label: { en: 'Chilled Delivery', ar: 'التوصيل اليومي' },
        value: '8AM-2AM',
      },
      {
        label: { en: 'Payment Options', ar: 'طرق الدفع' },
        value: 'Cash + InstaPay',
      },
    ],
    image: '/images/projects/altawhid-market/desktop-1.jpg',
    color: '#D4AF37',
    liveUrl: 'https://altawhid.stackway.cloud/',
  },
  {
    id: 'elgendy-edu',
    slug: 'elgendy-edu',
    number: '07',
    title: {
      en: 'El-Gendy Educational Center Platform',
      ar: 'منصة ونظام سنتر الأستاذ محمد الغندي التعليمي',
    },
    subtitle: {
      en: 'Complete Educational Center ERP, QR Attendance, Financial Ledger & Student/Parent Portals',
      ar: 'نظام إدارة متكامل للسناتر التعليمية يشمل بوابة الطالب وولي الأمر والحضور بـ QR والحسابات',
    },
    category: {
      en: 'EdTech ERP / Multi-Portal SaaS',
      ar: 'نظام تعليمي متكامل (ERP + بوابات)',
    },
    tags: {
      en: ['EdTech ERP', 'QR Attendance', 'Student & Parent Portals', 'Financial Ledger'],
      ar: ['نظام تعليمي ERP', 'حضور بـ QR', 'بوابة الطالب وولي الأمر', 'إدارة مالية'],
    },
    summary: {
      en: 'End-to-end educational center management platform combining a public showcase site, Student Portal, Parent Portal, and full Arabic RTL Admin Control Panel with QR attendance scanning, Excel bulk import, exam & question bank engines, and payroll/fee accounting.',
      ar: 'منصة رقمية متكاملة لإدارة السناتر التعليمية تجمع بين الموقع التعريفي وبوابة الطالب وبوابة ولي الأمر ولوحة تحكم إدارية شاملة تدعم تسجيل الحضور بماسح QR، استيراد الطلاب بملفات Excel، بنك الأسئلة والامتحانات، وإدارة الرسوم والرواتب.',
    },
    whatWeBuilt: {
      en: [
        'Multi-role portal ecosystem spanning Public Teacher Bio Site, Student Portal, Parent Portal, and Admin ERP Dashboard',
        'Academic management module covering educational stages (primary, prep, secondary), subjects, groups, online applications, and interactive weekly schedules',
        'QR code student attendance scanner, automated parent absence alerts, Excel bulk student import, question bank, exams, and honor roll analytics',
        'Integrated financial ledger covering student fee collection, payment history, staff payroll/salary disbursement, expense tracking, RBAC permissions, and backups',
      ],
      ar: [
        'منظومة بوابات متعددة تضم الموقع التعريفي للأستاذ، بوابة الطالب، بوابة ولي الأمر، ولوحة الإدارة والتحكم الكاملة',
        'إدارة أكاديمية متكاملة تشمل المراحل الدراسية (ابتدائي، إعدادي، ثانوي)، المواد، المجموعات، طلبات التقديم أونلاين، والجدول الأسبوعي التفاعلي',
        'ماسح QR لتسجيل حضور الطلاب ومتابعة الغياب لأولياء الأمور، استيراد الطلاب عبر Excel، بنك الأسئلة والامتحانات، ولوحة الشرف والأوائل',
        'إدارة مالية متكاملة لقبض الرسوم وسجل المدفوعات والرواتب والمصروفات، مع نظام صلاحيات للمستخدمين والنسخ الاحتياطي',
      ],
    },
    stats: [
      {
        label: { en: 'Role Portals', ar: 'البوابات المتكاملة' },
        value: 'Student + Parent + ERP',
      },
      {
        label: { en: 'Attendance & Import', ar: 'الحضور والاستيراد' },
        value: 'QR + Excel',
      },
      {
        label: { en: 'Core Scope', ar: 'نطاق الإدارة' },
        value: 'Academic + Finance',
      },
    ],
    image: '/images/projects/elgendy-edu/desktop-1.jpg',
    color: '#D4AF37',
    liveUrl: 'https://elgendy.stackway.cloud',
  },
  {
    id: 'stackway-petroleum-erp',
    slug: 'stackway-petroleum-erp',
    number: '08',
    title: {
      en: 'Contracting & Petroleum Services ERP',
      ar: 'نظام ERP للمقاولات والخدمات البترولية',
    },
    subtitle: {
      en: 'Executive Owner Cockpit for Liquidity, IPC Certificates, Field Custody, Fleet & Double-Entry Accounting',
      ar: 'لوحة المالك التنفيذية ونظام ERP متكامل للسيولة، المستخلصات IPC، العهد الميدانية، الأسطول، والحسابات',
    },
    category: {
      en: 'Enterprise ERP / Petroleum & Contracting',
      ar: 'نظام ERP للمقاولات والبترول',
    },
    tags: {
      en: ['Enterprise ERP', 'IPC Billing', 'Fleet & Custody', 'Chart of Accounts'],
      ar: ['نظام ERP متكامل', 'مستخلصات IPC', 'الأسطول والعهد', 'دليل الحسابات'],
    },
    summary: {
      en: 'Enterprise Arabic RTL Owner Cockpit & ERP platform tailored for contracting and oilfield service companies, delivering real-time treasury & bank liquidity, open field custody with overdue alerts, IPC certificates & retention guarantees, fleet availability, POS, inventory, and full chart-of-accounts ledgers.',
      ar: 'منصة ERP متكاملة ولوحة المالك التنفيذية (Owner Cockpit) المصممة لشركات المقاولات والخدمات البترولية، توفر متابعة لحظية للسيولة بالخزائن والبنوك، العهد الميدانية وتنبيهات التأخير، مستحقات المستخلصات IPC ومحتجز ضمان الأعمال، حالة الأسطول والمعدات، مع نظام متكامل للمبيعات والمشتريات والمخزون ودليل الحسابات.',
    },
    whatWeBuilt: {
      en: [
        'Executive Owner Cockpit tracking real-time cash & bank liquidity, open field custodies with 30-day overdue alerts, IPC receivables & retention guarantees, and active vehicle fleet metrics',
        'Quick-access ERP command grid bridging Sales POS & invoicing, Cash Receipts/Vouchers, Purchase & Supply Invoices, and Product Inventory control',
        'Field operations workflows covering Interim Payment Certificates (IPC), Imprest Custody reconciliation, Equipment Fleet maintenance, and Breakdown Fault Intake',
        'Full double-entry accounting engine featuring Chart of Accounts, Account Statements, and Cash Treasury Ledger reports in an intuitive RTL interface',
      ],
      ar: [
        'لوحة المالك التنفيذية لمراقبة السيولة بالخزائن والبنوك، العهد الميدانية المفتوحة وتنبيهات الـ 30 يومًا، مستحقات المستخلصات IPC ومحتجز الضمان، وأسطول السيارات والمعدات',
        'شبكة اختصارات ذكية تربط نقطة البيع وإصدار الفواتير، سندات استلام النقدية، فواتير المشتريات والتوريد، وإدارة المنتجات والمخزون',
        'إدارة العمليات الميدانية للمستخلصات IPC وتصفية العهد الميدانية واستلام الأعطال ومتابعة الصيانة الدورية للأسطول',
        'منظومة محاسبية متكاملة تضم دليل الحسابات وكشف الحساب وكشف الخزينة بواجهة عربية RTL دقيقة',
      ],
    },
    stats: [
      {
        label: { en: 'Executive Cockpit KPIs', ar: 'مؤشرات المالك اللحظية' },
        value: '4 Pillars',
      },
      {
        label: { en: 'Field Operations', ar: 'إدارة الميدان' },
        value: 'IPC + Fleet',
      },
      {
        label: { en: 'Core Architecture', ar: 'المنظومة الكاملة' },
        value: 'Full ERP + Accounting',
      },
    ],
    image: '/images/projects/stackway-petroleum-erp/desktop.jpg',
    color: '#D4AF37',
    liveUrl: 'https://stackway.cloud/admin',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    title: { en: "Discover", ar: "الاستكشاف والتحليل" },
    description: { 
      en: "We learn your business, users and goals before proposing anything.", 
      ar: "نتعمق في فهم نموذج عملك، واحتياجات جمهورك، وأهدافك التجارية قبل كتابة أي سطر برمجي أو تقديم مقترحات." 
    },
    output: { en: "Brief & scope", ar: "نطاق العمل ووثيقة المتطلبات" }
  },
  {
    step: "02",
    title: { en: "Strategy", ar: "التخطيط والاستراتيجية" },
    description: { 
      en: "A written plan: what we'll build, why, in what order, and what it costs.", 
      ar: "خطة تنفيذ مكتوبة بدقة: ما سنقوم ببنائه، وأولويات التطوير، والجدول الزمني والتكاليف المحددة." 
    },
    output: { en: "Plan, price, timeline", ar: "الخطة، السعر، والجدول الزمني" }
  },
  {
    step: "03",
    title: { en: "Design", ar: "التصميم وتجربة المستخدم" },
    description: { 
      en: "Structure, interface and brand, reviewed with you at every step.", 
      ar: "بناء الهيكل البصري، والواجهات التفاعلية، وتطبيق الهوية مع مراجعات مرحلية مستمرة لضمان التوافق التام." 
    },
    output: { en: "Approved designs", ar: "نماذج الواجهات المعتمدة" }
  },
  {
    step: "04",
    title: { en: "Build", ar: "الهندسة البرمجية والتطوير" },
    description: { 
      en: "Engineering, content and integrations, with regular working previews.", 
      ar: "كتابة الأكواد، وإعداد الخوادم، وربط الأنظمة، مع روابط تجريبية دورية لاختبار المنصة أثناء البناء." 
    },
    output: { en: "Working product", ar: "نظام حي قيد التشغيل الفعلي" }
  },
  {
    step: "05",
    title: { en: "Launch", ar: "الإطلاق وتسليم المشروع" },
    description: { 
      en: "Testing, deployment on reliable infrastructure and handover.", 
      ar: "اختبارات أداء وضغط شاملة، ونشر المنصة على استضافة سريعة ومحمية، مع تسليم كامل للملفات والتدريب." 
    },
    output: { en: "Live & handed over", ar: "إطلاق مباشر وتسليم رسمي" }
  },
  {
    step: "06",
    title: { en: "Grow", ar: "النمو والشراكة المستمرة" },
    description: { 
      en: "Hosting, support, SEO and marketing to keep it improving.", 
      ar: "إدارة الاستضافة، والدعم الفني السريع، وتحسين محركات البحث، وتطوير الميزات للحفاظ على نمو أعمالك." 
    },
    output: { en: "Ongoing partnership", ar: "شراكة نمو مستدامة" }
  }
];

export const TECH_ITEMS: TechItem[] = [
  {
    number: "01",
    name: "cPanel",
    role: { en: "Hosting control panel", ar: "لوحة التحكم الرائدة عالمياً" },
    description: { 
      en: "Industry standard control panel for reliable domain, email, and database orchestration.", 
      ar: "لوحة التحكم الأكثر موثوقية لإدارة المواقع والبريد الإلكتروني وقواعد البيانات بكل سهولة وأمان." 
    }
  },
  {
    number: "02",
    name: "CloudLinux",
    role: { en: "Isolated, secure hosting OS", ar: "نظام التشغيل المعزول والآمن" },
    description: { 
      en: "CageFS virtualization ensures no single user can impact another account's resources or security.", 
      ar: "عزل كامل لحسابات الاستضافة عبر تقنية CageFS لضمان عدم تأثر أي موقع بمواقع أخرى على نفس الخادم." 
    }
  },
  {
    number: "03",
    name: "Red Hat",
    role: { en: "Enterprise Linux servers", ar: "خوادم لينكس المؤسسية" },
    description: { 
      en: "Mission-critical enterprise distribution delivering rock-solid stability and kernel-level defense.", 
      ar: "توزيعة الخوادم العملاقة المعتمدة في كبرى المؤسسات لضمان الاستقرار الفائق تحت أقصى ضغط." 
    }
  },
  {
    number: "04",
    name: "AWS",
    role: { en: "Cloud infrastructure", ar: "البنية السحابية العالمية من أمازون" },
    description: { 
      en: "Global content distribution, object storage arrays, and elastic compute autoscaling.", 
      ar: "شبكة توزيع محتوى عالمية، ومساحات تخزين سحابية، وقدرات توسع تلقائي لتلبية ذروة الزيارات." 
    }
  },
  {
    number: "05",
    name: "Microsoft",
    role: { en: "Microsoft platforms", ar: "حلول مايكروسوفت المؤسسية" },
    description: { 
      en: "Exchange email routing, Azure cloud services, and enterprise security identity synchronization.", 
      ar: "أنظمة بريد Exchange، وخدمات سحابة Azure، والتكامل الأمني مع بيئات العمل الاحترافية." 
    }
  },
  {
    number: "06",
    name: "WHMCS",
    role: { en: "Billing & client automation", ar: "أتمتة الفواتير وبوابات العملاء" },
    description: { 
      en: "Seamless automated client provisioning, recurring invoice generation, and support desk.", 
      ar: "تفعيل فوري للاشتراكات والخدمات، مع إدارة تلقائية للفواتير ونظام تذاكر دعم فني متقدم." 
    }
  }
];

export const DIGITAL_INFRASTRUCTURE_LAYERS = [
  {
    number: "01",
    name: "Applications",
    nameAr: "التطبيقات والواجهات",
    desc: "Web, mobile and internal tools",
    descAr: "واجهات الويب وتطبيقات الجوال والأنظمة الإدارية الداخلية",
    detail: "Next.js, React Native, responsive web apps, and native frontends tailored for instant response.",
    detailAr: "واجهات ويب تفاعلية وتطبيقات جوال وأنظمة تشغيل داخلية مصممة بسرعة استجابة فائقة وتجربة مستخدم سلسة."
  },
  {
    number: "02",
    name: "APIs",
    nameAr: "واجهات الربط البرمجي APIs",
    desc: "Integrations between every system",
    descAr: "قنوات الربط اللحظي بين الأنظمة والخدمات الخارجية",
    detail: "REST and GraphQL endpoints linking your CRM, ERP, mobile apps, and third-party partners.",
    detailAr: "نقاط ربط برمجية REST و GraphQL تصل أنظمة المبيعات والمحاسبة وتطبيقات الجوال والشركاء الخارجيين لحظياً."
  },
  {
    number: "03",
    name: "Payments",
    nameAr: "بوابات الدفع والفوترة",
    desc: "Gateways, checkout and billing",
    descAr: "بوابات الدفع الإلكتروني والاشتراكات الدورية",
    detail: "Secure checkout pipelines supporting credit cards, digital wallets (Apple Pay, Mada), and recurring billing.",
    detailAr: "مسارات دفع إلكتروني مؤمنة تدعم البطاقات البنكية والمحافظ الرقمية (Apple Pay و مدى) والفوترة التلقائية."
  },
  {
    number: "04",
    name: "Databases",
    nameAr: "قواعد البيانات وإدارة العمليات",
    desc: "Customers, orders and operations",
    descAr: "بيانات العملاء، وسجلات الطلبات، والعمليات التجارية",
    detail: "Relational and document storage with read-replicas, indexing, and automated point-in-time recovery.",
    detailAr: "قواعد بيانات علائقية ومفهرسة مع نسخ قراءة متوازية واستعادة زمنية فورية لضمان سلامة بيانات العمليات."
  },
  {
    number: "05",
    name: "Analytics",
    nameAr: "التحليلات ومؤشرات الأداء",
    desc: "Search, campaigns and reporting",
    descAr: "تتبع الحملات، وتحليل سلوك الزوار، وتقارير العائد",
    detail: "Server-side event streaming, conversion funnels, and real-time business health telemetry.",
    detailAr: "تتبع الأحداث من الخادم مباشرة، وقياس مسارات التحويل، ولوحات مؤشرات أداء لحظية لدعم قرارات النمو."
  },
  {
    number: "06",
    name: "Security",
    nameAr: "الأمان السيبراني والعزل",
    desc: "SSL, isolation and backups",
    descAr: "تشفير SSL، وعزل الحسابات، والنسخ الاحتياطي المستمر",
    detail: "CloudLinux CageFS isolation, automated SSL renewal, DDoS mitigation, and daily off-site data archives.",
    detailAr: "عزل كامل بتقنية CloudLinux CageFS وتجديد تلقائي لشهادات SSL وصد هجمات DDoS ونسخ احتياطي يومي مشفر."
  },
  {
    number: "07",
    name: "Cloud",
    nameAr: "السحابة والخوادم المدارة",
    desc: "Hosting, servers and AWS",
    descAr: "الاستضافة فائقة السرعة وخوادم AWS و LiteSpeed",
    detail: "High-frequency NVMe storage nodes, LiteSpeed Web Server, and scalable compute fabric.",
    detailAr: "عقد تخزين NVMe فائقة التردد وخوادم LiteSpeed مع قدرات توسع سحابية مرنة تتحمل ذروة الزيارات."
  }
];

export const HOSTING_PLANS: HostingPlan[] = [
  {
    id: "starter",
    name: { en: "Starter", ar: "البداية (Starter)" },
    tagline: { 
      en: "One website, online today.", 
      ar: "موقع واحد احترافي، متاح على الإنترنت اليوم." 
    },
    priceEGP: 2099,
    priceUSD: 39.99,
    specs: {
      en: [
        "1 Website hosted",
        "15 GB NVMe High-Speed Storage",
        "Unmetered Bandwidth*",
        "Free SSL Certificates for all domains",
        "5 Business Email Accounts",
        "Daily automated backups",
        "LiteSpeed Web Server acceleration",
        "24/7 Human support"
      ],
      ar: [
        "استضافة موقع واحد",
        "15 جيجابايت مساحة تخزين NVMe فائقة السرعة",
        "حركة مرور غير محدودة (Bandwidth)*",
        "شهادة أمان SSL مجانية ومفعلة تلقائياً",
        "5 حسابات بريد إلكتروني باسم نطاقك",
        "نسخ احتياطي يومي تلقائي",
        "تسريع صفحات الموقع عبر خوادم LiteSpeed",
        "دعم فني بشري متواصل 24/7"
      ]
    }
  },
  {
    id: "business",
    popular: true,
    name: { en: "Business", ar: "الأعمال (Business)" },
    tagline: { 
      en: "For growing businesses with several sites.", 
      ar: "الخيار الأنسب للشركات النامية التي تدير عدة مواقع ومتاجر." 
    },
    priceEGP: 3399,
    priceUSD: 64.99,
    specs: {
      en: [
        "Up to 5 Websites hosted",
        "40 GB NVMe Enterprise Storage",
        "Unmetered Bandwidth*",
        "Free SSL Certificates included",
        "Unlimited Business Email Accounts",
        "Daily automated off-site backups",
        "LiteSpeed Cache with 3x PHP memory",
        "cPanel & CloudLinux isolated resources",
        "Priority 24/7 technical support"
      ],
      ar: [
        "استضافة حتى 5 مواقع مستقلة",
        "40 جيجابايت مساحة تخزين NVMe مؤسسية",
        "حركة مرور غير محدودة (Bandwidth)*",
        "شهادات أمان SSL مجانية لجميع النطاقات",
        "حسابات بريد إلكتروني غير محدودة",
        "نسخ احتياطي يومي في خوادم خارجية آمنة",
        "تسريع LiteSpeed ومضاعفة ذاكرة PHP ثلاث مرات",
        "لوحة cPanel وموارد معزولة بتقنية CloudLinux",
        "دعم فني ذو أولوية على مدار الساعة"
      ]
    }
  },
  {
    id: "pro",
    name: { en: "Pro", ar: "المحترف (Pro)" },
    tagline: { 
      en: "Room to scale, with a free domain.", 
      ar: "مساحة غير محدودة للنمو، مع نطاق .com مجاني." 
    },
    priceEGP: 5199,
    priceUSD: 99.99,
    specs: {
      en: [
        "Unlimited Websites hosted",
        "100 GB NVMe Ultra Storage",
        "Free .com Domain (1st year)",
        "Unmetered Bandwidth*",
        "Free Wildcard SSL Certificates",
        "Unlimited Business Mailboxes",
        "Real-time malware scanner & firewall",
        "Dedicated VIP Account Engineer",
        "Zero-downtime migration included"
      ],
      ar: [
        "استضافة مواقع غير محدودة",
        "100 جيجابايت مساحة NVMe فائقة السرعة",
        "نطاق .com مجاني للسنة الأولى",
        "حركة مرور غير محدودة (Bandwidth)*",
        "شهادات أمان متقدمة Wildcard SSL مجانية",
        "صناديق بريد رسمي غير محدودة",
        "فحص أمني فوري ضد البرمجيات الخبيثة وجدار ناري",
        "مهندس خوادم مخصص ومباشر لحسابك",
        "نقل مجاني بالكامل لمواقعك السابقة بدون توقف"
      ]
    }
  }
];

export const WHY_POINTS = [
  {
    number: "01",
    title: { en: "Technology-first", ar: "الأولوية للهندسة والتكنولوجيا" },
    text: {
      en: "Engineers and designers in one team. Decisions are made on how things work, not just how they look.",
      ar: "مهندسون ومصممون في فريق واحد متناغم. نتخذ قراراتنا بناءً على الكفاءة والصلابة التقنية، وليس فقط الشكل الظاهري."
    }
  },
  {
    number: "02",
    title: { en: "Performance", ar: "السرعة والأداء الفائق" },
    text: {
      en: "NVMe storage, LiteSpeed and lean front-ends. Speed is designed in, not patched on.",
      ar: "أقراص NVMe فائقة السرعة، خوادم LiteSpeed، وواجهات أمامية رشيقة. السرعة مبنية في صلب المنظومة وليست حلاً مؤقتاً."
    }
  },
  {
    number: "03",
    title: { en: "Security", ar: "الأمان وحماية البيانات" },
    text: {
      en: "Free SSL, CloudLinux account isolation and daily backups as standard.",
      ar: "شهادات SSL مجانية، وعزل كامل للحسابات بتقنية CloudLinux، ونسخ احتياطي يومي كمعيار أساسي بدون تكاليف خفية."
    }
  },
  {
    number: "04",
    title: { en: "Scalability", ar: "القابلية للتوسع غير المحدود" },
    text: {
      en: "From shared hosting to dedicated servers and AWS, your infrastructure grows with you.",
      ar: "من الاستضافة المدارة البسيطة إلى الخوادم السحابية المخصصة وبيئات AWS، بنيتك التحتية تتوسع بسلاسة مع نمو أعمالك."
    }
  },
  {
    number: "05",
    title: { en: "Human support", ar: "دعم فني بشري حقيقي" },
    text: {
      en: "Real people, 24/7, who know your project. Not a ticket queue.",
      ar: "فريق من المهندسين الحقيقيين على مدار 24/7 يفهمون تفاصيل مشروعك ويتجاوبون فوراً، بعيداً عن الردود الآلية وقوائم الانتظار."
    }
  },
  {
    number: "06",
    title: { en: "Long-term partnership", ar: "شراكة استراتيجية طويلة الأمد" },
    text: {
      en: "Eleven years of building with clients, not just for them.",
      ar: "أكثر من 11 عاماً من الخبرة في البناء والتطوير مع شركائنا جنباً إلى جنب، لنكون الذراع التقني لنجاحهم المستمر."
    }
  }
];

export const STATS_LIST = [
  { value: "11", label: { en: "Years building digital products", ar: "عاماً في بناء المنتجات والأنظمة الرقمية" } },
  { value: "41", label: { en: "Client brands we've built for", ar: "علامة تجارية وشركة قمنا بالبناء لها" } },
  { value: "15", label: { en: "Disciplines under one roof", ar: "تخصصاً تقنياً ورقمياً تحت سقف واحد" } },
  { value: "24/7", label: { en: "Support, every day", ar: "دعم فني متواصل يومياً على مدار الساعة" } }
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    slug: "landing-page-copywriting-structure",
    category: { en: "Copywriting", ar: "كتابة المحتوى" },
    readTime: "6 min read",
    date: "October 2026",
    title: {
      en: "Landing Page Copywriting: The Structure That Turns Visitors into Customers",
      ar: "كتابة نصوص صفحات الهبوط: الهيكل الدقيق الذي يحول الزوار إلى عملاء فعليين"
    },
    excerpt: {
      en: "A landing page has one job: get a visitor who came from an ad to do one thing. This is the structure we write with, section by section.",
      ar: "صفحة الهبوط لها وظيفة واحدة محددة: دفع الزائر القادم من الإعلان لاتخاذ إجراء واحد واضح. هذا هو الهيكل الذي نكتب به قسماً بقسم."
    },
    content: {
      en: `A landing page has one job: get a visitor who came from an ad or link to take a single, specific action. It is not an about page, it is not a brochure, and it should never give the reader five different places to click.

### 1. The Above-the-Fold Equation
Within 3 seconds, a visitor must understand:
- **What you offer** (clearly, without metaphors)
- **Who it is for**
- **The specific outcome or transformation they get**
- **The immediate next step** (the primary Call-To-Action)

### 2. Social Proof Before Explanations
Place trusted logos or quantifiable metrics directly beneath the main hero button. People believe what other people have already validated.

### 3. The Problem Agitation
Frame the exact frustration your buyer is feeling right now. Show that you understand their bottleneck before presenting your solution.

### 4. The Mechanism & The Transformation
Explain *how* your product or service delivers the outcome. When people understand the mechanism, they believe the promise.

### 5. Risk Reversal & The Final CTA
Eliminate friction: highlight guarantees, transparent terms, and straightforward onboarding.`,
      ar: `صفحة الهبوط لها وظيفة واحدة محددة: دفع الزائر القادم من الإعلان أو الرابط لاتخاذ إجراء واحد محدد. ليست صفحة تعريفية عامة وليست بروشوراً رقمياً، ولا يجب أبداً أن تشتت القارئ بعشرات الروابط.

### 1. معادلة ما قبل التمرير (Above the Fold)
في أول 3 ثوانٍ، يجب أن يفهم الزائر:
- **ما الذي تقدمه بدقة** (بلفظ مباشر بدون مبالغات مبهمة)
- **لمن هذه الخدمة أو المنتج تحديداً**
- **النتيجة الملموسة التي سيحصل عليها**
- **الخطوة التالية المباشرة** (زر الإجراء الرئيسي CTA)

### 2. إثبات الثقة قبل الإطالة في الشرح
ضع شعارات الشركات أو الأرقام الملموسة مباشرة أسفل الزر الرئيسي. العميل يثق بما جربه الآخرون قبله.

### 3. توصيف التحدي والألم الحالي
صف المعاناة التي يواجهها عميلك الآن بدقة، حتى يشعر أنك تفهم مشكلته تماماً قبل أن تقدم الحل.

### 4. آلية الحل والتحول
اشرح كيف تحقق النتيجة المرجوة خطوة بخطوة. عندما يفهم العميل آلية عمل المنظومة، يطمئن لعرضك.

### 5. إزالة المخاطر وزر الإجراء النهائي
أزل أي تردد: أبرز الضمانات، ووضوح الأسعار، وسهولة بدء التجربة.`
    }
  },
  {
    slug: "marketing-copy-rules-formulas",
    category: { en: "Copywriting", ar: "كتابة المحتوى" },
    readTime: "8 min read",
    date: "September 2026",
    title: {
      en: "How to Write Marketing Copy That Sells: Seven Rules and Two Proven Formulas",
      ar: "كيف تكتب نصوصاً تسويقية تبيع بالفعل: 7 قواعد ومعادلتان مجربتان"
    },
    excerpt: {
      en: "Marketing copy isn't pretty words; it's words that make the reader act: call, buy, sign up. These are the rules we write by, with practical examples.",
      ar: "النص التسويقي ليس كلمات منمقة؛ بل هو لغة تدفع القارئ للتصرف: الاتصال، الشراء، أو التسجيل. هذه هي القواعد التي نكتب بها مع أمثلة عملية."
    },
    content: {
      en: `Good marketing copy does not sound like a committee wrote it. It sounds like one smart, experienced professional speaking directly to another.

### The Seven Fundamental Rules:
1. **Specificity beats enthusiasm.** "Saves 4 hours every Tuesday" beats "Incredible time-saving solution".
2. **Features inform, but benefits sell.** Don't just list NVMe storage; explain that pages load in 400ms so shoppers don't abandon their carts.
3. **One idea per sentence.** Short, punchy sentences maintain momentum.
4. **Delete adverbs.** Strong verbs create confidence.
5. **Write the way you speak in a conference room.** Skip academic jargon.
6. **Anticipate the objection before they ask.** Address pricing, migration effort, and reliability immediately.
7. **Always test the offer before the headline.** A mediocre headline on an irresistible offer will always beat a clever headline on an unwanted product.

### The Two Proven Formulas:
- **PAS (Problem - Agitation - Solution):** Identify the pain, highlight the cost of inaction, present your system as the definitive resolution.
- **BAB (Before - After - Bridge):** Describe their chaotic current state, paint the picture of the organized future, position your product as the bridge.`,
      ar: `النص التسويقي الممتاز لا يبدو وكأنه صادر عن لجنة صياغة معقدة، بل كأنه حديث من شخص خبير وموثوق يوجه نصيحة مباشرة لشخص آخر.

### القواعد السبع الذهبية:
1. **الدقة المحددة تتفوق على الكلمات الرنانة.** "يوفر 4 ساعات كل ثلاثاء" أقوى بمرات من "حل يوفر الوقت بشكل مذهل".
2. **المواصفات تشرح، لكن الفوائد هي ما يبيع.** لا تذكر فقط أقراص NVMe، بل وضح أن موقعك سيفتح في 400 جزء من الثانية حتى لا يغادر الزبون.
3. **فكرة واحدة في كل جملة.** الجمل القصيرة تحافظ على تركيز وحماس القارئ.
4. **احذف الحشو والمبالغات.** الأفعال القوية والنتائج الملموسة تصنع الهيبة والمصداقية.
5. **تحدث بلغة رجال الأعمال العملية.** ابتعد عن المصطلحات الأكاديمية والتعقيد اللغوي.
6. **توقع اعتراض العميل قبل أن يطرحه.** أجب عن الأسئلة المتعلقة بالتكلفة، ووقت التسليم، ومجهود النقل.
7. **اختبر قوة العرض أولاً.** أفضل صياغة في العالم لن تنقذ عرضاً تجارياً ضعيفاً، لكن عرضاً استثنائياً سينجح بأبسط الكلمات.

### المعادلتان المجربتان:
- **معادلة PAS (المشكلة - تفاقم الأثر - الحل المباشر):** توصيف المشكلة، إبراز خسائر تركها معلقة، ثم تقديم خدمتك كالحل الحاسم.
- **معادلة BAB (قبل - بعد - الجسر الرابط):** توضيح الوضع الصعب الحالي، رسم صورة المستقبل المنظم، وتقديم منصتك كالجسر الآمن للوصول إليه.`
    }
  },
  {
    slug: "choose-domain-name-rules",
    category: { en: "Domains", ar: "النطاقات والـ DNS" },
    readTime: "5 min read",
    date: "August 2026",
    title: {
      en: "How to Choose a Domain Name for Your Business: Eight Rules Before You Register",
      ar: "كيف تختار اسم النطاق المناسب لشركتك: 8 قواعد حاسمة قبل الحجز"
    },
    excerpt: {
      en: "Your domain goes on every card, ad and email for years, and changing it later is expensive. These eight rules help you choose well the first time.",
      ar: "نطاقك الرقمي سيرافق هويتك وإعلاناتك وبريدك لسنوات طويلة، وتغييره لاحقاً باهظ الثمن. هذه القواعد ترشدك للاختيار الصحيح من أول مرة."
    },
    content: {
      en: `Your domain is the front door to your business. It is spoken aloud on phone calls, printed on business cards, and embedded in every link your customers share.

### 1. The Radio Test
If you say your domain out loud in a noisy room, can the other person spell it correctly without asking "is that with a C or a K"?

### 2. Prioritize .com for Commercial Credibility
While new extensions (.tech, .agency) have their place, the .com extension still holds the highest cognitive trust among enterprise buyers.

### 3. Never Use Hyphens or Numbers
Hyphens feel spammy and customers inevitably forget them, sending your traffic to your competitor's site.

### 4. Keep It Under 14 Characters
Shorter names are easier to type on mobile keyboards, fit better in headers, and remember instantly.

### 5. Check Trademark Databases Early
Ensure you are not infringing on an existing registered trademark in your target jurisdictions.

### 6. Protect Secondary TLDs & Common Typos
If your brand is valuable, register the common country codes (.sa, .ae, .eg) to prevent brand hijacking.`,
      ar: `اسم النطاق هو العنوان الرقمي الأبدي لشركتك. يُنطق في المحادثات الهاتفية، ويُطبع في المواد التسويقية، ويظهر في كل بريد ترسله لعملائك.

### 1. اختبار الراديو الصوتي
إذا نطقت اسم نطاقك في محادثة هاتفية، هل يستطيع الطرف الآخر كتابته فوراً بدون أن يسألك عن طريقة التهجئة؟

### 2. الأولوية دائماً لامتداد .com للأنشطة التجارية
على الرغم من انتشار الامتدادات الجديدة، يظل امتداد .com هو الأكثر موثوقية وهيبة في أذهان العملاء والشركات.

### 3. تجنب الفواصل والشرطات (-) والأرقام نهائياً
الشرطات تعطي انطباعاً غير احترافي وغالباً ما ينساها العميل فيذهب إلى موقع منافسك بالخطأ.

### 4. لا تجعله يتجاوز 14 حرفاً
الأسماء القصيرة أسهل في الكتابة عبر لوحات مفاتيح الهواتف وأسرع في الحفظ والتذكر.

### 5. تحقق من العلامات التجارية المسجلة
تأكد من عدم تعارض الاسم مع علامة تجارية محمية في دولتك أو الأسواق التي تستهدفها قانونياً.

### 6. احجز الامتدادات الإقليمية لحماية هويتك
إذا كان لشركتك وزن تجاري، احرص على حجز النطاقات المحلية مثل (.com.eg أو .sa أو .ae) لمنع انتحال هويتك.`
    }
  }
];

export const SOLUTIONS_LIST: SolutionItem[] = [
  {
    id: "ecommerce",
    slug: "ecommerce",
    number: "01",
    title: { en: "E-Commerce & High-Volume Retail", ar: "التجارة الإلكترونية ومبيعات التجزئة الكبرى" },
    subtitle: {
      en: "Headless shopping experiences engineered for high transactions and zero downtime during flash sales.",
      ar: "متاجر إلكترونية متطورة مصممة لتحمل آلاف الطلبات المتزامنة بدون أي بطء أثناء مواسم التخفيضات الكبرى."
    },
    challenges: {
      en: ["Checkout cart abandonment on slow mobile networks", "Inventory sync lag between physical warehouses and web", "Payment gateway drops during promotional spikes"],
      ar: ["مغادرة السلة بسبب بطء صفحات الدفع على الجوال", "تأخر مزامنة المخزون بين الفروع والمتجر الإلكتروني", "تعطل بوابات الدفع أثناء فترات الذروة الإعلانية"]
    },
    solutions: {
      en: ["Sub-second Next.js headless storefronts", "Real-time Redis inventory state synchronization", "Multi-gateway fallback routing (Visa, Apple Pay, Mada, Fawry)"],
      ar: ["واجهات أمامية فائقة السرعة بنظام Next.js", "تزامن لحظي فوري لحالة المخزون بتقنية Redis", "مسارات دفع بديلة تضمن نجاح العمليات دائماً"]
    },
    techStack: ["Next.js", "Tailwind CSS", "LiteSpeed", "Redis", "Stripe / Regional Gateways"]
  },
  {
    id: "saas",
    slug: "saas-platforms",
    number: "02",
    title: { en: "SaaS Platforms & Web Applications", ar: "المنصات السحابية وتطبيقات SaaS" },
    subtitle: {
      en: "Scalable multi-tenant software foundations with automated billing, RBAC, and client telemetry.",
      ar: "بنية برمجية متعددة المشتركين تدعم الاشتراكات التلقائية، وإدارة الصلاحيات الدقيقة، والتحليلات اللحظية."
    },
    challenges: {
      en: ["Architecting clean tenant data isolation", "Handling complex tiered subscription billing cycles", "Latency spikes across global API requests"],
      ar: ["عزل بيانات العملاء والشركات بأمان تام", "إدارة فواتير الاشتراكات المتدرجة والتجديد الآلي", "بطء استجابة واجهات APIs على النطاق الجغرافي الواسع"]
    },
    solutions: {
      en: ["PostgreSQL schema-per-tenant isolation models", "Stripe Billing & WHMCS automated recurring engines", "Edge-cached API gateway with cloud telemetry"],
      ar: ["هندسة قواعد بيانات معزولة ومحمية لكل مشترك", "محركات فوترة دورية مؤتمتة بدون أخطاء حسابية", "توزيع واستجابة لحظية للطلبات البرمجية عبر خوادم Edge"]
    },
    techStack: ["React / Next.js", "Node.js / Laravel", "PostgreSQL", "CloudLinux", "AWS"]
  },
  {
    id: "services",
    slug: "professional-services",
    number: "03",
    title: { en: "Professional Services & Advisory", ar: "الشركات الاستشارية والخدمات المهنية" },
    subtitle: {
      en: "Authority-building digital portals with secure client file vaults and automated scheduling.",
      ar: "بوابات رقمية تعكس هيبة ومكانة الشركات الكبرى، مع خزائن إلكترونية للوثائق وحجز مواعيد مؤتمت."
    },
    challenges: {
      en: ["Communicating complex advisory value clearly", "Unsecured email attachments containing confidential documents", "Manual back-and-forth consultation scheduling"],
      ar: ["صعوبة إيصال قيمة الخدمات الاستشارية المعقدة بوضوح", "مخاطر إرسال الوثائق السرية عبر البريد الإلكتروني العادي", "إهدار الوقت في تنسيق مواعيد المقابلات يدوياً"]
    },
    solutions: {
      en: ["Editorial-grade typography and messaging architecture", "End-to-end encrypted client submission vaults", "Direct calendar synchronization with automated reminders"],
      ar: ["صياغة نصوص وهويات بصرية تعكس الرصانة والخبرة", "خزائن رفع ملفات مشفرة ومحمية لحفظ المستندات الحساسة", "ربط تقويم المقابلات تلقائياً مع تنبيهات الرسائل القصيرة"]
    },
    techStack: ["Next.js", "Tailwind CSS", "Encrypted S3 Vaults", "Calendar APIs", "DMARC Mail"]
  },
  {
    id: "logistics",
    slug: "logistics-supply-chain",
    number: "04",
    title: { en: "Logistics & Supply Chain", ar: "اللوجستيات وسلاسل الإمداد والتوزيع" },
    subtitle: {
      en: "Real-time dispatch portals, driver companion workflows, and live milestone tracking.",
      ar: "منصات إدارة الشحن والتوزيع الميداني، ومتابعة مسارات السائقين، وتتبع الشحنات لحظياً."
    },
    challenges: {
      en: ["Customer anxiety from vague tracking statuses", "Driver dispatch miscommunication and routing delays", "Manual paperwork and lost proof-of-delivery receipts"],
      ar: ["قلق العملاء بسبب عدم وضوح حالة الشحنة وموقعها", "تأخر السائقين وسوء توزيع خطوط السير اليومية", "الاعتماد على الفواتير الورقية وضياع إثباتات التسليم"]
    },
    solutions: {
      en: ["Live milestone tracking maps with SMS notifications", "Automated smart route dispatching", "Digital signatures and photo proof-of-delivery uploads"],
      ar: ["خرائط تتبع لحظية وإشعارات نصية بوصول الشحنة", "توزيع ذكي للمسارات لتوفير الوقت والوقود", "إثبات تسليم رقمي بالتوقيع والصورة من جوال المندوب"]
    },
    techStack: ["Next.js", "Google Maps API", "WebSockets", "Cloud Storage", "SMS Gateways"]
  }
];

export const COMPANY_VALUES = [
  {
    num: "01",
    title: { en: "Engineers First", ar: "عقلية هندسية راسخة" },
    desc: { 
      en: "We believe visual design without rigorous technical architecture is just decoration. We build systems made to withstand real production loads.", 
      ar: "نؤمن بأن التصميم الجميل بدون بنية برمجية متماسكة مجرد ديكور. نحن نصمم ونبني أنظمة مصممة لتتحمل أقصى ضغوط العمل الفعلي." 
    }
  },
  {
    num: "02",
    title: { en: "Zero Fluff Copy", ar: "وضوح وشفافية بدون حشو" },
    desc: { 
      en: "No corporate jargon. We speak clearly about timelines, technical bottlenecks, prices, and honest expectations.", 
      ar: "نتحدث بوضوح تام عن الجداول الزمنية، والتحديات التقنية، والأسعار، بدون وعود وهمية أو مصطلحات مضللة." 
    }
  },
  {
    num: "03",
    title: { en: "Speed as a Feature", ar: "السرعة معيار أساسي" },
    desc: { 
      en: "Page latency kills revenue. We treat milliseconds with religious discipline across both front-end code and server virtualization.", 
      ar: "كل جزء من الثانية له ثمنه المباشر في المبيعات وتجربة الزائر. نتعامل مع تحسين السرعة كأولوية قصوى في كل كود وخادم نطلقه." 
    }
  },
  {
    num: "04",
    title: { en: "Accountable Ownership", ar: "مسؤولية وشراكة حقيقية" },
    desc: { 
      en: "One accountable team handles both your software code and the cloud servers running it. No passing the buck between developers and hosts.", 
      ar: "فريق واحد مسؤول عن كتابة كود برمجياتك وعن إدارة الخوادم السحابية التي تشغلها، فلا مجال لإلقاء اللوم بين المطور والمستضيف." 
    }
  }
];
