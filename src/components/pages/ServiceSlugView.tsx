'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { SERVICES_LIST, PROJECTS_LIST, PROCESS_STAGES } from '@/content/site-data';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Card3D } from '@/components/ui/Card3D';
import { FinalCta } from '@/components/sections/FinalCta';
import { ArrowLeft, Check } from 'lucide-react';

interface ServiceSlugViewProps {
  slug: string;
  lang?: 'en' | 'ar';
}

export function ServiceSlugView({ slug, lang = 'en' }: ServiceSlugViewProps) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';

  const service = SERVICES_LIST.find((s) => s.slug === slug);
  if (!service) {
    notFound();
  }

  const relatedProjects = PROJECTS_LIST.slice(0, 2);

  return (
    <div className="relative isolate overflow-hidden pt-28 pb-0 md:pt-40 bg-[var(--bg)] min-h-screen">
      <div aria-hidden="true" className="bg-grid mask-radial absolute inset-0 -z-10 opacity-55 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgba(212,175,55,0.12),transparent)]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, x: isAr ? 10 : -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-6 sm:mb-8"
        >
          <Link
            href={`${prefix}/services`}
            className="inline-flex items-center gap-2 text-xs font-mono text-[var(--muted)] hover:text-[#EBD082] transition-colors"
          >
            <ArrowLeft size={14} className="rtl:rotate-180" />
            <span>{isAr ? 'العودة إلى جميع الخدمات' : 'Back to all capabilities'}</span>
          </Link>
        </motion.div>

        {/* Architectural Spec Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-14 sm:mb-20"
        >
          <Card3D intensity={3} className="p-6 sm:p-10 md:p-14 rounded-3xl arch-corner-frame overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="flex items-center gap-3">
                  <span className="mono-tag text-xs font-bold text-[#EBD082] px-3 py-1 rounded-full bg-[#070708] border border-[var(--line-strong)] tabular-nums">
                    {service.number} · {service.code}
                  </span>
                  <span className="mono-tag text-xs text-[var(--muted)]">
                    {isAr ? service.groupName.ar : service.groupName.en}
                  </span>
                </div>

                <h1 className="hero-h1 text-[#F7F6F2]">
                  {isAr ? service.title.ar : service.title.en}
                </h1>

                <p className="text-base sm:text-lg md:text-2xl text-[#EBD082] font-medium leading-relaxed">
                  {isAr ? service.subtitle.ar : service.subtitle.en}
                </p>

                <p className="text-xs sm:text-base text-[var(--muted)] leading-relaxed font-sans">
                  {isAr ? service.description.ar : service.description.en}
                </p>
              </div>

              <div className="lg:col-span-4 p-6 rounded-2xl border border-[var(--line)] bg-[#070708]/95 space-y-4">
                <span className="mono-tag text-[10px] text-[#EBD082] block">
                  {isAr ? 'ابدأ التنفيذ الآن' : 'DISCIPLINE ACTION'}
                </span>
                <Button href={`${prefix}/start`} variant="primary" size="lg" className="w-full justify-center">
                  {isAr ? 'طلب خطة التنفيذ' : 'Initiate Scope'}
                </Button>
                <Button href={`${prefix}/work`} variant="secondary" size="md" className="w-full justify-center">
                  {isAr ? 'معرض الأعمال' : 'Portfolio Exhibition'}
                </Button>
              </div>
            </div>
          </Card3D>
        </motion.div>

        {/* Technical Scope & Deliverables */}
        <div className="mb-20 sm:mb-28">
          <SectionHeader
            number="01"
            eyebrow={isAr ? 'نطاق العمل والتسليم' : 'TECHNICAL DELIVERABLES'}
            title={isAr ? 'مخرجات العمل المشمولة بدقة.' : 'Technical Scope & Deliverables'}
            subtitle={
              isAr
                ? 'لا وعود عامة مبهمة. هذه هي العناصر الهندسية المحددة التي نقوم بتسليمها في كل مشروع.'
                : 'Exact engineering deliverables, production assets, and warranties included.'
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(isAr ? service.deliverables.ar : service.deliverables.en).map((item, idx) => (
              <Card3D key={idx} intensity={5} className="group p-6 sm:p-7 rounded-2xl arch-corner-frame flex items-start gap-4">
                <div className="relative z-10 w-9 h-9 rounded-xl bg-[#070708] border border-[var(--line-strong)] text-[#EBD082] flex items-center justify-center shrink-0 mt-0.5">
                  <Check size={18} />
                </div>
                <div className="relative z-10">
                  <h4 className="font-heading font-bold text-base sm:text-lg text-[#F7F6F2] mb-1.5 group-hover:text-[#EBD082] transition-colors">
                    {item}
                  </h4>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">
                    {isAr
                      ? 'مبني وفق أعلى المعايير القياسية مع مراجعات أداء واختبارات ضغط معتمدة.'
                      : 'Built according to strict industry specifications, tested for edge cases and performance.'}
                  </p>
                </div>
              </Card3D>
            ))}
          </div>
        </div>

        {/* Execution Timeline */}
        <div className="mb-20 sm:mb-28 p-6 sm:p-10 md:p-12 rounded-3xl obsidian-surface arch-corner-frame">
          <div className="mb-8">
            <span className="mono-tag text-xs text-[#EBD082] tracking-wider block">
              {isAr ? 'مسار التنفيذ' : 'EXECUTION TIMELINE'}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading text-[#F7F6F2] mt-1">
              {isAr ? 'كيف يتم تنفيذ هذا التخصص خطوة بخطوة:' : 'How this capability unfolds:'}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {PROCESS_STAGES.map((s) => (
              <div
                key={s.step}
                className="p-5 rounded-2xl border border-[var(--line)] bg-[#070708] flex flex-col justify-between hover:border-[#D4AF37]/60 transition-colors"
              >
                <div className="font-mono text-xs font-bold text-[#EBD082] mb-2 tabular-nums">
                  {s.step}
                </div>
                <div className="font-heading font-bold text-sm text-[#F7F6F2] mb-1">
                  {isAr ? s.title.ar : s.title.en}
                </div>
                <div className="text-[11px] text-[var(--muted)]">
                  {isAr ? s.output.ar : s.output.en}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Related Case Studies (when projects exist) */}
        {relatedProjects.length > 0 && (
          <div className="mb-20 sm:mb-28">
            <SectionHeader
              number="02"
              eyebrow={isAr ? 'مشاريع حية' : 'FEATURED DEPLOYMENTS'}
              title={isAr ? 'أعمال مرتبطة بهذا التخصص' : 'Selected work leveraging this discipline'}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedProjects.map((p) => (
                <Link key={p.id} href={`${prefix}/work/${p.slug}`} className="group block">
                  <Card3D intensity={5} className="rounded-3xl overflow-hidden arch-corner-frame">
                    <div className="relative h-64 bg-[#070708] overflow-hidden">
                      {p.image && (
                        <Image
                          src={p.image}
                          alt={isAr ? p.title.ar : p.title.en}
                          fill
                          className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      )}
                    </div>
                    <div className="relative z-10 p-7 sm:p-8">
                      <span className="mono-tag text-xs text-[#EBD082] font-bold mb-2 block tabular-nums">
                        {isAr ? 'مشروع / ' : 'CASE / '}{p.number}
                      </span>
                      <h4 className="text-xl sm:text-2xl font-bold font-heading text-[#F7F6F2] mb-2 group-hover:text-[#EBD082] transition-colors">
                        {isAr ? p.title.ar : p.title.en}
                      </h4>
                      <p className="text-xs sm:text-sm text-[var(--muted)] line-clamp-2">
                        {isAr ? p.summary.ar : p.summary.en}
                      </p>
                    </div>
                  </Card3D>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <FinalCta lang={lang} />
    </div>
  );
}

export default ServiceSlugView;
