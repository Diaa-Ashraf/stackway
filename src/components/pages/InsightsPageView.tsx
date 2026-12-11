'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { INSIGHTS_ARTICLES } from '@/content/site-data';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card3D } from '@/components/ui/Card3D';
import { FinalCta } from '@/components/sections/FinalCta';
import { ArrowUpRight, Clock } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/components/motion/motion-variants';

interface InsightsPageViewProps {
  lang?: 'en' | 'ar';
}

export function InsightsPageView({ lang = 'en' }: InsightsPageViewProps) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: isAr ? `جميع المقالات (${INSIGHTS_ARTICLES.length})` : `All Insights (${INSIGHTS_ARTICLES.length})` },
    { id: 'copywriting', label: isAr ? 'كتابة المحتوى' : 'Copywriting' },
    { id: 'domains', label: isAr ? 'النطاقات والـ DNS' : 'Domains' },
  ];

  const filtered = INSIGHTS_ARTICLES.filter((a) => {
    if (activeCategory === 'all') return true;
    return a.category.en.toLowerCase() === activeCategory;
  });

  return (
    <div className="relative isolate overflow-hidden pt-28 pb-0 md:pt-40 bg-[var(--bg)] min-h-screen">
      <div aria-hidden="true" className="bg-grid mask-radial absolute inset-0 -z-10 opacity-55 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgba(212,175,55,0.12),transparent)]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          number="07"
          eyebrow={isAr ? 'مجلة الرؤى الهندسية' : 'EDITORIAL JOURNAL'}
          title={isAr ? 'ملاحظات حول بناء وتطوير المنتجات الرقمية.' : 'Notes on building digital products.'}
          subtitle={
            isAr
              ? 'مقالات عملية وأطر عمل مجربة كتبها مهندسونا حول كتابة النصوص الإعلانية، وتطوير الواجهات، وإدارة الخوادم.'
              : 'Actionable essays and proven frameworks written by our practitioners on conversion copy, frontend architecture, and hosting.'
          }
        />

        <div className="flex flex-wrap items-center gap-2 mb-12 p-2 rounded-2xl border border-[var(--line)] bg-[#0E0E10]/85 w-fit max-w-full">
          {categories.map((c) => {
            const isActive = activeCategory === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveCategory(c.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer tabular-nums ${
                  isActive
                    ? 'text-[#070708] bg-gradient-to-r from-[#EBD082] to-[#D4AF37] font-bold shadow-[0_6px_20px_-4px_rgba(212,175,55,0.45)]'
                    : 'text-[var(--muted)] hover:text-[#F7F6F2]'
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          variants={staggerContainer(0.06)}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-24 sm:mb-32"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((article, idx) => (
              <motion.div
                key={article.slug}
                layout
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.32 }}
              >
                <Link href={`${prefix}/insights/${article.slug}`} className="group block h-full">
                  <Card3D intensity={6} className="flex flex-col justify-between h-full p-6 sm:p-9 rounded-3xl arch-corner-frame">
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-6">
                        <span className="mono-tag text-[10px] px-2.5 py-1 rounded-full bg-[#070708] border border-[var(--line-strong)] text-[#EBD082] font-semibold">
                          {isAr ? article.category.ar : article.category.en}
                        </span>
                        <span className="text-[11px] font-mono text-[var(--muted)] flex items-center gap-1 tabular-nums">
                          <Clock size={12} />
                          <span>{article.readTime}</span>
                        </span>
                      </div>

                      <div className="font-mono text-3xl font-black text-[#D4AF37]/20 mb-2 tabular-nums">
                        0{idx + 1}
                      </div>

                      <h3 className="font-heading font-bold text-xl md:text-2xl text-[#F7F6F2] mb-4 leading-snug group-hover:text-[#EBD082] transition-colors">
                        {isAr ? article.title.ar : article.title.en}
                      </h3>

                      <p className="text-xs md:text-sm text-[var(--muted)] leading-relaxed mb-6">
                        {isAr ? article.excerpt.ar : article.excerpt.en}
                      </p>
                    </div>

                    <div className="relative z-10 pt-4 border-t border-[var(--line)] flex items-center justify-between text-xs font-mono text-[var(--muted)] group-hover:text-[#EBD082] transition-colors">
                      <span>{isAr ? 'قراءة المقال كاملاً' : 'Read full perspective'}</span>
                      <ArrowUpRight
                        size={14}
                        className="transform transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-hover:-translate-y-1 rtl:scale-x-[-1]"
                      />
                    </div>
                  </Card3D>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <FinalCta lang={lang} />
    </div>
  );
}

export default InsightsPageView;
