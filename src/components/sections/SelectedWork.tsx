'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS_LIST, ProjectItem } from '@/content/site-data';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Card3D } from '@/components/ui/Card3D';
import { Check, ArrowRight, ArrowLeft, ArrowUpRight, ExternalLink, Layers } from 'lucide-react';

interface SelectedWorkProps {
  lang?: 'en' | 'ar';
}

export function SelectedWork({ lang = 'en' }: SelectedWorkProps) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';
  const [currentIndex, setCurrentIndex] = useState(0);

  const hasProjects = PROJECTS_LIST.length > 0;
  const currentProject: ProjectItem | undefined = hasProjects ? PROJECTS_LIST[currentIndex] : undefined;

  const handleSelect = (index: number) => {
    setCurrentIndex(index);
  };

  const handleNext = () => {
    if (!hasProjects) return;
    setCurrentIndex((prev) => (prev + 1) % PROJECTS_LIST.length);
  };

  const handlePrev = () => {
    if (!hasProjects) return;
    setCurrentIndex((prev) => (prev - 1 + PROJECTS_LIST.length) % PROJECTS_LIST.length);
  };

  useEffect(() => {
    if (!hasProjects) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        if (isAr) handlePrev();
        else handleNext();
      }
      if (e.key === 'ArrowLeft') {
        if (isAr) handleNext();
        else handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasProjects, isAr]);

  return (
    <section id="work" className="py-24 md:py-32 border-b border-[var(--line)] bg-transparent relative isolate overflow-hidden">
      {/* Subtle Metallic Gold Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/4 -z-10 h-96 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgba(212,175,55,0.09),transparent)]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
          <SectionHeader
            number="03"
            eyebrow={isAr ? 'أعمال ومشاريع مختارة' : 'SELECTED WORK'}
            title={isAr ? 'مشاريع حقيقية. نتائج ملموسة.' : 'Real projects. Real results.'}
            subtitle={
              isAr
                ? 'منصات ومواقع وأنظمة رقمية مصممة بهندسة متماسكة لتعمل بأعلى كفاءة واستقرار.'
                : 'Digital platforms and systems engineered for lasting performance and measurable scale.'
            }
            className="mb-0 md:mb-0"
          />

          <div className="mt-2 md:mt-0 flex flex-wrap items-center gap-2 sm:gap-3">
            {hasProjects && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={isAr ? 'المشروع السابق' : 'Previous project'}
                  className="p-2.5 sm:p-3 rounded-full border border-[var(--line)] bg-[#0E0E10] text-[#F7F6F2] hover:border-[#D4AF37] transition-colors cursor-pointer"
                >
                  <ArrowLeft size={16} className="rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={isAr ? 'المشروع التالي' : 'Next project'}
                  className="p-2.5 sm:p-3 rounded-full border border-[var(--line)] bg-[#0E0E10] text-[#F7F6F2] hover:border-[#D4AF37] transition-colors cursor-pointer"
                >
                  <ArrowRight size={16} className="rtl:rotate-180" />
                </button>
              </>
            )}
            <Link
              href={`${prefix}/work`}
              className="ms-2 sm:ms-3 text-xs sm:text-sm font-mono text-[var(--accent)] hover:text-[#EBD082] hover:underline inline-flex items-center gap-1"
            >
              <span>{isAr ? 'صفحة الأعمال' : 'Portfolio showcase'}</span>
              <ArrowUpRight size={14} className="rtl:scale-x-[-1]" />
            </Link>
          </div>
        </div>

        {!hasProjects || !currentProject ? (
          /* 3D Obsidian & Gold Showcase Vault when awaiting new projects */
          <Card3D intensity={4} className="rounded-3xl p-6 sm:p-10 md:p-14 overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Info */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--line-strong)] bg-[#070708] text-[11px] font-mono text-[#EBD082]">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
                  <span>{isAr ? 'معرض الأعمال ثلاثي الأبعاد // قيد التحديث' : '3D PORTFOLIO STAGE // CURATING NEW RELEASES'}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-[#F7F6F2] leading-tight">
                  {isAr
                    ? 'يتم حالياً تجهيز باقة المشاريع الجديدة للعرض التفاعلي.'
                    : 'Curating our next generation of flagship case studies.'}
                </h3>

                <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed max-w-xl">
                  {isAr
                    ? 'نقوم بتحديث معرض أعمالنا لإبراز أحدث المنصات والأنظمة الهندسية التي أطلقناها بأعلى معايير الأداء والتصميم ثلاثي الأبعاد.'
                    : 'We are updating our showcase vault with our latest bespoke platforms, enterprise systems, and high-conversion digital products.'}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Button href={`${prefix}/start`} variant="primary" size="md">
                    {isAr ? 'ابدأ مشروعك القادم معنا' : 'Start Your Project'}
                  </Button>
                  <Button href={`${prefix}/services`} variant="secondary" size="md">
                    {isAr ? 'استعراض الخدمات' : 'Explore Capabilities'}
                  </Button>
                </div>
              </div>

              {/* Right Isometric 3D Architectural Frame */}
              <div className="lg:col-span-5 flex items-center justify-center perspective-1200">
                <div
                  className="relative w-full max-w-sm aspect-[4/3] rounded-2xl border border-[var(--line-strong)] bg-[#070708] p-6 flex flex-col items-center justify-center shadow-[0_24px_60px_rgba(0,0,0,0.9)]"
                  style={{ transform: 'rotateX(10deg) rotateY(-12deg)', transformStyle: 'preserve-3d' }}
                >
                  <div
                    aria-hidden="true"
                    className="bg-grid absolute inset-0 opacity-60 rounded-2xl pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_50%_45%,rgba(212,175,55,0.2),transparent_70%)] pointer-events-none"
                  />

                  <div
                    className="relative z-10 w-16 h-16 rounded-2xl border border-[#D4AF37]/60 bg-gradient-to-br from-[#1C1C21] to-[#0B0B0D] flex items-center justify-center shadow-[0_14px_30px_rgba(212,175,55,0.25)] mb-4"
                    style={{ transform: 'translateZ(26px)' }}
                  >
                    <Layers size={28} className="text-[#EBD082]" />
                  </div>

                  <span
                    className="relative z-10 font-mono text-xs tracking-widest uppercase text-[#EBD082]"
                    style={{ transform: 'translateZ(18px)' }}
                  >
                    STACKWAY // 3D VAULT
                  </span>
                  <span
                    className="relative z-10 text-xs text-[var(--muted)] mt-1.5 text-center"
                    style={{ transform: 'translateZ(12px)' }}
                  >
                    {isAr ? 'جاهز لاستقبال دراسات الحالة الجديدة' : 'Ready for new flagship deployments'}
                  </span>
                </div>
              </div>
            </div>
          </Card3D>
        ) : (
          /* Active 2-Column 3D Showcase when PROJECTS_LIST is populated */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <Card3D intensity={4} className="lg:col-span-7 xl:col-span-8 rounded-3xl p-5 sm:p-7 md:p-9 flex flex-col justify-between">
              <div className="relative z-10 flex items-center justify-between pb-4 border-b border-[var(--line)] text-xs font-mono">
                <span className="text-[var(--muted)] font-semibold uppercase tracking-wider tabular-nums">
                  {isAr ? 'مشروع / ' : 'CASE / '}{currentProject.number}
                </span>
                <div className="flex items-center gap-2 text-[#EBD082] font-medium uppercase tracking-wider text-[11px] sm:text-xs">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
                  <span>{isAr ? currentProject.category.ar : currentProject.category.en}</span>
                </div>
              </div>

              {/* 3D Presentation Stage */}
              <div className="relative z-10 w-full h-56 sm:h-72 md:h-80 rounded-2xl bg-[#070708] border border-[var(--line)] my-6 flex items-center justify-center overflow-hidden perspective-1200">
                <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-45 pointer-events-none" />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none opacity-70"
                  style={{
                    background: `radial-gradient(ellipse 65% 55% at 50% 50%, ${currentProject.color || '#D4AF37'}28 0%, transparent 75%)`,
                  }}
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentProject.id}
                    initial={{ opacity: 0, scale: 0.92, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92, y: -12 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 flex items-center justify-center p-6 w-full h-full"
                  >
                    {currentProject.logo || currentProject.image ? (
                      <Image
                        src={currentProject.logo || currentProject.image}
                        alt={isAr ? currentProject.title.ar : currentProject.title.en}
                        width={320}
                        height={140}
                        className="object-contain max-h-[120px] sm:max-h-[150px] w-auto drop-shadow-[0_12px_32px_rgba(0,0,0,0.9)]"
                      />
                    ) : (
                      <span className="font-heading font-black text-3xl gold-metallic-text">
                        {isAr ? currentProject.title.ar : currentProject.title.en}
                      </span>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Details */}
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 pt-5 border-t border-[var(--line)]">
                <div className="md:col-span-7 space-y-4">
                  <h3 className="text-2xl sm:text-3xl font-bold font-heading text-[#F7F6F2]">
                    {isAr ? currentProject.title.ar : currentProject.title.en}
                  </h3>

                  <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed line-clamp-3">
                    {isAr ? currentProject.summary.ar : currentProject.summary.en}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Button href={`${prefix}/work/${currentProject.slug}`} variant="primary" size="sm">
                      {isAr ? 'تفاصيل المشروع' : 'View case study'}
                    </Button>
                    {currentProject.liveUrl && (
                      <Button href={currentProject.liveUrl} external variant="secondary" size="sm">
                        <span>{isAr ? 'زيارة الموقع مباشرة' : 'Visit live site'}</span>
                        <ExternalLink size={13} className="ms-1.5 opacity-80" />
                      </Button>
                    )}
                  </div>
                </div>

                <div className="md:col-span-5 p-4 rounded-xl bg-[#070708] border border-[var(--line)]">
                  <span className="mono-tag text-[10px] sm:text-[11px] font-bold text-[#EBD082] uppercase tracking-wider block mb-3">
                    // {isAr ? 'ما قمنا ببنائه وهندسته:' : 'WHAT WE BUILT'}
                  </span>
                  <div className="space-y-2">
                    {(isAr ? currentProject.whatWeBuilt.ar : currentProject.whatWeBuilt.en)
                      .slice(0, 3)
                      .map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-[var(--ink)]/90 leading-snug">
                          <Check size={14} className="text-[#D4AF37] shrink-0 mt-0.5" />
                          <span className="line-clamp-2">{item}</span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </Card3D>

            {/* Right Project Navigation Tabs */}
            <div className="lg:col-span-5 xl:col-span-4 rounded-3xl obsidian-surface p-2.5 sm:p-3">
              <div className="p-3 pb-2 border-b border-[var(--line)] mb-2 flex items-center justify-between">
                <span className="mono-tag text-xs font-mono text-[var(--muted)] uppercase tracking-wider">
                  {isAr ? '// قائمة المشروعات' : '// ALL CASE STUDIES'}
                </span>
                <span className="font-mono text-xs text-[#EBD082] tabular-nums">
                  {currentIndex + 1} / {PROJECTS_LIST.length}
                </span>
              </div>

              <div className="space-y-1.5 max-h-[620px] overflow-y-auto pe-1">
                {PROJECTS_LIST.map((proj, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => handleSelect(idx)}
                      className={`w-full text-start p-3 sm:p-3.5 rounded-xl border transition-all duration-200 flex items-center justify-between cursor-pointer group ${
                        isActive
                          ? 'border-[var(--line-strong)] bg-[#141417] shadow-[0_8px_24px_-8px_rgba(212,175,55,0.2)]'
                          : 'border-transparent hover:border-[var(--line)] hover:bg-[#141417]/60'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={`font-mono text-xs w-5 shrink-0 tabular-nums ${isActive ? 'text-[#EBD082] font-bold' : 'text-[var(--muted)]'}`}>
                          {proj.number}
                        </span>

                        <div className="min-w-0">
                          <div
                            className={`font-semibold text-xs sm:text-sm truncate transition-colors ${
                              isActive ? 'text-[#F7F6F2] font-bold' : 'text-[var(--ink)] group-hover:text-[#EBD082]'
                            }`}
                          >
                            {isAr ? proj.title.ar : proj.title.en}
                          </div>
                          <div className="text-[10px] sm:text-[11px] text-[var(--muted)] truncate">
                            {isAr ? proj.category.ar : proj.category.en}
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0 ms-2">
                        <ArrowRight
                          size={isActive ? 16 : 14}
                          className={`rtl:rotate-180 transition-colors ${
                            isActive ? 'text-[#EBD082]' : 'text-transparent group-hover:text-[var(--muted)]'
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
