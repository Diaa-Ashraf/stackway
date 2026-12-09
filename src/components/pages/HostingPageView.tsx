'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HOSTING_PLANS } from '@/content/site-data';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Card3D } from '@/components/ui/Card3D';
import { FinalCta } from '@/components/sections/FinalCta';
import { Check, ChevronDown } from 'lucide-react';

interface HostingPageViewProps {
  lang?: 'en' | 'ar';
}

export function HostingPageView({ lang = 'en' }: HostingPageViewProps) {
  const isAr = lang === 'ar';
  const [currency, setCurrency] = useState<'EGP' | 'USD'>('EGP');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const comparisonCategories = [
    {
      title: isAr ? 'الموارد والأداء' : 'Compute & Performance',
      rows: [
        { name: isAr ? 'مساحة تخزين NVMe' : 'NVMe Storage', starter: isAr ? '15 جيجابايت' : '15 GB', business: isAr ? '40 جيجابايت' : '40 GB', pro: isAr ? '100 جيجابايت' : '100 GB' },
        { name: isAr ? 'عدد المواقع المستضافة' : 'Websites Hosted', starter: isAr ? 'موقع واحد' : '1 Site', business: isAr ? '5 مواقع' : '5 Sites', pro: isAr ? 'غير محدود' : 'Unlimited' },
        { name: isAr ? 'خادم الويب' : 'Web Server Engine', starter: 'LiteSpeed', business: 'LiteSpeed Turbo', pro: 'LiteSpeed Enterprise' },
        { name: isAr ? 'حد ذاكرة PHP' : 'PHP Memory Limit', starter: '512 MB', business: '1024 MB', pro: '2048 MB' },
        { name: isAr ? 'حركة المرور (Bandwidth)' : 'Monthly Traffic', starter: isAr ? 'غير محدود*' : 'Unmetered*', business: isAr ? 'غير محدود*' : 'Unmetered*', pro: isAr ? 'غير محدود*' : 'Unmetered*' },
      ],
    },
    {
      title: isAr ? 'الأمان والنسخ الاحتياطي' : 'Security & Resilience',
      rows: [
        { name: isAr ? 'شهادات أمان SSL' : 'SSL Certificates', starter: isAr ? 'مجانية قياسية' : 'Free Standard', business: isAr ? 'مجانية Wildcard' : 'Free Wildcard', pro: isAr ? 'Wildcard + EV مجانية' : 'Free Wildcard + EV' },
        { name: isAr ? 'عزل حسابات CloudLinux' : 'CloudLinux CageFS', starter: isAr ? 'مفعّل' : 'Yes', business: isAr ? 'مفعّل' : 'Yes', pro: isAr ? 'مفعّل' : 'Yes' },
        { name: isAr ? 'النسخ الاحتياطي التلقائي' : 'Automated Backups', starter: isAr ? 'يومي (7 أيام)' : 'Daily (7 Days)', business: isAr ? 'يومي (30 يوماً)' : 'Daily (30 Days)', pro: isAr ? 'لحظي (60 يوماً)' : 'Real-time (60 Days)' },
        { name: isAr ? 'فحص البرمجيات الخبيثة والجدار الناري' : 'Malware Scanner & WAF', starter: isAr ? 'أساسي' : 'Basic', business: isAr ? 'درع حماية نشط' : 'Active Shield', pro: isAr ? 'حماية مؤسسية متقدمة' : 'Enterprise Hardened' },
      ],
    },
    {
      title: isAr ? 'البريد والدعم الفني' : 'Mail & Support',
      rows: [
        { name: isAr ? 'صناديق البريد الرسمي' : 'Business Mailboxes', starter: isAr ? '5 صناديق' : '5 Mailboxes', business: isAr ? 'غير محدود' : 'Unlimited', pro: isAr ? 'غير محدود' : 'Unlimited' },
        { name: isAr ? 'نقل الموقع مجاناً' : 'Free Website Migration', starter: isAr ? 'موقع واحد' : '1 Site', business: isAr ? 'حتى 5 مواقع' : 'Up to 5 Sites', pro: isAr ? 'غير محدود' : 'Unlimited' },
        { name: isAr ? 'أولوية الدعم الفني' : 'Support Priority', starter: isAr ? 'قياسي 24/7' : 'Standard 24/7', business: isAr ? 'أولوية 24/7' : 'Priority 24/7', pro: isAr ? 'مهندس مخصص' : 'Dedicated Engineer' },
      ],
    },
  ];

  const faqs = [
    {
      q: isAr ? 'ما الذي يميز استضافة ستاك واي عن باقي شركات الاستضافة؟' : 'How is Stackway managed hosting different from traditional web hosts?',
      a: isAr
        ? 'نحن فريق من مهندسي البرمجيات المتخصصين، وليس مجرد موفري مساحات خوادم. نحن نضبط كل سيرفر بما يطابق احتياجات كود موقعك، ونستخدم أقراص NVMe حقيقية وخوادم LiteSpeed، ونتدخل استباقياً لأي مشكلة قبل أن تشعر بها.'
        : 'We are software engineers who build platforms, not a generic reseller. We calibrate PHP limits, opcode caching, LiteSpeed, and MySQL buffers specifically for your application to ensure maximum speed and stability.',
    },
    {
      q: isAr ? 'هل تقومون بنقل موقعي الحالي بدون توقف؟' : 'Do you handle the migration from my existing hosting without downtime?',
      a: isAr
        ? 'نعم، يقوم مهندسونا بنقل كافة ملفات موقعك وقواعد بياناته وبريدك الإلكتروني بالكامل مجاناً وبدون أي انقطاع للخدمة أو فقدان للرسائل.'
        : 'Yes. Our infrastructure team manages the entire migration of files, databases, SSL, and mailboxes free of charge with zero downtime.',
    },
    {
      q: isAr ? 'هل تشمل خطة Pro نطاقاً مجانياً بالفعل؟' : 'Does the Pro plan genuinely include a free domain name?',
      a: isAr
        ? 'نعم، تشمل باقة Pro تسجيل أو تجديد نطاق .com مجاناً للسنة الأولى بالكامل مع حماية خصوصية WHOIS مجانية.'
        : 'Yes, the Pro plan includes a complimentary 1-year registration or renewal for a standard .com domain with privacy protection.',
    },
    {
      q: isAr ? 'ما هي سياسة الاستخدام العادل لحركة المرور؟' : 'What is the fair-use policy regarding unmetered bandwidth?',
      a: isAr
        ? 'حركة المرور غير محدودة لكافة الاستخدامات الطبيعية للمواقع والمتاجر والمنصات. لا نسمح فقط بمواقع التورنت أو تخزين الملفات غير القانونية الضخمة.'
        : 'Unmetered bandwidth accommodates legitimate business traffic for websites, e-commerce, and SaaS. It simply excludes public file torrenting or illegal mass distribution.',
    },
    {
      q: isAr ? 'ماذا يحدث إذا احتجت إلى خادم سحابي مخصص لاحقاً؟' : 'What happens if my business outgrows these plans?',
      a: isAr
        ? 'بنيتنا مصممة للتوسع السلس. نستطيع ترقية حسابك إلى خادم سحابي مخصص (Cloud VPS) أو بيئة AWS خلال دقائق وبدون إعادة بناء موقعك.'
        : 'Our infrastructure is designed for seamless scaling. We can migrate your workloads to isolated Cloud VPS or enterprise AWS clusters in minutes.',
    },
  ];

  return (
    <div className="relative isolate overflow-hidden pt-28 pb-0 md:pt-40 bg-[var(--bg)] min-h-screen">
      <div aria-hidden="true" className="bg-grid mask-radial absolute inset-0 -z-10 opacity-60 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgba(212,175,55,0.13),transparent)]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeader
            number="07"
            eyebrow={isAr ? 'خطط واستضافة الخوادم السحابية' : 'INFRASTRUCTURE & PRICING'}
            title={isAr ? 'استضافة سحابية مدارة، فائقة السرعة.' : 'Managed NVMe cloud hosting engineered for speed.'}
            subtitle={
              isAr
                ? 'أقراص NVMe، خوادم LiteSpeed المسرعة، وعزل CloudLinux، مع ضمان تشغيل 99.9% ودعم فني بشري متواصل.'
                : 'Enterprise-grade NVMe solid-state storage, LiteSpeed caching, and proactive patch management.'
            }
          />
        </motion.div>

        {/* Currency Switch Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-10 sm:mb-14 p-4 rounded-2xl obsidian-surface">
          <div className="text-xs sm:text-sm font-medium text-[var(--muted)] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
            <span>{isAr ? 'الأسعار تشمل الدعم الفني المباشر والنسخ الاحتياطي اليومي' : 'All plans include daily backups & 24/7 technical monitoring'}</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-[var(--muted)] hidden sm:inline">
              {isAr ? 'العملة:' : 'Currency:'}
            </span>
            <div className="p-1 rounded-full border border-[var(--line)] bg-[#070708] flex items-center">
              <button
                type="button"
                onClick={() => setCurrency('EGP')}
                className={`px-3 py-1 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                  currency === 'EGP'
                    ? 'bg-gradient-to-r from-[#EBD082] to-[#D4AF37] text-[#070708]'
                    : 'text-[var(--muted)] hover:text-[#F7F6F2]'
                }`}
              >
                EGP
              </button>
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`px-3 py-1 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                  currency === 'USD'
                    ? 'bg-gradient-to-r from-[#EBD082] to-[#D4AF37] text-[#070708]'
                    : 'text-[var(--muted)] hover:text-[#F7F6F2]'
                }`}
              >
                USD
              </button>
            </div>
          </div>
        </div>

        {/* 3 Pricing 3D Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-8 items-stretch mb-24 sm:mb-32">
          {HOSTING_PLANS.map((plan) => {
            const price = currency === 'EGP' ? `${plan.priceEGP.toLocaleString()} EGP` : `$${plan.priceUSD}`;
            const isPopular = plan.popular;

            return (
              <Card3D
                key={plan.id}
                intensity={6}
                className={`rounded-3xl flex flex-col justify-between p-6 sm:p-7 xl:p-10 ${
                  isPopular ? 'ring-1 ring-[#D4AF37]/60 xl:scale-[1.02]' : ''
                }`}
              >
                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-heading font-extrabold text-2xl text-[#F7F6F2]">
                        {isAr ? plan.name.ar : plan.name.en}
                      </span>
                      {isPopular && (
                        <span className="mono-tag text-[10px] px-3 py-1 rounded-full bg-gradient-to-r from-[#EBD082] to-[#D4AF37] text-[#070708] font-extrabold shadow-md shrink-0">
                          {isAr ? 'الأكثر طلباً' : 'MOST POPULAR'}
                        </span>
                      )}
                    </div>

                    <p className="text-xs md:text-sm text-[var(--muted)] mb-8">
                      {isAr ? plan.tagline.ar : plan.tagline.en}
                    </p>

                    <div className="mb-8 pb-6 border-b border-[var(--line)]">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="font-heading font-black text-3xl sm:text-4xl xl:text-5xl text-[#F7F6F2] tracking-tight tabular-nums">
                          {price}
                        </span>
                        <span className="text-xs font-mono text-[var(--muted)]">
                          {isAr ? '/ سنوياً' : '/ yr'}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3.5 mb-10">
                      <span className="mono-tag text-[11px] text-[var(--muted)] tracking-wider uppercase block">
                        {isAr ? '// المواصفات الأساسية:' : '// SPECS:'}
                      </span>
                      {(isAr ? plan.specs.ar : plan.specs.en).map((spec, i) => (
                        <div key={i} className="flex items-start gap-3 text-xs md:text-sm text-[#D4D4D8]">
                          <div className="w-4 h-4 rounded-full bg-[var(--accent-light)] border border-[var(--line-strong)] text-[#EBD082] flex items-center justify-center shrink-0 mt-0.5">
                            <Check size={11} />
                          </div>
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button
                    href={`https://clients.stackway.net/cart.php?a=add&pid=${plan.id}`}
                    external
                    variant={isPopular ? 'accent' : 'secondary'}
                    size="lg"
                    className="w-full text-center justify-center"
                  >
                    {isAr ? 'اشترك الآن وفعل استضافتك' : 'Order Now'}
                  </Button>
                </div>
              </Card3D>
            );
          })}
        </div>

        {/* Comparison Table */}
        <div className="mb-24 sm:mb-32">
          <div className="mb-8">
            <span className="mono-tag text-xs text-[var(--muted)] tracking-wider uppercase">
              // DETAILED COMPARISON MATRIX
            </span>
            <h3 className="text-2xl md:text-3xl font-bold font-heading text-[#F7F6F2] mt-1">
              {isAr ? 'جدول المقارنة التفصيلي بين الخطط' : 'Compare All Hosting Plans Side-by-Side'}
            </h3>
          </div>

          <div className="rounded-3xl obsidian-surface overflow-x-auto">
            <table className="w-full min-w-[580px] text-start text-xs md:text-sm">
              <thead>
                <tr className="border-b border-[var(--line)] bg-[#070708]">
                  <th className="p-4 md:p-6 text-start font-heading font-bold text-[#F7F6F2] w-2/5">
                    {isAr ? 'الميزة / الخاصية' : 'Specification'}
                  </th>
                  <th className="p-4 md:p-6 text-center font-heading font-bold text-[#D4D4D8] w-1/5">
                    Starter
                  </th>
                  <th className="p-4 md:p-6 text-center font-heading font-bold text-[#EBD082] w-1/5">
                    Business
                  </th>
                  <th className="p-4 md:p-6 text-center font-heading font-bold text-[#F7F6F2] w-1/5">
                    Pro
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonCategories.map((cat, idx) => (
                  <React.Fragment key={idx}>
                    <tr className="bg-[#0B0B0D] border-b border-[var(--line)]">
                      <td colSpan={4} className="p-3 md:p-4 font-mono font-bold text-xs text-[#EBD082]">
                        // {cat.title}
                      </td>
                    </tr>
                    {cat.rows.map((r, rIdx) => (
                      <tr key={rIdx} className="border-b border-[var(--line)] hover:bg-white/[0.02] transition-colors">
                        <td className="p-4 md:p-5 font-medium text-[#D4D4D8]">
                          {r.name}
                        </td>
                        <td className="p-4 md:p-5 text-center text-[var(--muted)] font-mono tabular-nums">
                          {r.starter}
                        </td>
                        <td className="p-4 md:p-5 text-center font-bold text-[#EBD082] font-mono tabular-nums">
                          {r.business}
                        </td>
                        <td className="p-4 md:p-5 text-center font-medium text-[#F7F6F2] font-mono tabular-nums">
                          {r.pro}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="mb-20 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="mono-tag text-xs text-[var(--muted)] uppercase">
              // ANSWERS & ARCHITECTURE
            </span>
            <h3 className="text-2xl md:text-3xl font-bold font-heading text-[#F7F6F2] mt-1">
              {isAr ? 'الأسئلة الشائعة حول الاستضافة' : 'Frequently Asked Questions'}
            </h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl obsidian-surface overflow-hidden transition-colors hover:border-[#D4AF37]/50"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-start p-6 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-heading font-bold text-base md:text-lg text-[#F7F6F2]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-[var(--muted)] transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180 text-[#EBD082]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22 }}
                      >
                        <div className="px-6 pb-6 text-sm text-[var(--muted)] leading-relaxed border-t border-[var(--line)] pt-4">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <FinalCta lang={lang} />
    </div>
  );
}

export default HostingPageView;
