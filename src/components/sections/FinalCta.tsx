'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { Card3D } from '@/components/ui/Card3D';
import { Mail, ArrowRight, MessageCircle, ShieldCheck } from 'lucide-react';

interface FinalCtaProps {
  lang?: 'en' | 'ar';
}

export function FinalCta({ lang = 'en' }: FinalCtaProps) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';

  const buttonRef = useRef<HTMLDivElement>(null);
  const [btnOffset, setBtnOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!buttonRef.current) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distX = e.clientX - centerX;
    const distY = e.clientY - centerY;
    const distance = Math.hypot(distX, distY);

    if (distance < 110) {
      setBtnOffset({
        x: (distX / 110) * 12,
        y: (distY / 110) * 12,
      });
    } else {
      setBtnOffset({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setBtnOffset({ x: 0, y: 0 });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="py-20 md:py-28 relative overflow-hidden bg-transparent"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Asymmetric 3D Obsidian Command Panel */}
        <Card3D intensity={3} className="rounded-3xl p-6 sm:p-10 md:p-14 arch-corner-frame overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 end-[-5%] w-[min(420px,90vw)] h-[420px] rounded-full bg-[#D4AF37] opacity-[0.1] blur-[130px]"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Start Column: Value Proposition */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--line-strong)] bg-[#070708] text-[11px] font-mono text-[#EBD082]">
                <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]" />
                <span>{isAr ? 'الخطوة التالية' : 'INITIATE PROJECT'}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-black tracking-tight text-[#F7F6F2] leading-[1.12]">
                {isAr ? 'لديك فكرة أو مشروع؟ لنقم ببنائه الآن.' : "Have an idea? Let's engineer it."}
              </h2>

              <p className="text-sm sm:text-base md:text-lg text-[var(--muted)] max-w-xl leading-relaxed">
                {isAr
                  ? 'أخبرنا بما تخطط لبنائه. سنعود إليك بخطة هندسية واضحة، وفريق متخصص، وجدول زمني محدد.'
                  : "Tell us what you're building. We will respond within 24 hours with a clear architecture plan, team, and timeline."}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-[var(--muted)] tabular-nums">
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <ShieldCheck size={14} />
                  <span>{isAr ? 'ملكية الكود 100% للعميل' : '100% IP Ownership'}</span>
                </span>
                <span className="text-[var(--line-strong)]">·</span>
                <span>{isAr ? 'استجابة خلال 24 ساعة' : '24h Response SLA'}</span>
              </div>
            </div>

            {/* End Column: Structured 3D Action Deck */}
            <div className="lg:col-span-5 p-5 sm:p-7 rounded-2xl border border-[var(--line)] bg-[#070708]/95 space-y-4">
              <div
                ref={buttonRef}
                style={{
                  transform: `translate3d(${btnOffset.x}px, ${btnOffset.y}px, 0)`,
                  transition: 'transform 0.15s ease-out',
                }}
              >
                <Link
                  href={`${prefix}/start`}
                  className="w-full inline-flex items-center justify-between px-6 py-4 rounded-xl bg-gradient-to-r from-[#EBD082] via-[#D4AF37] to-[#B89027] text-[#070708] font-heading font-bold text-sm sm:text-base hover:brightness-110 shadow-[0_12px_32px_-6px_rgba(212,175,55,0.45),inset_0_1px_0_rgba(255,255,255,0.4)] transition-all duration-200"
                >
                  <span>{isAr ? 'ابدأ مشروعك الآن' : 'Start a Project'}</span>
                  <ArrowRight size={18} className="rtl:rotate-180" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <a
                  href="https://wa.me/201202325201"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-5 py-3.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 text-emerald-400 font-semibold text-xs sm:text-sm hover:bg-emerald-500/20 hover:border-emerald-500/60 transition-all"
                >
                  <span>{isAr ? 'تواصل مباشر عبر واتساب' : 'Direct WhatsApp'}</span>
                  <MessageCircle size={16} />
                </a>

                <a
                  href="mailto:hello@stackway.net"
                  className="flex items-center justify-between px-5 py-3.5 rounded-xl border border-[var(--line)] bg-[#0E0E10] text-xs sm:text-sm font-mono text-[#F7F6F2] hover:border-[#D4AF37] transition-colors"
                >
                  <span>hello@stackway.net</span>
                  <Mail size={15} className="text-[#D4AF37]" />
                </a>
              </div>
            </div>
          </div>
        </Card3D>
      </div>
    </section>
  );
}
