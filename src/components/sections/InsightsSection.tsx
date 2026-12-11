'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { INSIGHTS_ARTICLES } from '@/content/site-data';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card3D } from '@/components/ui/Card3D';
import { ArrowUpRight, Clock } from 'lucide-react';
import { fadeInUp } from '@/components/motion/motion-variants';

interface InsightsSectionProps {
  lang?: 'en' | 'ar';
}

export function InsightsSection({ lang = 'en' }: InsightsSectionProps) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';

  const leadArticle = INSIGHTS_ARTICLES[0];
  const secondaryArticles = INSIGHTS_ARTICLES.slice(1);

  return (
    <section id="insights" className="py-24 md:py-32 border-b border-[var(--line)] bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          number="07"
          eyebrow={isAr ? 'مجلة الرؤى الهندسية' : 'EDITORIAL JOURNAL'}
          title={isAr ? 'ملاحظات حول بناء المنتجات الرقمية.' : 'Notes on building digital products.'}
          subtitle={
            isAr
              ? 'خبرات عملية وقواعد حاسمة في هندسة الواجهات، وكتابة المحتوى التسويقي، واختيار البنية التحتية.'
              : 'Hard-won perspectives on code, copywriting, architecture and digital distribution.'
          }
          action={
            <Link
              href={`${prefix}/insights`}
              className="text-xs sm:text-sm font-mono text-[#EBD082] hover:underline inline-flex items-center gap-1"
            >
              <span>{isAr ? 'تصفح الأرشيف الكامل' : 'All insights'}</span>
              <ArrowUpRight size={14} className="rtl:scale-x-[-1]" />
            </Link>
          }
        />

        {/* Editorial Magazine Layout: 7-col Lead Essay + 5-col Stacked Briefs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {leadArticle && (
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="lg:col-span-7"
            >
              <Link href={`${prefix}/insights/${leadArticle.slug}`} className="block h-full group">
                <Card3D intensity={5} className="h-full p-6 sm:p-10 md:p-12 rounded-3xl arch-corner-frame flex flex-col justify-between">
                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="mono-tag text-[11px] px-3 py-1 rounded-full bg-[#070708] border border-[var(--line-strong)] text-[#EBD082] font-bold">
                        {isAr ? leadArticle.category.ar : leadArticle.category.en}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--muted)] tabular-nums">
                        <Clock size={13} />
                        <span>{leadArticle.readTime}</span>
                      </span>
                    </div>

                    <div className="font-mono text-5xl sm:text-6xl font-black text-[#D4AF37]/15 select-none leading-none tabular-nums">
                      01
                    </div>

                    <h3 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#F7F6F2] leading-snug group-hover:text-[#EBD082] transition-colors">
                      {isAr ? leadArticle.title.ar : leadArticle.title.en}
                    </h3>

                    <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                      {isAr ? leadArticle.excerpt.ar : leadArticle.excerpt.en}
                    </p>
                  </div>

                  <div className="relative z-10 pt-6 mt-8 border-t border-[var(--line)] flex items-center justify-between text-xs font-mono text-[#EBD082]">
                    <span>{isAr ? 'قراءة المقال الرئيسي' : 'Read lead essay'}</span>
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-hover:-translate-y-1 rtl:scale-x-[-1]"
                    />
                  </div>
                </Card3D>
              </Link>
            </motion.div>
          )}

          <div className="lg:col-span-5 flex flex-col gap-6">
            {secondaryArticles.map((article, idx) => (
              <motion.div
                key={article.slug}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="flex-1"
              >
                <Link href={`${prefix}/insights/${article.slug}`} className="block h-full group">
                  <Card3D intensity={6} className="h-full p-6 sm:p-7 rounded-3xl flex flex-col justify-between">
                    <div className="relative z-10 space-y-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs font-bold text-[#EBD082] tabular-nums">
                            0{idx + 2}
                          </span>
                          <span className="mono-tag text-[10px] px-2.5 py-0.5 rounded-full bg-[#070708] border border-[var(--line)] text-[var(--muted)]">
                            {isAr ? article.category.ar : article.category.en}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-[var(--muted)] tabular-nums">
                          {article.readTime}
                        </span>
                      </div>

                      <h3 className="font-heading font-bold text-lg sm:text-xl text-[#F7F6F2] leading-snug group-hover:text-[#EBD082] transition-colors">
                        {isAr ? article.title.ar : article.title.en}
                      </h3>

                      <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed line-clamp-2">
                        {isAr ? article.excerpt.ar : article.excerpt.en}
                      </p>
                    </div>

                    <div className="relative z-10 pt-4 mt-4 border-t border-[var(--line)] flex items-center justify-between text-xs font-mono text-[var(--muted)] group-hover:text-[#EBD082]">
                      <span>{isAr ? 'قراءة التحليل' : 'Read brief'}</span>
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-hover:-translate-y-1 rtl:scale-x-[-1]"
                      />
                    </div>
                  </Card3D>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
