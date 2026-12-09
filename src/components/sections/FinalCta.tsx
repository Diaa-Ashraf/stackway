'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, MessageCircle } from 'lucide-react';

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
        x: (distX / 110) * 14,
        y: (distY / 110) * 14,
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
      className="py-28 md:py-40 relative overflow-hidden bg-transparent border-t border-[var(--line)] text-[#F7F6F2] transition-colors duration-300"
    >
      {/* Subtle Brand Mark Watermark */}
      <div className="absolute top-1/2 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 text-[42vw] font-black font-heading select-none pointer-events-none opacity-[0.025] leading-none text-[#D4AF37]">
        S
      </div>

      {/* Volumetric Metallic Gold & Platinum Glows */}
      <div className="absolute top-1/3 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 w-[min(620px,100vw)] h-[620px] rounded-full bg-[#D4AF37] opacity-[0.12] blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 w-[min(460px,90vw)] h-[460px] rounded-full bg-[#D4D4D8] opacity-[0.06] blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center space-y-6 sm:space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--line-strong)] bg-[var(--accent-light)] text-xs font-mono tracking-widest uppercase text-[#EBD082]"
        >
          <span>{isAr ? '// الخطوة التالية' : '// NEXT STEP'}</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-heading font-black tracking-tight max-w-4xl mx-auto leading-tight text-[#F7F6F2]"
        >
          {isAr ? 'لديك فكرة أو مشروع؟ لنقم ببنائه الآن.' : "Have an idea? Let's build it."}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="text-sm sm:text-base md:text-xl text-[var(--muted)] max-w-2xl mx-auto leading-relaxed"
        >
          {isAr
            ? 'أخبرنا بما تخطط لبنائه. سنعود إليك بخطة عمل مكتوبة بدقة، وفريق هندسي متكامل، وجدول زمني محدد.'
            : "Tell us what you're building. We'll come back with a clear plan, a team and a timeline."}
        </motion.p>

        <div className="pt-4 sm:pt-6 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-6">
          <div
            ref={buttonRef}
            className="w-full sm:w-auto"
            style={{
              transform: `translate3d(${btnOffset.x}px, ${btnOffset.y}px, 0)`,
              transition: 'transform 0.15s ease-out',
            }}
          >
            <Link
              href={`${prefix}/start`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#EBD082] via-[#D4AF37] to-[#B89027] text-[#070708] font-heading font-bold text-sm sm:text-base md:text-lg hover:brightness-110 shadow-[0_14px_38px_-6px_rgba(212,175,55,0.5),inset_0_1px_0_rgba(255,255,255,0.4)] transition-all duration-200 text-center"
            >
              <span>{isAr ? 'ابدأ مشروعك الآن' : 'Start a Project'}</span>
              <ArrowRight size={18} className="rtl:rotate-180" />
            </Link>
          </div>

          <a
            href="https://wa.me/201202325201"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 font-heading font-semibold text-xs sm:text-sm md:text-base hover:bg-emerald-500/20 hover:border-emerald-500/60 shadow-lg transition-all duration-200 text-center"
          >
            <MessageCircle size={18} className="text-emerald-400" />
            <span>{isAr ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}</span>
          </a>

          <a
            href="mailto:hello@stackway.net"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 sm:py-4 rounded-full border border-[var(--line)] bg-[#0E0E10] text-xs sm:text-sm font-mono text-[#F7F6F2] hover:border-[#D4AF37] hover:bg-[#141417] transition-colors text-center"
          >
            <Mail size={15} className="text-[#D4AF37]" />
            <span>hello@stackway.net</span>
          </a>
        </div>
      </div>
    </section>
  );
}
