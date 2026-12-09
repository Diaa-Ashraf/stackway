'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { HOSTING_PLANS } from '@/content/site-data';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Card3D } from '@/components/ui/Card3D';
import { Check, ArrowUpRight, Zap, Shield, HardDrive, RefreshCw, Server, Headphones } from 'lucide-react';

interface HostingSectionProps {
  lang?: 'en' | 'ar';
}

export function HostingSection({ lang = 'en' }: HostingSectionProps) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';
  const [currency, setCurrency] = useState<'EGP' | 'USD'>('EGP');
  const [activePlanTab, setActivePlanTab] = useState<'shared' | 'cloud' | 'email'>('shared');

  const hostingFeatures = [
    {
      num: '01',
      title: { en: 'NVMe storage', ar: 'تخزين NVMe فائق السرعة' },
      text: { en: 'Solid-state NVMe disks on every plan for instant IOPS.', ar: 'أقراص NVMe فائقة السرعة تضمن سرعة استجابة مذهلة.' },
      icon: HardDrive,
    },
    {
      num: '02',
      title: { en: 'LiteSpeed Web Server', ar: 'خوادم LiteSpeed المسرعة' },
      text: { en: 'LiteSpeed web server delivering up to 300% faster pages.', ar: 'خوادم لايت سبيد الرائدة لتسليم صفحات موقعك بلمح البصر.' },
      icon: Zap,
    },
    {
      num: '03',
      title: { en: 'Free SSL Certificates', ar: 'شهادات أمان SSL مجانية' },
      text: { en: 'Every site encrypted by default with automated renew.', ar: 'تشفير كامل لكافة النطاقات وحماية بيانات زوارك تلقائياً.' },
      icon: Shield,
    },
    {
      num: '04',
      title: { en: 'Daily Backups', ar: 'نسخ احتياطي يومي مستقل' },
      text: { en: 'Your content is backed up every day to remote nodes.', ar: 'حفظ نسخ يومية لموقعك في خوادم سحابية خارجية آمنة.' },
      icon: RefreshCw,
    },
    {
      num: '05',
      title: { en: 'CloudLinux Isolation', ar: 'عزل حسابات CloudLinux' },
      text: { en: 'Each account isolated for unbreachable stability.', ar: 'عزل تام لموارد كل موقع لضمان عدم تأثره بأي حساب آخر.' },
      icon: Server,
    },
    {
      num: '06',
      title: { en: '24/7 Human Support', ar: 'دعم فني بشري متواصل' },
      text: { en: 'Reach real senior engineers any time, day or night.', ar: 'تواصل مع مهندسين متخصصين يفهمون موقعك في أي وقت.' },
      icon: Headphones,
    },
  ];

  return (
    <section id="hosting" className="py-24 md:py-32 border-b border-[var(--line)] bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <SectionHeader
            number="08"
            eyebrow={isAr ? 'الاستضافة السحابية المدارة' : 'MANAGED CLOUD HOSTING'}
            title={
              isAr
                ? 'موقعك يستحق بنية تحتية بُنيت خصيصاً لأجله.'
                : 'Your website deserves infrastructure built for it.'
            }
            subtitle={
              isAr
                ? 'استضافة سحابية مُدارة على أقراص NVMe وتقنيات LiteSpeed و CloudLinux، يديرها نفس الفريق الهندسي الذي يبني موقعك.'
                : 'Managed hosting on NVMe storage, LiteSpeed and CloudLinux, run by the same team that builds your site.'
            }
            className="mb-0 md:mb-0"
          />

          <Link
            href={`${prefix}/hosting`}
            className="mt-4 md:mt-0 text-sm font-mono text-[var(--accent)] hover:text-[#EBD082] hover:underline inline-flex items-center gap-1"
          >
            <span>{isAr ? 'عرض مقارنة الخطط الكاملة' : 'All hosting plans'}</span>
            <ArrowUpRight size={14} className="rtl:scale-x-[-1]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {hostingFeatures.map((feat) => {
            const Icon = feat.icon;
            return (
              <Card3D key={feat.num} intensity={5} className="p-6 rounded-2xl flex items-start gap-4">
                <div className="relative z-10 p-3 rounded-xl bg-[var(--accent-light)] border border-[var(--line-strong)] text-[#EBD082] shrink-0">
                  <Icon size={20} />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs text-[var(--muted)] tabular-nums">{feat.num}</span>
                    <h4 className="font-heading font-bold text-sm md:text-base text-[#F7F6F2]">
                      {isAr ? feat.title.ar : feat.title.en}
                    </h4>
                  </div>
                  <p className="text-xs md:text-sm text-[var(--muted)] leading-relaxed">
                    {isAr ? feat.text.ar : feat.text.en}
                  </p>
                </div>
              </Card3D>
            );
          })}
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-12 p-3 rounded-2xl obsidian-surface">
          <div className="flex items-center justify-center sm:justify-start flex-wrap gap-2">
            {[
              { id: 'shared', label: isAr ? 'استضافة مشتركة' : 'Shared Hosting' },
              { id: 'cloud', label: isAr ? 'استضافة سحابية' : 'Cloud Hosting' },
              { id: 'email', label: isAr ? 'استضافة البريد' : 'Email Hosting' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActivePlanTab(tab.id as 'shared' | 'cloud' | 'email')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activePlanTab === tab.id
                    ? 'bg-gradient-to-r from-[#EBD082] to-[#D4AF37] text-[#070708] font-bold shadow-xs'
                    : 'text-[var(--muted)] hover:text-[#F7F6F2]'
                }`}
              >
                {tab.label}
              </button>
            ))}

            <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs text-[var(--muted)] opacity-75 cursor-not-allowed">
              <span>{isAr ? 'استضافة الموزعين' : 'Reseller Hosting'}</span>
              <span className="mono-tag text-[9px] px-1.5 py-0.5 rounded bg-[var(--accent-light)] border border-[var(--line)] text-[#EBD082] font-bold">
                {isAr ? 'قريباً' : 'SOON'}
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs text-[var(--muted)] opacity-75 cursor-not-allowed">
              <span>{isAr ? 'خوادم مخصصة' : 'Dedicated Servers'}</span>
              <span className="mono-tag text-[9px] px-1.5 py-0.5 rounded bg-[var(--accent-light)] border border-[var(--line)] text-[#EBD082] font-bold">
                {isAr ? 'قريباً' : 'SOON'}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 w-full lg:w-auto">
            <span className="text-xs font-mono text-[var(--muted)]">
              {isAr ? 'الفوترة سنوية' : 'Billed yearly'}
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-8 items-stretch mb-12">
          {HOSTING_PLANS.map((plan) => {
            const price = currency === 'EGP' ? `${plan.priceEGP.toLocaleString()} EGP` : `$${plan.priceUSD}`;
            const isPopular = plan.popular;

            return (
              <Card3D
                key={plan.id}
                intensity={6}
                className={`rounded-3xl p-6 sm:p-7 xl:p-10 flex flex-col justify-between ${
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
                        <span className="mono-tag text-[10px] px-3 py-1 rounded-full bg-gradient-to-r from-[#EBD082] to-[#D4AF37] text-[#070708] font-bold shrink-0">
                          {isAr ? 'الأكثر طلباً' : 'MOST CHOSEN'}
                        </span>
                      )}
                    </div>

                    <p className="text-xs md:text-sm text-[var(--muted)] mb-8">
                      {isAr ? plan.tagline.ar : plan.tagline.en}
                    </p>

                    <div className="mb-8 pb-6 border-b border-[var(--line)]">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <AnimatePresence mode="wait">
                          <motion.span
                            key={price}
                            initial={{ opacity: 0, y: -12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 12 }}
                            transition={{ duration: 0.25 }}
                            className="font-heading font-black text-3xl sm:text-4xl xl:text-5xl text-[#F7F6F2] tracking-tight tabular-nums"
                          >
                            {price}
                          </motion.span>
                        </AnimatePresence>
                        <span className="text-xs font-mono text-[var(--muted)]">
                          {isAr ? '/ سنوياً' : '/ yr'}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3.5 mb-10">
                      <span className="mono-tag text-[11px] text-[var(--muted)] tracking-wider uppercase block">
                        {isAr ? '// المواصفات والمزايا:' : '// INCLUDED SPECIFICATIONS:'}
                      </span>
                      {(isAr ? plan.specs.ar : plan.specs.en).map((spec, i) => (
                        <div key={i} className="flex items-start gap-3 text-xs md:text-sm text-[#D4D4D8]">
                          <div className="w-4 h-4 rounded-full bg-[var(--accent-light)] text-[#EBD082] flex items-center justify-center shrink-0 mt-0.5">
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
                    className="w-full"
                  >
                    {isAr ? 'اشترك الآن وفعل استضافتك' : 'Order now'}
                  </Button>
                </div>
              </Card3D>
            );
          })}
        </div>

        <div className="p-6 rounded-2xl obsidian-surface text-[11px] text-[var(--muted)] leading-relaxed space-y-1">
          <p>
            {isAr
              ? '• نطاق .com: 971 جنيه مصري / سنوياً، ومجاني للسنة الأولى مع باقة Pro.'
              : '• .com domain: EGP 971/year, free for the first year with Pro.'}
          </p>
          <p>
            {isAr
              ? '• سعر الصرف الاسترشادي: 1 دولار أمريكي = 54 جنيه مصري. الأسعار غير شاملة الضرائب أو رسوم بوابات الدفع.'
              : '• Exchange rate used: 1 USD = 54 EGP. Prices exclude any taxes or payment fees.'}
          </p>
          <p>
            {isAr
              ? '• *حركة المرور غير المحدودة (Bandwidth) تخضع لسياسة الاستخدام العادل القياسية.'
              : '• *Unlimited bandwidth is subject to our fair-use policy.'}
          </p>
        </div>
      </div>
    </section>
  );
}
