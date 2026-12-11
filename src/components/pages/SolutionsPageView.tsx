'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SOLUTIONS_LIST } from '@/content/site-data';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Card3D } from '@/components/ui/Card3D';
import { FinalCta } from '@/components/sections/FinalCta';
import { Check, AlertCircle } from 'lucide-react';

interface SolutionsPageViewProps {
  lang?: 'en' | 'ar';
}

export function SolutionsPageView({ lang = 'en' }: SolutionsPageViewProps) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';
  const [activeIdx, setActiveIdx] = useState(0);

  const activeSolution = SOLUTIONS_LIST[activeIdx] || SOLUTIONS_LIST[0];

  return (
    <div className="relative isolate overflow-hidden pt-28 pb-0 md:pt-40 bg-[var(--bg)] min-h-screen">
      <div aria-hidden="true" className="bg-grid mask-radial absolute inset-0 -z-10 opacity-55 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgba(212,175,55,0.12),transparent)]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          number="02"
          eyebrow={isAr ? 'معماريات القطاعات' : 'INDUSTRY BLUEPRINTS'}
          title={isAr ? 'حلول برمجية مخصصة لقطاعك التجاري.' : 'Tailored systems built for your industry.'}
          subtitle={
            isAr
              ? 'نهندس ونبني حلولاً تعالج نقاط الاختناق في كل قطاع: من سرعة إتمام الشراء إلى أمان منصات SaaS وإدارة سلاسل الإمداد.'
              : 'Proven blueprints addressing industry-specific bottlenecks: high-scale commerce, multi-tenant isolation, and real-time logistics.'
          }
        />

        {/* Sector Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10">
          {SOLUTIONS_LIST.map((sol, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={sol.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`text-start p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-br from-[#1C1C21] to-[#0E0E10] border-[#D4AF37] shadow-[0_14px_30px_-10px_rgba(212,175,55,0.3)]'
                    : 'bg-[#0E0E10]/85 border-[var(--line)] hover:border-[#D4AF37]/50 opacity-80 hover:opacity-100'
                }`}
              >
                <span className="font-mono text-xs font-bold text-[#EBD082] block mb-1 tabular-nums">
                  {sol.number}
                </span>
                <span className="font-heading font-bold text-sm sm:text-base text-[#F7F6F2] line-clamp-2">
                  {isAr ? sol.title.ar : sol.title.en}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Industry 3D Blueprint Deck */}
        <div className="mb-20 sm:mb-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSolution.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
            >
              <Card3D intensity={3} className="p-6 sm:p-10 md:p-14 rounded-3xl arch-corner-frame grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-5 relative z-10">
                  <div className="flex items-center gap-3">
                    <span className="mono-tag text-xs font-bold text-[#EBD082] px-3 py-1 rounded-full bg-[#070708] border border-[var(--line-strong)] tabular-nums">
                      BLUEPRINT {activeSolution.number}
                    </span>
                    <span className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{isAr ? 'جاهز للتنفيذ' : 'Production-Ready'}</span>
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold font-heading text-[#F7F6F2]">
                    {isAr ? activeSolution.title.ar : activeSolution.title.en}
                  </h3>

                  <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                    {isAr ? activeSolution.subtitle.ar : activeSolution.subtitle.en}
                  </p>

                  <div className="pt-2">
                    <span className="mono-tag text-[10px] text-[var(--muted)] block mb-2 tracking-wider">
                      {isAr ? 'التقنيات الموصى بها' : 'RECOMMENDED STACK'}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeSolution.techStack.map((tech, i) => (
                        <span
                          key={i}
                          className="text-xs px-2.5 py-1 rounded-lg bg-[#070708] border border-[var(--line)] font-mono text-[#EBD082]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <Button href={`${prefix}/start`} variant="primary" size="md">
                      {isAr ? 'طلب استشارة لهذا القطاع' : 'Consult on this Solution'}
                    </Button>
                    <Button href={`${prefix}/services`} variant="secondary" size="md">
                      {isAr ? 'تصفح الخدمات' : 'Explore Services'}
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 bg-[#070708]/95 p-5 sm:p-7 md:p-8 rounded-2xl border border-[var(--line)] relative z-10">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-red-400 uppercase tracking-wider pb-2 border-b border-[var(--line)]">
                      <AlertCircle size={15} />
                      <span>{isAr ? 'التحديات والاختناقات الشائعة' : 'Industry Bottlenecks'}</span>
                    </div>
                    <ul className="space-y-3">
                      {(isAr ? activeSolution.challenges.ar : activeSolution.challenges.en).map((c, idx) => (
                        <li key={idx} className="text-xs text-[var(--muted)] leading-relaxed flex items-start gap-2.5">
                          <span className="text-red-400 font-bold shrink-0 mt-0.5">•</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#EBD082] uppercase tracking-wider pb-2 border-b border-[var(--line)]">
                      <Check size={15} />
                      <span>{isAr ? 'الحلول الهندسية من ستاك واي' : 'Stackway Engineering Fix'}</span>
                    </div>
                    <ul className="space-y-3">
                      {(isAr ? activeSolution.solutions.ar : activeSolution.solutions.en).map((s, idx) => (
                        <li key={idx} className="text-xs text-[#F7F6F2] font-medium leading-relaxed flex items-start gap-2.5">
                          <Check size={13} className="text-[#D4AF37] shrink-0 mt-0.5" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card3D>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <FinalCta lang={lang} />
    </div>
  );
}

export default SolutionsPageView;
