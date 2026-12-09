'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROCESS_STAGES, ProcessStage } from '@/content/site-data';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card3D } from '@/components/ui/Card3D';

interface ProcessProps {
  lang?: 'en' | 'ar';
}

export function Process({ lang = 'en' }: ProcessProps) {
  const isAr = lang === 'ar';
  const [activeStage, setActiveStage] = useState(0);

  const stage: ProcessStage = PROCESS_STAGES[activeStage];

  return (
    <section id="process" className="py-24 md:py-32 border-b border-[var(--line)] bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16">
          <SectionHeader
            number="04"
            eyebrow={isAr ? 'منهجية ومراحل العمل' : 'PROCESS'}
            title={isAr ? 'من الفكرة حتى الإطلاق والريادة.' : 'From idea to launch.'}
            subtitle={
              isAr
                ? 'ست مراحل واضحة، يديرها فريق هندسي مسؤول. تعرف دائماً أين نحن وما هي الخطوة التالية.'
                : "Six stages, one accountable team. You always know what's happening and what comes next."
            }
            className="mb-0 md:mb-0"
          />

          {/* Dynamic Rolling Counter "01 / 06" */}
          <div className="mt-6 md:mt-0 px-5 py-2.5 rounded-full border border-[var(--line-strong)] bg-[#0E0E10] flex items-center gap-2 font-mono text-base font-bold shadow-lg tabular-nums self-start md:self-auto">
            <span className="text-[#EBD082]">{stage.step}</span>
            <span className="text-[var(--muted)]">/</span>
            <span className="text-[var(--muted)]">06</span>
          </div>
        </div>

        {/* Desktop Split Rail Layout */}
        <div className="hidden lg:grid grid-cols-12 gap-12 items-start">
          <div className="col-span-5 relative">
            <div className="absolute top-4 bottom-4 start-6 w-[2px] bg-[var(--line)] -z-0" />

            <div className="space-y-4 relative z-10">
              {PROCESS_STAGES.map((s, idx) => {
                const isActive = idx === activeStage;
                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    className={`w-full text-start p-4 rounded-2xl transition-all duration-300 flex items-center gap-5 cursor-pointer ${
                      isActive
                        ? 'obsidian-surface opacity-100'
                        : 'opacity-50 hover:opacity-90 hover:bg-[#141417]/60 border border-transparent'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-sm font-bold transition-colors shrink-0 tabular-nums ${
                        isActive
                          ? 'bg-gradient-to-br from-[#EBD082] to-[#D4AF37] text-[#070708] shadow-[0_4px_16px_rgba(212,175,55,0.4)]'
                          : 'bg-[#070708] border border-[var(--line)] text-[var(--muted)]'
                      }`}
                    >
                      {s.step}
                    </div>

                    <div>
                      <h4 className="font-heading font-bold text-base text-[var(--ink)]">
                        {isAr ? s.title.ar : s.title.en}
                      </h4>
                      <p className="text-xs text-[var(--muted)] line-clamp-1">
                        {isAr ? s.output.ar : s.output.en}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: 3D Stage Detail Spotlight Card */}
          <div className="col-span-7 sticky top-32 perspective-1200">
            <AnimatePresence mode="wait">
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card3D intensity={5} className="p-10 md:p-14 rounded-3xl overflow-hidden">
                  <div className="absolute -bottom-10 end-4 text-[180px] font-mono font-black text-[#D4AF37]/[0.05] select-none pointer-events-none leading-none tabular-nums">
                    {stage.step}
                  </div>

                  <div className="relative z-10 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--line-strong)] bg-[var(--accent-light)] text-[#EBD082] mono-tag text-xs font-semibold tabular-nums">
                      {isAr ? `المرحلة // ${stage.step} من 06` : `STAGE // ${stage.step} OF 06`}
                    </div>

                    <h3 className="text-3xl md:text-5xl font-bold font-heading text-[var(--ink)]">
                      {isAr ? stage.title.ar : stage.title.en}
                    </h3>

                    <p className="text-lg md:text-xl text-[var(--muted)] leading-relaxed max-w-xl">
                      {isAr ? stage.description.ar : stage.description.en}
                    </p>

                    <motion.div
                      initial={{ opacity: 0, x: isAr ? 12 : -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12, duration: 0.3 }}
                      className="pt-4"
                    >
                      <div className="inline-flex items-center gap-3 p-3.5 rounded-2xl border border-[var(--line)] bg-[#070708] shadow-xs">
                        <div className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
                        <span className="mono-tag text-xs text-[var(--muted)]">
                          {isAr ? 'المخرجات المعتمدة:' : 'DELIVERABLE OUTPUT:'}
                        </span>
                        <span className="font-heading font-bold text-xs md:text-sm text-[var(--ink)]">
                          {isAr ? stage.output.ar : stage.output.en}
                        </span>
                      </div>
                    </motion.div>
                  </div>
                </Card3D>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="lg:hidden space-y-5">
          {PROCESS_STAGES.map((s) => (
            <div
              key={s.step}
              className="p-6 rounded-2xl obsidian-surface space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="mono-tag text-xs font-bold text-[#EBD082] tabular-nums">
                  {s.step} / 06
                </span>
                <span className="mono-tag text-[10px] px-2.5 py-0.5 rounded bg-[#070708] border border-[var(--line)] text-[var(--muted)]">
                  {isAr ? s.output.ar : s.output.en}
                </span>
              </div>
              <h4 className="font-heading font-bold text-xl text-[var(--ink)]">
                {isAr ? s.title.ar : s.title.en}
              </h4>
              <p className="text-sm text-[var(--muted)] leading-relaxed">
                {isAr ? s.description.ar : s.description.en}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
