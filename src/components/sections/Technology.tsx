'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TECH_ITEMS, TechItem } from '@/content/site-data';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card3D } from '@/components/ui/Card3D';
import { fadeInUp, staggerContainer } from '@/components/motion/motion-variants';

interface TechnologyProps {
  lang?: 'en' | 'ar';
}

function TechCard({ item, lang }: { item: TechItem; lang: 'en' | 'ar' }) {
  const isAr = lang === 'ar';

  return (
    <motion.div variants={fadeInUp}>
      <Card3D intensity={7} className="p-5 sm:p-8 rounded-2xl h-full group cursor-default">
        <div className="relative z-10 flex flex-col justify-between h-full space-y-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-[#EBD082] px-2.5 py-1 rounded bg-[#070708] border border-[var(--line-strong)] tabular-nums">
              {item.number}
            </span>
            <span className="mono-tag text-[10px] text-[var(--muted)]">
              {isAr ? 'معيار مؤسسي' : 'ENTERPRISE_GRADE'}
            </span>
          </div>

          <div>
            <h3 className="font-heading font-extrabold text-2xl text-[var(--ink)] group-hover:text-[#EBD082] transition-colors mb-1">
              {item.name}
            </h3>
            <p className="text-xs font-mono font-medium text-[#D4D4D8] mb-3">
              {isAr ? item.role.ar : item.role.en}
            </p>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              {isAr ? item.description.ar : item.description.en}
            </p>
          </div>
        </div>
      </Card3D>
    </motion.div>
  );
}

export function Technology({ lang = 'en' }: TechnologyProps) {
  const isAr = lang === 'ar';

  return (
    <section className="py-24 md:py-32 border-b border-[var(--line)] bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          number="05"
          eyebrow={isAr ? 'البنية التقنية المعتمدة' : 'TECHNOLOGY'}
          title={isAr ? 'مبنية على أسس برمجية مجربة عالمياً.' : 'Built on proven infrastructure.'}
          subtitle={
            isAr
              ? 'المنصات والخوادم التي ندير عملياتنا عليها يومياً، تم اختيارها بعناية لتحقيق أقصى استقرار وأمان وتوسع.'
              : 'The platforms we run on every day, chosen for stability, security and scale.'
          }
        />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {TECH_ITEMS.map((item) => (
            <TechCard key={item.number} item={item} lang={lang} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
