'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS_LIST, ProjectItem } from '@/content/site-data';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Card3D } from '@/components/ui/Card3D';
import { Check, ArrowRight, ArrowLeft, ArrowUpRight, ExternalLink, Layers, Cpu, ShieldCheck } from 'lucide-react';

interface SelectedWorkProps {
  lang?: 'en' | 'ar';
}

export function SelectedWork({ lang = 'en' }: SelectedWorkProps) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';
  const [currentIndex, setCurrentIndex] = useState(0);

  const hasProjects = PROJECTS_LIST.length > 0;
  const currentProject: ProjectItem | undefined = hasProjects ? PROJECTS_LIST[currentIndex] : undefined;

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

  const vaultTracks = [
    {
      code: '01',
      title: isAr ? 'الأنظمة المؤسسية' : 'Enterprise Systems',
      desc: isAr ? 'منصات SaaS وأنظمة إدارة الموارد عالية التوافر.' : 'High-availability SaaS platforms & internal engines.',
      icon: Cpu,
      tilt: 'rotateX(10deg) rotateY(-10deg)',
    },
    {
      code: '02',
      title: isAr ? 'البنية السحابية' : 'Cloud Platforms',
      desc: isAr ? 'خوادم NVMe معزولة واستقرار تشغيلي مستمر.' : 'Isolated NVMe compute & resilient cloud workloads.',
      icon: Layers,
      tilt: 'rotateX(8deg) rotateY(0deg) translateZ(16px)',
    },
    {
      code: '03',
      title: isAr ? 'التجارة الرقمية' : 'Digital Commerce',
      desc: isAr ? 'متاجر فائقة السرعة ومصممة لتعظيم التحويل.' : 'Sub-second storefronts engineered for conversion.',
      icon: ShieldCheck,
      tilt: 'rotateX(10deg) rotateY(10deg)',
    },
  ];

  return (
    <section id="work" className="py-24 md:py-32 border-b border-[var(--line)] bg-transparent relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/4 -z-10 h-96 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgba(212,175,55,0.09),transparent)]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          number="03"
          eyebrow={isAr ? 'معرض الأعمال الثلاثي الأبعاد' : 'EXHIBITION STAGE'}
          title={isAr ? 'مشاريع حقيقية. نتائج ملموسة.' : 'Real projects. Real results.'}
          subtitle={
            isAr
              ? 'منصات ومواقع وأنظمة رقمية مصممة بهندسة متماسكة لتعمل بأعلى كفاءة واستقرار.'
              : 'Digital platforms and systems engineered for lasting performance and measurable scale.'
          }
          action={
            <Link
              href={`${prefix}/work`}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#EBD082] hover:underline"
            >
              <span>{isAr ? 'فتح معرض الأعمال' : 'Open exhibition'}</span>
              <ArrowUpRight size={14} className="rtl:scale-x-[-1]" />
            </Link>
          }
        />

        {!hasProjects || !currentProject ? (
          /* 3D Architectural Exhibition Stage (Ready for new projects) */
          <Card3D intensity={3} className="rounded-3xl p-6 sm:p-10 md:p-14 arch-corner-frame overflow-hidden">
            <div className="relative z-10 space-y-10">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[var(--line)] pb-8">
                <div className="space-y-3 max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--line-strong)] bg-[#070708] text-[11px] font-mono text-[#EBD082]">
                    <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
                    <span>{isAr ? 'منصة العرض الجديدة · قيد التجهيز' : 'EXHIBITION VAULT · CURATING NEW RELEASES'}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-[#F7F6F2] leading-tight">
                    {isAr
                      ? 'يتم الآن تجهيز باقة المشاريع الجديدة للعرض التفاعلي.'
                      : 'Curating our next flagship portfolio releases.'}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Button href={`${prefix}/start`} variant="primary" size="md">
                    {isAr ? 'ابدأ مشروعك القادم' : 'Start Your Project'}
                  </Button>
                  <Button href={`${prefix}/services`} variant="secondary" size="md">
                    {isAr ? 'القدرات الهندسية' : 'Capabilities'}
                  </Button>
                </div>
              </div>

              {/* Three Angled 3D Preview Monoliths */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 perspective-1200">
                {vaultTracks.map((track) => {
                  const Icon = track.icon;
                  return (
                    <div
                      key={track.code}
                      style={{ transform: track.tilt, transformStyle: 'preserve-3d' }}
                      className="p-6 rounded-2xl border border-[var(--line-strong)] bg-gradient-to-b from-[#141417] to-[#08080A] shadow-[0_24px_50px_-15px_rgba(0,0,0,0.9)] space-y-4 transition-transform duration-300 hover:translate-y-[-4px]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-[#EBD082] tabular-nums">
                          {track.code}
                        </span>
                        <div className="w-10 h-10 rounded-xl border border-[var(--line-strong)] bg-[#070708] text-[#EBD082] flex items-center justify-center">
                          <Icon size={18} />
                        </div>
                      </div>
                      <h4 className="font-heading font-bold text-lg text-[#F7F6F2]">{track.title}</h4>
                      <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">{track.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card3D>
        ) : (
          /* Active 3D Architectural Exhibition Stage when PROJECTS_LIST is populated */
          <div className="space-y-6">
            <Card3D intensity={4} className="rounded-3xl p-5 sm:p-8 md:p-10 arch-corner-frame">
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* 3D Visual Stage */}
                <div className="lg:col-span-7 relative h-64 sm:h-80 md:h-96 rounded-2xl bg-[#070708] border border-[var(--line)] flex items-center justify-center overflow-hidden perspective-1200">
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
                      initial={{ opacity: 0, scale: 0.94, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.94, y: -10 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="relative z-10 flex items-center justify-center p-6 w-full h-full"
                    >
                      {currentProject.logo || currentProject.image ? (
                        <Image
                          src={currentProject.logo || currentProject.image}
                          alt={isAr ? currentProject.title.ar : currentProject.title.en}
                          width={360}
                          height={180}
                          className="object-contain max-h-[140px] sm:max-h-[180px] w-auto drop-shadow-[0_14px_34px_rgba(0,0,0,0.9)]"
                        />
                      ) : (
                        <span className="font-heading font-black text-3xl gold-metallic-text">
                          {isAr ? currentProject.title.ar : currentProject.title.en}
                        </span>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Details */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="flex items-center justify-between border-b border-[var(--line)] pb-3 font-mono text-xs">
                    <span className="text-[#EBD082] font-bold tabular-nums">{currentProject.number}</span>
                    <span className="text-[var(--muted)]">
                      {isAr ? currentProject.category.ar : currentProject.category.en}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#F7F6F2]">
                    {isAr ? currentProject.title.ar : currentProject.title.en}
                  </h3>

                  <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                    {isAr ? currentProject.summary.ar : currentProject.summary.en}
                  </p>

                  <div className="space-y-2 pt-1">
                    {(isAr ? currentProject.whatWeBuilt.ar : currentProject.whatWeBuilt.en)
                      .slice(0, 3)
                      .map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-[#D4D4D8]">
                          <Check size={14} className="text-[#D4AF37] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                  </div>

                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    <Button href={`${prefix}/work/${currentProject.slug}`} variant="primary" size="sm">
                      {isAr ? 'دراسة المشروع' : 'View case study'}
                    </Button>
                    {currentProject.liveUrl && (
                      <Button href={currentProject.liveUrl} external variant="secondary" size="sm">
                        <span>{isAr ? 'الموقع الحي' : 'Visit live'}</span>
                        <ExternalLink size={13} className="ms-1.5 opacity-80" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card3D>

            {/* Bottom Dock Controls & Horizontal Selector */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-3 rounded-2xl obsidian-surface">
              <div className="flex items-center gap-2 overflow-x-auto max-w-full no-scrollbar px-1">
                {PROJECTS_LIST.map((proj, idx) => {
                  const active = idx === currentIndex;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                        active
                          ? 'bg-gradient-to-r from-[#EBD082] to-[#D4AF37] text-[#070708] font-bold'
                          : 'text-[var(--muted)] hover:text-[#F7F6F2] bg-[#070708]'
                      }`}
                    >
                      <span className="font-mono me-1.5 tabular-nums">{proj.number}</span>
                      <span>{isAr ? proj.title.ar : proj.title.en}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={isAr ? 'المشروع السابق' : 'Previous project'}
                  className="p-2.5 rounded-xl border border-[var(--line)] bg-[#070708] text-[#F7F6F2] hover:border-[#D4AF37] transition-colors cursor-pointer"
                >
                  <ArrowLeft size={15} className="rtl:rotate-180" />
                </button>
                <span className="font-mono text-xs text-[#EBD082] px-2 tabular-nums">
                  {currentIndex + 1} / {PROJECTS_LIST.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={isAr ? 'المشروع التالي' : 'Next project'}
                  className="p-2.5 rounded-xl border border-[var(--line)] bg-[#070708] text-[#F7F6F2] hover:border-[#D4AF37] transition-colors cursor-pointer"
                >
                  <ArrowRight size={15} className="rtl:rotate-180" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
