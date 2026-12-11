'use client';

import React from 'react';
import { CLIENT_NAMES, CLIENT_NAMES_AR } from '@/content/site-data';

interface ClientsMarqueeProps {
  lang?: 'en' | 'ar';
}

export function ClientsMarquee({ lang = 'en' }: ClientsMarqueeProps) {
  const isAr = lang === 'ar';
  const items = isAr ? CLIENT_NAMES_AR : CLIENT_NAMES;

  return (
    <section className="py-10 md:py-14 border-b border-[var(--line)] bg-[#09090B]/65 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rotate-45 bg-[#D4AF37]" />
          <span className="mono-tag text-xs text-[#EBD082] tracking-widest uppercase">
            {isAr ? 'شركاء النجاح والثقة' : 'ARCHITECTURAL TRUST LEDGER'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-[var(--muted)] tabular-nums">
          <span>{isAr ? '41+ مؤسسة وشركة' : '41+ ENTERPRISES'}</span>
          <span className="text-[var(--line-strong)]">·</span>
          <span>{isAr ? '15 تخصصاً هندسياً' : '15 DISCIPLINES'}</span>
          <span className="text-[var(--line-strong)]">·</span>
          <span className="text-[#EBD082]">{isAr ? '99.9% استقرار تشغيلي' : '99.9% CLOUD SLA'}</span>
        </div>
      </div>

      {/* Single Architectural Ticker Ribbon with Fine Gold Dividers */}
      <div dir="ltr" className="relative w-full overflow-hidden border-y border-[var(--line)] bg-[#070708]/90 mask-gradient-x">
        <div className="animate-marquee-left pause-hover flex items-center py-4">
          {[...items, ...items].map((client, idx) => (
            <div
              key={`ledger-${idx}`}
              dir={isAr ? 'rtl' : 'ltr'}
              className="flex items-center shrink-0"
            >
              <span className="px-6 sm:px-8 font-heading font-semibold text-sm sm:text-base text-[var(--muted)] hover:text-[#F7F6F2] transition-colors whitespace-nowrap cursor-default">
                {client}
              </span>
              <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]/45 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
