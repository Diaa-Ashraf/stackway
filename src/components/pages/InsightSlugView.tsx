'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { INSIGHTS_ARTICLES, InsightArticle } from '@/content/site-data';
import { ArrowLeft, ArrowUpRight, Share2, Clock, Calendar, Check } from 'lucide-react';
import { FinalCta } from '@/components/sections/FinalCta';
import { Card3D } from '@/components/ui/Card3D';

interface InsightSlugViewProps {
  slug: string;
  lang?: 'en' | 'ar';
}

export function InsightSlugView({ slug, lang = 'en' }: InsightSlugViewProps) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const article: InsightArticle | undefined = INSIGHTS_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    notFound();
  }

  const otherArticles = INSIGHTS_ARTICLES.filter((a) => a.slug !== slug);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative isolate overflow-hidden pt-28 pb-0 md:pt-40 bg-[var(--bg)] min-h-screen">
      <div aria-hidden="true" className="bg-grid mask-radial absolute inset-0 -z-10 opacity-55 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgba(212,175,55,0.12),transparent)]"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, x: isAr ? 10 : -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-6 sm:mb-8"
        >
          <Link
            href={`${prefix}/insights`}
            className="inline-flex items-center gap-2 text-xs font-mono text-[var(--muted)] hover:text-[#EBD082] transition-colors"
          >
            <ArrowLeft size={14} className="rtl:rotate-180" />
            <span>{isAr ? 'العودة إلى كافة المقالات' : 'Back to all insights'}</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 sm:mb-14 space-y-4 sm:space-y-6 border-b border-[var(--line)] pb-8 sm:pb-12"
        >
          <div className="flex items-center gap-3">
            <span className="mono-tag text-xs font-bold text-[#EBD082] px-3 py-1 rounded-full bg-[#0E0E10] border border-[var(--line-strong)]">
              {isAr ? article.category.ar : article.category.en}
            </span>
            <div className="flex items-center gap-4 text-xs font-mono text-[var(--muted)] tabular-nums">
              <span className="flex items-center gap-1.5">
                <Clock size={13} />
                {article.readTime}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar size={13} />
                {article.date}
              </span>
            </div>
          </div>

          <h1 className="hero-h1 text-[#F7F6F2]">
            {isAr ? article.title.ar : article.title.en}
          </h1>

          <p className="text-lg md:text-2xl text-[#EBD082]/90 leading-relaxed font-medium">
            {isAr ? article.excerpt.ar : article.excerpt.en}
          </p>

          <div className="flex items-center justify-between pt-4 text-xs text-[var(--muted)] font-mono">
            <span>{isAr ? 'مختبرات ستاك واي الهندسية' : 'STACKWAY ARCHITECTURE LABS'}</span>
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center gap-1.5 text-[#D4D4D8] hover:text-[#EBD082] cursor-pointer transition-colors"
            >
              {copied ? <Check size={13} className="text-emerald-400" /> : <Share2 size={13} />}
              <span>{copied ? (isAr ? 'تم نسخ الرابط' : 'Copied') : (isAr ? 'مشاركة المقال' : 'Share article')}</span>
            </button>
          </div>
        </motion.div>

        <div className="prose prose-lg dark:prose-invert max-w-none mb-16 text-[#D4D4D8] leading-relaxed space-y-6 font-sans">
          {(isAr ? article.content.ar : article.content.en).split('\n\n').map((paragraph, i) => {
            if (paragraph.startsWith('### ')) {
              return (
                <h3
                  key={i}
                  className="font-heading font-bold text-2xl md:text-3xl text-[#F7F6F2] mt-10 mb-4 border-s-4 border-[#D4AF37] ps-4"
                >
                  {paragraph.replace('### ', '')}
                </h3>
              );
            }
            if (paragraph.startsWith('- ')) {
              const items = paragraph.split('\n- ');
              return (
                <ul key={i} className="space-y-3 ps-6 list-disc text-[#D4D4D8]">
                  {items.map((it, idx) => (
                    <li key={idx} className="text-base text-[#D4D4D8]">
                      {it.replace(/^- /, '')}
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={i} className="text-base md:text-lg leading-relaxed text-[#D4D4D8]">
                {paragraph}
              </p>
            );
          })}
        </div>

        <div className="p-6 sm:p-10 rounded-3xl obsidian-surface arch-corner-frame mb-20">
          <div className="mb-6">
            <span className="mono-tag text-xs text-[#EBD082] block">
              {isAr ? 'تابع القراءة' : 'CONTINUE READING'}
            </span>
            <h3 className="text-2xl font-bold font-heading text-[#F7F6F2] mt-1">
              {isAr ? 'مقالات وأفكار أخرى قد تهمك' : 'Related Engineering Insights'}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otherArticles.map((oa) => (
              <Link key={oa.slug} href={`${prefix}/insights/${oa.slug}`} className="group block">
                <Card3D intensity={5} className="p-6 rounded-2xl flex flex-col justify-between h-full">
                  <div className="relative z-10">
                    <span className="mono-tag text-[10px] text-[#EBD082] font-semibold mb-2 block">
                      {isAr ? oa.category.ar : oa.category.en}
                    </span>
                    <h4 className="font-heading font-bold text-base text-[#F7F6F2] group-hover:text-[#EBD082] transition-colors mb-2">
                      {isAr ? oa.title.ar : oa.title.en}
                    </h4>
                  </div>
                  <div className="relative z-10 pt-4 text-xs font-mono text-[var(--muted)] flex items-center justify-between border-t border-[var(--line)]">
                    <span className="tabular-nums">{oa.readTime}</span>
                    <ArrowUpRight size={13} className="rtl:scale-x-[-1]" />
                  </div>
                </Card3D>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <FinalCta lang={lang} />
    </div>
  );
}

export default InsightSlugView;
