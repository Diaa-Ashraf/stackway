'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { COMPANY_VALUES, STATS_LIST, TECH_ITEMS } from '@/content/site-data';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card3D } from '@/components/ui/Card3D';
import { FinalCta } from '@/components/sections/FinalCta';

interface CompanyPageViewProps {
  lang?: 'en' | 'ar';
}

export function CompanyPageView({ lang = 'en' }: CompanyPageViewProps) {
  const isAr = lang === 'ar';

  return (
    <div className="relative isolate overflow-hidden pt-28 pb-0 md:pt-40 bg-[var(--bg)] min-h-screen">
      <div aria-hidden="true" className="bg-grid mask-radial absolute inset-0 -z-10 opacity-55 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgba(212,175,55,0.12),transparent)]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          number="05"
          eyebrow={isAr ? 'قصة ورؤية ستاك واي' : 'ABOUT STACKWAY'}
          title={isAr ? '11 عاماً من البناء الهندسي والشراكة.' : 'Eleven years building with clients, not just for them.'}
          subtitle={
            isAr
              ? 'تأسست ستاك واي على مبدأ بسيط: التصميم البصري الخلاب لا قيمة له دون كود برمجي متماسك وبنية تحتية سحابية لا تسقط.'
              : 'Founded on a foundational principle: visual elegance is meaningless without resilient code and bulletproof cloud infrastructure.'
          }
        />

        {/* Narrative + Brand Monolith */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16 sm:mb-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: isAr ? 20 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6 text-sm sm:text-base md:text-lg text-[var(--muted)] leading-relaxed"
          >
            <p className="text-[#F7F6F2] font-medium text-lg sm:text-xl md:text-2xl leading-snug">
              {isAr
                ? 'نحن لسنا مجرد وكالة رقمية تصمم وتغادر، بل نحن الذراع التقني لشركائنا.'
                : 'We are an engineering collective and infrastructure partner for businesses that cannot afford downtime.'}
            </p>
            <p>
              {isAr
                ? 'منذ انطلاقنا، شهدنا الكثير من المشاريع التي تعاني من تشتت المسؤولية بين مطور الواجهات، ومبرمج الخوادم، وموفر الاستضافة. عندما يقع خطأ، يبدأ تبادل اللوم. في ستاك واي، ألغينا هذا التشتت: فريق واحد مسؤول عن الكود وعن السيرفر وعن النتائج.'
                : 'Since our inception, we have seen businesses suffer from fragmented accountability between designers, software developers, and third-party hosting resellers. When an outage occurred, everyone blamed someone else. At Stackway, we unified the stack.'}
            </p>
            <p>
              {isAr
                ? 'اليوم، نخدم أكثر من 41 علامة تجارية ومنصة في الشرق الأوسط وأوروبا والولايات المتحدة، وندير أنظمة تعالج ملايين الزيارات والطلبات الرقمية شهرياً.'
                : 'Today, we power over 41 enterprise brands across the MENA region, Europe, and North America, managing systems that process millions of transactions every month.'}
            </p>
          </motion.div>

          <div className="lg:col-span-5">
            <Card3D intensity={6} className="p-6 sm:p-8 md:p-12 rounded-3xl arch-corner-frame space-y-6 sm:space-y-8 overflow-hidden">
              <div className="flex items-center gap-4 relative z-10">
                <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-[#D4AF37]/70 shadow-[0_0_24px_rgba(212,175,55,0.35)] shrink-0 bg-[#070708]">
                  <Image
                    src="/images/stackway-brand-logo.webp"
                    alt="Stackway"
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-lg sm:text-xl text-[#F7F6F2]">Stackway LLC</h4>
                  <p className="text-[10px] sm:text-xs font-mono text-[#EBD082] tabular-nums">
                    {isAr ? 'تأسست 2018 · هندسة رقمية' : 'EST. 2018 · DIGITAL ENGINEERING'}
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-[var(--line)] relative z-10">
                <div className="flex justify-between items-center text-xs sm:text-sm gap-2">
                  <span className="text-[var(--muted)]">{isAr ? 'المقر الرئيسي:' : 'Headquarters:'}</span>
                  <span className="font-semibold text-[#F7F6F2]">{isAr ? 'وايومنغ، أمريكا والقاهرة، مصر' : 'Wyoming, USA & Cairo, EG'}</span>
                </div>
                <div className="flex justify-between items-center text-xs sm:text-sm gap-2">
                  <span className="text-[var(--muted)]">{isAr ? 'الاعتماد التقني:' : 'Certifications:'}</span>
                  <span className="font-semibold text-[#EBD082] font-mono">cPanel / CloudLinux / AWS</span>
                </div>
                <div className="flex justify-between items-center text-xs sm:text-sm gap-2">
                  <span className="text-[var(--muted)]">{isAr ? 'متوسط سرعة الاستجابة:' : 'Average Response:'}</span>
                  <span className="font-semibold text-emerald-400 font-mono tabular-nums">
                    {isAr ? 'أقل من 15 دقيقة (24/7)' : '< 15 mins (24/7)'}
                  </span>
                </div>
              </div>
            </Card3D>
          </div>
        </div>

        {/* Seamless Metric Band */}
        <div className="rounded-3xl obsidian-surface arch-corner-frame overflow-hidden mb-16 sm:mb-24">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--line)]">
            {STATS_LIST.map((stat, i) => (
              <div key={i} className="p-6 sm:p-8 bg-[#0E0E10] text-center">
                <div className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#F7F6F2] mb-2 tabular-nums">
                  {stat.value}{stat.value !== '24/7' && <span className="gold-metallic-text">+</span>}
                </div>
                <div className="text-[11px] sm:text-xs md:text-sm text-[var(--muted)] font-medium">
                  {isAr ? stat.label.ar : stat.label.en}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Principles */}
        <div className="mb-16 sm:mb-24">
          <div className="mb-10">
            <span className="mono-tag text-xs text-[#EBD082] tracking-wider block">
              {isAr ? 'المبادئ الهندسية' : 'ARCHITECTURAL PRINCIPLES'}
            </span>
            <h3 className="text-3xl font-bold font-heading text-[#F7F6F2] mt-1">
              {isAr ? 'المبادئ والقيم التي تحكم عملنا' : 'The principles we engineer by'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {COMPANY_VALUES.map((val) => (
              <Card3D key={val.num} intensity={5} className="group p-6 sm:p-9 rounded-3xl arch-corner-frame overflow-hidden">
                <div className="relative z-10">
                  <div className="font-mono text-xs font-bold text-[#EBD082] mb-3 tabular-nums">
                    {val.num}
                  </div>
                  <h4 className="font-heading font-bold text-xl sm:text-2xl text-[#F7F6F2] mb-3 group-hover:text-[#EBD082] transition-colors">
                    {isAr ? val.title.ar : val.title.en}
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                    {isAr ? val.desc.ar : val.desc.en}
                  </p>
                </div>
              </Card3D>
            ))}
          </div>
        </div>

        {/* Infrastructure Partners */}
        <div className="p-6 sm:p-10 md:p-14 rounded-3xl obsidian-surface arch-corner-frame mb-20">
          <div className="text-center mb-10">
            <span className="mono-tag text-xs text-[#EBD082] block">
              {isAr ? 'تحالف البنية التحتية' : 'INFRASTRUCTURE ALLIANCE'}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading text-[#F7F6F2] mt-1">
              {isAr ? 'شركاء البنية التحتية والمنصات المعتمدة' : 'Official Technology & Cloud Partners'}
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {TECH_ITEMS.map((t) => (
              <div
                key={t.number}
                className="p-5 rounded-2xl border border-[var(--line)] bg-[#070708] text-center flex flex-col items-center justify-center hover:border-[#D4AF37] transition-colors"
              >
                <div className="font-heading font-bold text-base text-[#F7F6F2] mb-1">
                  {t.name}
                </div>
                <div className="text-[10px] font-mono text-[var(--muted)]">
                  {isAr ? t.role.ar : t.role.en}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <FinalCta lang={lang} />
    </div>
  );
}

export default CompanyPageView;
