'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TECH_ITEMS, TechItem } from '@/content/site-data';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card3D } from '@/components/ui/Card3D';
import { Server, Shield, Cpu, Cloud, Terminal, Lock } from 'lucide-react';

interface TechnologyProps {
  lang?: 'en' | 'ar';
}

const TECH_ICONS = [Server, Shield, Terminal, Cloud, Cpu, Lock];

export function Technology({ lang = 'en' }: TechnologyProps) {
  const isAr = lang === 'ar';
  const [activeIdx, setActiveIdx] = useState(0);

  const activeTech: TechItem = TECH_ITEMS[activeIdx] || TECH_ITEMS[0];
  const ActiveIcon = TECH_ICONS[activeIdx] || Server;

  return (
    <section className="py-24 md:py-32 border-b border-[var(--line)] bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          number="06"
          eyebrow={isAr ? 'البنية التقنية المعتمدة' : 'TECHNOLOGY MATRIX'}
          title={isAr ? 'مبنية على أسس برمجية مجربة عالمياً.' : 'Built on proven infrastructure.'}
          subtitle={
            isAr
              ? 'المنصات والخوادم التي ندير عملياتنا عليها يومياً، تم اختيارها بعناية لتحقيق أقصى استقرار وأمان وتوسع.'
              : 'The enterprise platforms we run on daily, chosen for stability, isolation, and effortless scale.'
          }
        />

        {/* Asymmetric Architectural Stack Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Stacked 3D Platform Plates */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3.5">
            {TECH_ITEMS.map((item, idx) => {
              const isSelected = idx === activeIdx;
              const Icon = TECH_ICONS[idx] || Server;
              return (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`text-start p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-4 ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#1C1C21] to-[#0E0E10] border-[#D4AF37] shadow-[0_14px_30px_-10px_rgba(212,175,55,0.32)] -translate-y-0.5'
                      : 'bg-[#0E0E10]/85 border-[var(--line)] hover:border-[#D4AF37]/50 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-mono text-[11px] font-bold text-[#EBD082] tabular-nums">
                      {item.number}
                    </span>
                    <Icon size={16} className={isSelected ? 'text-[#EBD082]' : 'text-[var(--muted)]'} />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-base sm:text-lg text-[#F7F6F2]">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-[var(--muted)] line-clamp-1 mt-0.5">
                      {isAr ? item.role.ar : item.role.en}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Elevated 3D Technical Dossier Spotlight */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTech.number}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <Card3D intensity={5} className="h-full p-6 sm:p-10 md:p-12 rounded-3xl arch-corner-frame flex flex-col justify-between">
                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] pb-5">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#EBD082] to-[#D4AF37] text-[#070708] flex items-center justify-center shadow-[0_10px_24px_rgba(212,175,55,0.35)]">
                          <ActiveIcon size={22} />
                        </div>
                        <div>
                          <span className="mono-tag text-[11px] text-[#EBD082] font-bold block tabular-nums">
                            {isAr ? `منصة ${activeTech.number} من 06` : `PLATFORM ${activeTech.number} OF 06`}
                          </span>
                          <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#F7F6F2]">
                            {activeTech.name}
                          </h3>
                        </div>
                      </div>

                      <span className="mono-tag text-[10px] px-3 py-1 rounded-full bg-[#070708] border border-[var(--line-strong)] text-[#EBD082] hidden sm:inline-block">
                        {isAr ? 'معيار مؤسسي' : 'ENTERPRISE GRADE'}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <p className="font-heading font-semibold text-lg sm:text-xl text-[#D4D4D8]">
                        {isAr ? activeTech.role.ar : activeTech.role.en}
                      </p>
                      <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed max-w-2xl">
                        {isAr ? activeTech.description.ar : activeTech.description.en}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 pt-6 mt-8 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[var(--muted)]">
                    <span>{isAr ? 'مُدار ومراقب على مدار الساعة' : '24/7 MONITORED RUNTIME'}</span>
                    <span className="text-[#EBD082] tabular-nums">99.99% AVAILABILITY</span>
                  </div>
                </Card3D>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
