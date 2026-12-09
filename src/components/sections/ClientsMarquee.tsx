'use client';

import React from 'react';
import { CLIENT_NAMES, CLIENT_NAMES_AR } from '@/content/site-data';

interface ClientsMarqueeProps {
  lang?: 'en' | 'ar';
}

export function ClientsMarquee({ lang = 'en' }: ClientsMarqueeProps) {
  const isAr = lang === 'ar';
  const items = isAr ? CLIENT_NAMES_AR : CLIENT_NAMES;
  const half = Math.ceil(items.length / 2);
  const row1 = items.slice(0, half);
  const row2 = items.slice(half);

  return (
    <section className="py-14 md:py-20 border-b border-[var(--line)] bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <span className="mono-tag text-xs text-[var(--accent)] tracking-widest uppercase">
          {isAr ? '// الشركاء والعملاء' : '// TEAMS THAT BUILD WITH STACKWAY'}
        </span>
        <h3 className="text-xl md:text-2xl font-bold font-heading text-[#F7F6F2] mt-2">
          {isAr
            ? 'شركات رائدة تعتمد على حلولنا البرمجية'
            : 'Trusted by visionary enterprises across the region'}
        </h3>
      </div>

      {/* Marquee Row 1: General partners in 3D metallic obsidian pills */}
      <div dir="ltr" className="relative w-full overflow-hidden mask-gradient-x mb-4">
        <div className="animate-marquee-left pause-hover flex items-center gap-4 py-2">
          {[...row1, ...row1].map((client, idx) => (
            <div
              key={`row1-${idx}`}
              dir={isAr ? 'rtl' : 'ltr'}
              className="px-6 py-3.5 rounded-xl border border-[var(--line)] bg-gradient-to-b from-[#141417] to-[#0B0B0D] text-[var(--muted)] hover:text-[#F7F6F2] hover:border-[#D4AF37] hover:-translate-y-0.5 transition-all duration-200 cursor-default flex items-center gap-3 shrink-0 shadow-[0_10px_25px_-12px_rgba(0,0,0,0.8)] group"
            >
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]/50 group-hover:bg-[#EBD082] group-hover:shadow-[0_0_10px_rgba(212,175,55,0.8)] transition-all" />
              <span className="font-heading font-semibold text-sm md:text-base tracking-tight whitespace-nowrap">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Row 2: Counter-scrolling general partners */}
      <div dir="ltr" className="relative w-full overflow-hidden mask-gradient-x">
        <div className="animate-marquee-right pause-hover flex items-center gap-4 py-2">
          {[...row2, ...row2].map((client, idx) => (
            <div
              key={`row2-${idx}`}
              dir={isAr ? 'rtl' : 'ltr'}
              className="px-6 py-3.5 rounded-xl border border-[var(--line-neutral)] bg-gradient-to-b from-[#141417] to-[#0B0B0D] text-[var(--muted)] hover:text-[#F7F6F2] hover:border-[#D4AF37] hover:-translate-y-0.5 transition-all duration-200 cursor-default flex items-center gap-3 shrink-0 shadow-[0_10px_25px_-12px_rgba(0,0,0,0.8)] group"
            >
              <span className="w-1.5 h-1.5 rotate-45 bg-[#D4D4D8]/50 group-hover:bg-[#D4AF37] transition-colors" />
              <span className="font-heading font-semibold text-sm md:text-base tracking-tight whitespace-nowrap">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
