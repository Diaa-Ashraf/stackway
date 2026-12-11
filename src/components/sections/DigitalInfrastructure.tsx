'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DIGITAL_INFRASTRUCTURE_LAYERS } from '@/content/site-data';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card3D } from '@/components/ui/Card3D';
import { Button } from '@/components/ui/Button';
import { ArrowUpRight, Layers, Shield, Cpu, Database, Globe, BarChart3, CreditCard } from 'lucide-react';

interface DigitalInfrastructureProps {
  lang?: 'en' | 'ar';
}

const LAYER_ICONS = [Layers, Globe, CreditCard, Database, BarChart3, Shield, Cpu];

export function DigitalInfrastructure({ lang = 'en' }: DigitalInfrastructureProps) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';
  const [activeIndex, setActiveIndex] = useState(0);

  const activeLayer = DIGITAL_INFRASTRUCTURE_LAYERS[activeIndex] || DIGITAL_INFRASTRUCTURE_LAYERS[0];
  const ActiveIcon = LAYER_ICONS[activeIndex] || Layers;

  return (
    <section aria-label={isAr ? 'البنية التحتية الرقمية' : 'Digital infrastructure'} className="relative overflow-hidden py-24 md:py-32 border-b border-[var(--line)] bg-transparent">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 h-96 bg-[radial-gradient(ellipse_55%_55%_at_30%_50%,rgba(212,175,55,0.08),transparent)]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          number="01"
          eyebrow={isAr ? 'هندسة الطبقات المتكاملة' : 'THE STACKWAY ARCHITECTURE'}
          title={isAr ? 'سبع طبقات مترابطة تدير أعمالك.' : 'Seven interlocking layers behind every product.'}
          subtitle={
            isAr
              ? 'من الواجهات والتطبيقات حتى الخوادم السحابية والأمان: كل طبقة مصممة لتعمل بتناغم هندسي كامل.'
              : 'From customer-facing applications down to NVMe cloud compute and security isolation, engineered as one cohesive stack.'
          }
          action={
            <Link
              href={`${prefix}/services`}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#EBD082] hover:underline"
            >
              <span>{isAr ? 'استكشف كافة القدرات' : 'Explore all disciplines'}</span>
              <ArrowUpRight size={14} className="rtl:scale-x-[-1]" />
            </Link>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left / Start: 3D Isometric Stacked Architectural Slabs */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center py-6 sm:py-10 iso-stack-scene">
            <div className="w-full max-w-md space-y-2.5 sm:space-y-3">
              {DIGITAL_INFRASTRUCTURE_LAYERS.map((layer, idx) => {
                const isSelected = idx === activeIndex;
                const Icon = LAYER_ICONS[idx] || Layers;

                return (
                  <button
                    key={layer.number}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    style={{
                      transform: isSelected
                        ? 'perspective(1100px) rotateX(12deg) rotateY(-6deg) translateZ(18px) translateY(-2px)'
                        : 'perspective(1100px) rotateX(16deg) rotateY(-4deg) translateZ(0px)',
                    }}
                    className={`w-full text-start px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-4 cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-[#1C1C21] via-[#141417] to-[#0E0E10] border-[#D4AF37] shadow-[0_18px_40px_-10px_rgba(212,175,55,0.32),inset_0_1px_0_rgba(235,208,130,0.28)]'
                        : 'bg-[#0E0E10]/90 border-[var(--line)] hover:border-[#D4AF37]/45 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                          isSelected
                            ? 'bg-gradient-to-br from-[#EBD082] to-[#D4AF37] text-[#070708] border-[#EBD082]'
                            : 'bg-[#070708] text-[var(--muted)] border-[var(--line)]'
                        }`}
                      >
                        <Icon size={16} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={`font-mono text-[11px] font-bold tabular-nums ${isSelected ? 'text-[#EBD082]' : 'text-[var(--muted)]'}`}>
                            {layer.number}
                          </span>
                          <span className={`font-heading font-bold text-sm sm:text-base truncate ${isSelected ? 'text-[#F7F6F2]' : 'text-[#D4D4D8]'}`}>
                            {isAr ? layer.nameAr : layer.name}
                          </span>
                        </div>
                        <p className="text-[11px] sm:text-xs text-[var(--muted)] truncate">
                          {isAr ? layer.descAr : layer.desc}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`w-2 h-2 rotate-45 shrink-0 transition-all ${
                        isSelected ? 'bg-[#EBD082] scale-125 shadow-[0_0_10px_rgba(212,175,55,0.9)]' : 'bg-white/15'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right / End: 3D Architectural Layer Dossier */}
          <div className="lg:col-span-6">
            <Card3D intensity={5} className="rounded-3xl p-6 sm:p-10 md:p-12 arch-corner-frame">
              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] pb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#EBD082] to-[#D4AF37] text-[#070708] flex items-center justify-center shadow-[0_10px_28px_rgba(212,175,55,0.35)]">
                      <ActiveIcon size={22} />
                    </div>
                    <div>
                      <span className="mono-tag text-[11px] text-[#EBD082] font-bold block tabular-nums">
                        {isAr ? `الطبقة ${activeLayer.number} من 07` : `LAYER ${activeLayer.number} OF 07`}
                      </span>
                      <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#F7F6F2]">
                        {isAr ? activeLayer.nameAr : activeLayer.name}
                      </h3>
                    </div>
                  </div>

                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[var(--line)] bg-[#070708] font-mono text-[10px] text-[#EBD082]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
                    <span>{isAr ? 'مُدار بالكامل' : 'MANAGED'}</span>
                  </span>
                </div>

                <p className="text-lg sm:text-xl font-heading font-semibold text-[#F7F6F2] leading-snug">
                  {isAr ? activeLayer.descAr : activeLayer.desc}
                </p>

                <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                  {isAr ? activeLayer.detailAr : activeLayer.detail}
                </p>

                {/* Architectural Telemetry Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-2">
                  <div className="p-3.5 rounded-xl border border-[var(--line)] bg-[#070708]">
                    <span className="mono-tag text-[10px] text-[var(--muted)] block mb-1">
                      {isAr ? 'التكامل' : 'SYNC'}
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-bold text-[#EBD082]">
                      {isAr ? 'لحظي' : 'REAL-TIME'}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[var(--line)] bg-[#070708]">
                    <span className="mono-tag text-[10px] text-[var(--muted)] block mb-1">
                      {isAr ? 'الاعتمادية' : 'SLA'}
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-bold text-[#F7F6F2] tabular-nums">
                      99.99%
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[var(--line)] bg-[#070708]">
                    <span className="mono-tag text-[10px] text-[var(--muted)] block mb-1">
                      {isAr ? 'العزل' : 'SECURITY'}
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-bold text-emerald-400">
                      {isAr ? 'معزول' : 'ISOLATED'}
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Button href={`${prefix}/start`} variant="primary" size="md">
                    {isAr ? 'ابنِ بنيتك معنا' : 'Architect Your Stack'}
                  </Button>
                  <Button href={`${prefix}/solutions`} variant="secondary" size="md">
                    {isAr ? 'حلول القطاعات' : 'Industry Solutions'}
                  </Button>
                </div>
              </div>
            </Card3D>
          </div>
        </div>
      </div>
    </section>
  );
}
