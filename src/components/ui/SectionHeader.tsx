'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/components/motion/motion-variants';

interface SectionHeaderProps {
  number: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
  action?: React.ReactNode;
}

export function SectionHeader({
  number,
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
  action,
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  if (isCenter) {
    return (
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className={`mb-12 md:mb-16 text-center mx-auto max-w-3xl ${className}`}
      >
        <div className="inline-flex items-center gap-3 mb-4 px-3.5 py-1 rounded-full border border-[var(--line)] bg-[#0E0E10]">
          <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]" />
          <span className="font-mono text-[11px] font-bold text-[#EBD082] tabular-nums">{number}</span>
          <span className="h-3 w-px bg-[var(--line)]" />
          <span className="mono-tag text-[11px] text-[var(--muted)] tracking-wider">{eyebrow}</span>
        </div>

        <h2 className="section-h2 text-[#F7F6F2] mb-3">{title}</h2>

        {subtitle && (
          <p className="text-base md:text-lg text-[var(--muted)] leading-relaxed">{subtitle}</p>
        )}

        {action && <div className="mt-6 flex justify-center">{action}</div>}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={`mb-12 md:mb-16 ${className}`}
    >
      {/* Top Architectural Hairline & Diamond Index */}
      <div className="flex items-center gap-4 mb-6">
        <div className="inline-flex items-center gap-2.5 shrink-0">
          <span className="w-2 h-2 rotate-45 bg-gradient-to-br from-[#EBD082] to-[#9B7822] shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
          <span className="font-mono text-xs font-bold text-[#EBD082] tabular-nums">{number}</span>
          <span className="mono-tag text-[11px] text-[var(--muted)] tracking-widest">{eyebrow}</span>
        </div>
        <div className="gold-hairline-h flex-1" />
      </div>

      {/* Asymmetric Split Editorial Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end">
        <div className="lg:col-span-7">
          <h2 className="section-h2 text-[#F7F6F2]">{title}</h2>
        </div>

        {(subtitle || action) && (
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-end gap-4">
            {subtitle && (
              <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed lg:text-end">
                {subtitle}
              </p>
            )}
            {action && <div>{action}</div>}
          </div>
        )}
      </div>
    </motion.div>
  );
}
