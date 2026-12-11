'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICES_LIST, ServiceItem } from '@/content/site-data';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Card3D } from '@/components/ui/Card3D';
import { ArrowUpRight, Check, Cpu, Server, TrendingUp, Sparkles } from 'lucide-react';

interface WhatWeBuildProps {
  lang?: 'en' | 'ar';
}

type PillarKey = 'technology' | 'infrastructure' | 'growth' | 'brand';

export function WhatWeBuild({ lang = 'en' }: WhatWeBuildProps) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';

  const pillars: { key: PillarKey; num: string; labelEn: string; labelAr: string; icon: React.ElementType }[] = [
    { key: 'technology', num: '01', labelEn: 'Technology', labelAr: 'التكنولوجيا البرمجية', icon: Cpu },
    { key: 'infrastructure', num: '02', labelEn: 'Infrastructure', labelAr: 'البنية التحتية', icon: Server },
    { key: 'growth', num: '03', labelEn: 'Growth', labelAr: 'النمو والتسويق', icon: TrendingUp },
    { key: 'brand', num: '04', labelEn: 'Brand & Licensing', labelAr: 'الهوية والتراخيص', icon: Sparkles },
  ];

  const [activePillar, setActivePillar] = useState<PillarKey>('technology');
  const pillarServices = SERVICES_LIST.filter((s) => s.group === activePillar);
  const [selectedId, setSelectedId] = useState<string>(SERVICES_LIST[0].id);

  const activeService: ServiceItem =
    pillarServices.find((s) => s.id === selectedId) || pillarServices[0] || SERVICES_LIST[0];

  const handlePillarChange = (key: PillarKey) => {
    setActivePillar(key);
    const first = SERVICES_LIST.find((s) => s.group === key);
    if (first) setSelectedId(first.id);
  };

  return (
    <section id="services" className="py-24 md:py-32 border-b border-[var(--line)] bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          number="02"
          eyebrow={isAr ? 'محاور القدرات الهندسية' : 'CAPABILITY DECKS'}
          title={isAr ? 'أربعة محاور متكاملة للبناء والتشغيل والنمو.' : 'Four engineering pillars under one roof.'}
          subtitle={
            isAr
              ? 'اختر المحور ثم استعرض التخصصات الهندسية ومخرجات التسليم لكل خدمة.'
              : 'Select a core pillar to inspect every engineering capability and production deliverable.'
          }
          action={
            <Link
              href={`${prefix}/services`}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#EBD082] hover:underline tabular-nums"
            >
              <span>{isAr ? 'عرض جميع الخدمات (15)' : 'All 15 capabilities'}</span>
              <ArrowUpRight size={14} className="rtl:scale-x-[-1]" />
            </Link>
          }
        />

        {/* Top 4-Pillar Architectural Selector Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-10">
          {pillars.map((p) => {
            const isActive = p.key === activePillar;
            const Icon = p.icon;
            const count = SERVICES_LIST.filter((s) => s.group === p.key).length;

            return (
              <button
                key={p.key}
                type="button"
                onClick={() => handlePillarChange(p.key)}
                className={`text-start p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 ${
                  isActive
                    ? 'bg-gradient-to-br from-[#1C1C21] to-[#0E0E10] border-[#D4AF37] shadow-[0_14px_34px_-12px_rgba(212,175,55,0.35)]'
                    : 'bg-[#0E0E10]/80 border-[var(--line)] hover:border-[#D4AF37]/50'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                      isActive
                        ? 'bg-gradient-to-br from-[#EBD082] to-[#D4AF37] text-[#070708] border-[#EBD082]'
                        : 'bg-[#070708] text-[var(--muted)] border-[var(--line)]'
                    }`}
                  >
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] text-[#EBD082] block tabular-nums">
                      {p.num} · {count} {isAr ? 'خدمات' : 'SCOPES'}
                    </span>
                    <span className={`font-heading font-bold text-xs sm:text-sm md:text-base truncate block ${isActive ? 'text-[#F7F6F2]' : 'text-[#D4D4D8]'}`}>
                      {isAr ? p.labelAr : p.labelEn}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Asymmetric 3D Showcase Grid: Left Flagship Detail Deck + Right Staggered 3D Service Tiles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left 7 Cols: Featured Flagship 3D Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <Card3D intensity={5} className="h-full p-6 sm:p-8 md:p-10 rounded-3xl arch-corner-frame flex flex-col justify-between">
                  <div className="relative z-10 space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="mono-tag text-xs font-bold text-[#EBD082] px-3 py-1 rounded-full bg-[#070708] border border-[var(--line-strong)] tabular-nums">
                        {activeService.number} · {activeService.code}
                      </span>
                      <span className="mono-tag text-[11px] text-[var(--muted)]">
                        {isAr ? activeService.groupName.ar : activeService.groupName.en}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-[#F7F6F2] leading-tight">
                      {isAr ? activeService.title.ar : activeService.title.en}
                    </h3>

                    <p className="text-sm sm:text-base text-[#D4D4D8] font-medium leading-relaxed">
                      {isAr ? activeService.subtitle.ar : activeService.subtitle.en}
                    </p>

                    <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                      {isAr ? activeService.description.ar : activeService.description.en}
                    </p>

                    <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(isAr ? activeService.deliverables.ar : activeService.deliverables.en).map((item, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl border border-[var(--line)] bg-[#070708]/90 flex items-start gap-2.5 text-xs text-[#F7F6F2]"
                        >
                          <Check size={14} className="text-[#D4AF37] shrink-0 mt-0.5" />
                          <span className="leading-snug">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative z-10 pt-6 mt-6 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
                    <Button href={`${prefix}/services/${activeService.slug}`} variant="primary" size="md">
                      {isAr ? 'استعراض التفاصيل الكاملة' : 'Inspect Full Scope'}
                    </Button>
                    <Button href={`${prefix}/start`} variant="secondary" size="md">
                      {isAr ? 'طلب هذه الخدمة' : 'Request Scope'}
                    </Button>
                  </div>
                </Card3D>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right 5 Cols: Selectable 3D Discipline Tiles inside Active Pillar */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {pillarServices.map((svc) => {
              const isSelected = svc.id === activeService.id;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => setSelectedId(svc.id)}
                  className="text-start group block w-full cursor-pointer"
                >
                  <Card3D
                    intensity={6}
                    borderGlow={isSelected}
                    className={`p-5 rounded-2xl transition-all duration-200 ${
                      isSelected
                        ? 'ring-1 ring-[#D4AF37] bg-[#141417]'
                        : 'opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#EBD082] tabular-nums">
                            {svc.number}
                          </span>
                          <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#070708] border border-[var(--line)] text-[var(--muted)]">
                            {svc.code}
                          </span>
                        </div>
                        <h4 className="font-heading font-bold text-base sm:text-lg text-[#F7F6F2] group-hover:text-[#EBD082] transition-colors">
                          {isAr ? svc.title.ar : svc.title.en}
                        </h4>
                        <p className="text-xs text-[var(--muted)] line-clamp-2 leading-relaxed">
                          {isAr ? svc.subtitle.ar : svc.subtitle.en}
                        </p>
                      </div>

                      <span
                        className={`w-2.5 h-2.5 rotate-45 shrink-0 mt-1 transition-all ${
                          isSelected ? 'bg-[#EBD082] shadow-[0_0_10px_rgba(212,175,55,0.85)]' : 'bg-white/15'
                        }`}
                      />
                    </div>
                  </Card3D>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
