'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROCESS_STAGES, ProcessStage } from '@/content/site-data';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card3D } from '@/components/ui/Card3D';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

interface ProcessProps {
  lang?: 'en' | 'ar';
}

export function Process({ lang = 'en' }: ProcessProps) {
  const isAr = lang === 'ar';
  const [activeStage, setActiveStage] = useState(0);

  const stage: ProcessStage = PROCESS_STAGES[activeStage];

  const handlePrev = () => setActiveStage((p) => (p - 1 + PROCESS_STAGES.length) % PROCESS_STAGES.length);
  const handleNext = () => setActiveStage((p) => (p + 1) % PROCESS_STAGES.length);

  return (
    <section id="process" className="py-24 md:py-32 border-b border-[var(--line)] bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          number="03"
          eyebrow={isAr ? 'منهجية التنفيذ' : 'EXECUTION BLUEPRINT'}
          title={isAr ? 'من الفكرة حتى الإطلاق والريادة.' : 'From idea to launch.'}
          subtitle={
            isAr
              ? 'ست مراحل هندسية متسلسلة، تعرف دائماً أين نحن وما هي مخرجات كل مرحلة.'
              : "Six disciplined engineering stages. You always know what's happening and what ships next."
          }
          action={
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--line-strong)] bg-[#0E0E10] font-mono text-xs font-bold tabular-nums">
              <span className="text-[#EBD082]">{stage.step}</span>
              <span className="text-[var(--muted)]">/</span>
              <span className="text-[var(--muted)]">06</span>
            </div>
          }
        />

        {/* Horizontal 6-Phase Stepped Blueprint Grid */}
        <div className="relative mb-8">
          {/* Connecting Illuminated Gold Track on Desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 inset-x-10 h-px bg-gradient-to-r from-[var(--line)] via-[var(--line-strong)] to-[var(--line)] -z-10"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5 sm:gap-4">
            {PROCESS_STAGES.map((s, idx) => {
              const isActive = idx === activeStage;
              return (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`text-start p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 ${
                    isActive
                      ? 'bg-gradient-to-b from-[#1C1C21] to-[#0E0E10] border-[#D4AF37] shadow-[0_16px_34px_-12px_rgba(212,175,55,0.35)] -translate-y-1'
                      : 'bg-[#0E0E10]/85 border-[var(--line)] hover:border-[#D4AF37]/50 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold tabular-nums ${
                        isActive
                          ? 'bg-gradient-to-br from-[#EBD082] to-[#D4AF37] text-[#070708]'
                          : 'bg-[#070708] border border-[var(--line)] text-[var(--muted)]'
                      }`}
                    >
                      {s.step}
                    </span>
                    <span
                      className={`w-2 h-2 rotate-45 ${
                        isActive ? 'bg-[#EBD082] shadow-[0_0_8px_rgba(212,175,55,0.9)]' : 'bg-white/15'
                      }`}
                    />
                  </div>

                  <div>
                    <h3 className={`font-heading font-bold text-base ${isActive ? 'text-[#F7F6F2]' : 'text-[#D4D4D8]'}`}>
                      {isAr ? s.title.ar : s.title.en}
                    </h3>
                    <p className="text-[11px] text-[var(--muted)] mt-1 line-clamp-1">
                      {isAr ? s.output.ar : s.output.en}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width 3D Active Phase Blueprint Console */}
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.step}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <Card3D intensity={3} className="p-6 sm:p-10 md:p-12 rounded-3xl arch-corner-frame overflow-hidden">
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-[var(--line-strong)] bg-[#070708] text-[#EBD082] mono-tag text-xs font-semibold tabular-nums">
                    <span>{isAr ? `المرحلة ${stage.step} من 06` : `PHASE ${stage.step} OF 06`}</span>
                  </div>

                  <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold font-heading text-[#F7F6F2]">
                    {isAr ? stage.title.ar : stage.title.en}
                  </h3>

                  <p className="text-sm sm:text-lg text-[var(--muted)] leading-relaxed max-w-2xl">
                    {isAr ? stage.description.ar : stage.description.en}
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col justify-between gap-5 p-5 sm:p-6 rounded-2xl border border-[var(--line)] bg-[#070708]/95">
                  <div className="space-y-2">
                    <span className="mono-tag text-[10px] text-[var(--muted)] block">
                      {isAr ? 'مخرجات المرحلة المعتمدة' : 'VERIFIED DELIVERABLE'}
                    </span>
                    <div className="flex items-center gap-2.5 text-[#F7F6F2] font-heading font-bold text-base sm:text-lg">
                      <CheckCircle2 size={18} className="text-[#D4AF37] shrink-0" />
                      <span>{isAr ? stage.output.ar : stage.output.en}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between">
                    <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
                      {stage.step} / 06
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label={isAr ? 'المرحلة السابقة' : 'Previous phase'}
                        className="p-2 rounded-lg border border-[var(--line)] bg-[#0E0E10] text-[#F7F6F2] hover:border-[#D4AF37] transition-colors cursor-pointer"
                      >
                        <ArrowLeft size={14} className="rtl:rotate-180" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label={isAr ? 'المرحلة التالية' : 'Next phase'}
                        className="p-2 rounded-lg border border-[var(--line)] bg-[#0E0E10] text-[#F7F6F2] hover:border-[#D4AF37] transition-colors cursor-pointer"
                      >
                        <ArrowRight size={14} className="rtl:rotate-180" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Card3D>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
