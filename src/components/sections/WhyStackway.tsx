'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { WHY_POINTS, STATS_LIST } from '@/content/site-data';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card3D } from '@/components/ui/Card3D';
import { Cpu, Gauge, ShieldCheck, Layers, Headphones, Handshake } from 'lucide-react';

interface WhyStackwayProps {
  lang?: 'en' | 'ar';
}

const POINT_ICONS = [Cpu, Gauge, ShieldCheck, Layers, Headphones, Handshake];

function StatCounter({
  target,
  label,
}: {
  target: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState('0');

  useEffect(() => {
    if (!isInView) return;

    if (target.includes('/')) {
      setDisplayValue(target);
      return;
    }

    const num = parseInt(target, 10);
    if (isNaN(num)) {
      setDisplayValue(target);
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(num.toString());
      return;
    }

    let rafId = 0;
    const duration = 1400;
    const startTime = performance.now();

    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.floor(ease * num);
      setDisplayValue(current.toString());

      if (progress < 1) {
        rafId = requestAnimationFrame(update);
      } else {
        setDisplayValue(num.toString());
      }
    };

    rafId = requestAnimationFrame(update);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isInView, target]);

  return (
    <div ref={ref} className="p-6 sm:p-8 bg-[#0E0E10] text-center flex flex-col justify-center">
      <div className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#F7F6F2] mb-2 tracking-tight tabular-nums">
        {displayValue}
        {target !== '24/7' && <span className="gold-metallic-text">+</span>}
      </div>
      <div className="text-xs md:text-sm text-[var(--muted)] font-medium leading-relaxed max-w-[14rem] mx-auto">
        {label}
      </div>
    </div>
  );
}

export function WhyStackway({ lang = 'en' }: WhyStackwayProps) {
  const isAr = lang === 'ar';

  return (
    <section className="py-24 md:py-32 border-b border-[var(--line)] bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14 sm:space-y-20">
        <SectionHeader
          number="05"
          eyebrow={isAr ? 'المعيار الهندسي' : 'WHY STACKWAY'}
          title={isAr ? 'ما تحصل عليه عند العمل معنا.' : 'What you get when you work with us.'}
          subtitle={
            isAr
              ? 'نهج هندسي رصين يجمع بين جودة الكود البرمجي وصلابة البنية التحتية، لتحقيق نتائج أعمال قابلة للقياس.'
              : 'A disciplined, engineering-first partnership built for lasting scale and zero compromise.'
          }
          className="mb-0 md:mb-0"
        />

        {/* Top Seamless 4-Column Kinetic Metric Pedestal */}
        <div className="rounded-3xl obsidian-surface arch-corner-frame overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--line)]">
            {STATS_LIST.map((stat, i) => (
              <StatCounter
                key={i}
                target={stat.value}
                label={isAr ? stat.label.ar : stat.label.en}
              />
            ))}
          </div>
        </div>

        {/* Asymmetric Split Editorial Manifesto + 6 Interlocking 3D Tiles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="p-6 sm:p-8 rounded-3xl obsidian-surface space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--line-strong)] bg-[#070708] font-mono text-[11px] text-[#EBD082]">
                <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]" />
                <span>{isAr ? 'فلسفة الفريق الواحد' : 'ONE ACCOUNTABLE TEAM'}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#F7F6F2] leading-snug">
                {isAr
                  ? 'نربط التصميم البرمجي بالخوادم السحابية تحت مسؤولية واحدة.'
                  : 'Code, cloud, and conversion owned by one senior team.'}
              </h3>

              <p className="text-sm text-[var(--muted)] leading-relaxed">
                {isAr
                  ? 'نحن لا نسلمك ملفات ونغادر. نلتزم بالسرعة، الأمان، والاستمرارية التشغيلية طوال رحلة نمو مشروعك.'
                  : 'We eliminate handoff gaps between designers, application engineers, and server infrastructure teams.'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_POINTS.map((pt, idx) => {
              const Icon = POINT_ICONS[idx] || Cpu;
              return (
                <motion.div
                  key={pt.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.06, duration: 0.4 }}
                >
                  <Card3D intensity={5} className="p-6 rounded-2xl h-full arch-corner-frame">
                    <div className="relative z-10 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-xl border border-[var(--line-strong)] bg-[#070708] text-[#EBD082] flex items-center justify-center">
                          <Icon size={18} />
                        </div>
                        <span className="font-mono text-xs font-bold text-[#EBD082] tabular-nums">
                          {pt.number}
                        </span>
                      </div>

                      <h4 className="font-heading font-bold text-lg text-[#F7F6F2]">
                        {isAr ? pt.title.ar : pt.title.en}
                      </h4>

                      <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                        {isAr ? pt.text.ar : pt.text.en}
                      </p>
                    </div>
                  </Card3D>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
