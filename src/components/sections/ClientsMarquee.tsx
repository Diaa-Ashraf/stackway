'use client';

import React from 'react';
import Link from 'next/link';
import { PROJECTS_LIST } from '@/content/site-data';

interface ClientsMarqueeProps {
  lang?: 'en' | 'ar';
}

export function ClientsMarquee({ lang = 'en' }: ClientsMarqueeProps) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';

  return (
    <section className="py-10 md:py-14 border-b border-[var(--line)] bg-[#09090B]/65 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rotate-45 bg-[#D4AF37]" />
          <span className="mono-tag text-xs text-[#EBD082] tracking-widest uppercase">
            {isAr ? 'شركاء النجاح والثقة' : 'PORTFOLIO & CLIENT LEDGER'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-[var(--muted)] tabular-nums">
          <span>{isAr ? `${PROJECTS_LIST.length} مشاريع ومنصات حية` : `${PROJECTS_LIST.length} LIVE PLATFORMS`}</span>
          <span className="text-[var(--line-strong)]">·</span>
          <span>{isAr ? '11 تخصصاً هندسياً' : '11 DISCIPLINES'}</span>
          <span className="text-[var(--line-strong)]">·</span>
          <span className="text-[#EBD082]">{isAr ? '99.9% استقرار تشغيلي' : '99.9% CLOUD SLA'}</span>
        </div>
      </div>

      {/* Single Architectural Ticker Ribbon showcasing our live portfolio projects */}
      <div dir="ltr" className="relative w-full overflow-hidden border-y border-[var(--line)] bg-[#070708]/90 mask-gradient-x">
        <div className="animate-marquee-left pause-hover flex items-center py-4">
          {[...PROJECTS_LIST, ...PROJECTS_LIST].map((proj, idx) => (
            <div
              key={`${proj.id}-${idx}`}
              dir={isAr ? 'rtl' : 'ltr'}
              className="flex items-center shrink-0"
            >
              <Link
                href={`${prefix}/work/${proj.slug}`}
                className="inline-flex items-center px-6 sm:px-8 py-2 font-heading font-semibold text-sm sm:text-base text-[var(--muted)] hover:text-[#F7F6F2] transition-colors whitespace-nowrap"
              >
                <span dir="ltr" className="font-mono text-xs text-[#D4AF37] me-2 tabular-nums">
                  {proj.number}
                </span>
                <span>{isAr ? proj.title.ar : proj.title.en}</span>
              </Link>
              <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]/45 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
