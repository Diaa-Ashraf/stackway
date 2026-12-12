'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { HeroSculpture3D } from '@/components/motion/HeroSculpture3D';

interface HeroProps {
  lang?: 'en' | 'ar';
}

export function Hero({ lang = 'en' }: HeroProps) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-24 lg:pt-28 pb-12 lg:pb-18 border-b border-[var(--line)]"
    >
      {/* Background Subtle Architectural Grid */}
      <div
        aria-hidden="true"
        className="bg-grid mask-radial absolute inset-0 -z-10 opacity-45 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid min-h-[calc(80vh-4rem)] items-center gap-8 lg:gap-12 py-4 lg:grid-cols-12">
        {/* Left Column: Typography & CTAs */}
        <div className="relative z-10 order-2 lg:order-1 lg:col-span-7 space-y-5 md:space-y-6">
          {/* Eyebrow with Brand Badge */}
          <div className="inline-flex items-center gap-2.5 sm:gap-3 px-3.5 py-1.5 rounded-full border border-[var(--line-strong)] bg-[#0E0E10]/90 text-xs md:text-sm font-mono text-[var(--muted)] shadow-[0_8px_24px_rgba(0,0,0,0.6)]">
            <div className="relative w-5 h-5 rounded-full overflow-hidden border border-[#D4AF37]/70 shadow-[0_0_10px_rgba(212,175,55,0.35)] shrink-0 bg-[#070708]">
              <Image
                src="/images/stackway-brand-logo.webp"
                alt="Stackway"
                fill
                sizes="20px"
                className="object-cover"
                priority
              />
            </div>
            <span className="tracking-widest uppercase font-semibold text-[#F7F6F2]">
              {isAr ? 'ستاك واي // منتجات رقمية. نتائج حقيقية.' : 'STACKWAY // BUILD · GROW · TOGETHER'}
            </span>
          </div>

          {/* Headline */}
          <h1
            id="hero-title"
            className="hero-h1 tracking-[-0.035em]"
          >
            <span className="block text-[#F7F6F2]">
              {isAr ? 'نبني الأنظمة' : 'We build'}
            </span>
            <span className="block gold-metallic-text">
              {isAr ? 'البرمجية المتكاملة' : 'the systems'}
            </span>
            <span className="block text-[#A1A1AA] font-semibold">
              {isAr ? 'التي تدير الشركات أعمالها عليها.' : 'businesses run on.'}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-lg text-[var(--muted)] max-w-xl leading-relaxed font-sans">
            {isAr
              ? 'مواقع الويب. تطبيقات الهواتف. المتاجر الإلكترونية. البرمجيات الخاصة. البنية التحتية السحابية. النمو الرقمي.'
              : 'Websites. Mobile apps. E-commerce. Software. Cloud infrastructure. Digital growth.'}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 pt-1">
            <Link
              href={`${prefix}/start`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#EBD082] via-[#D4AF37] to-[#B89027] text-[#070708] font-bold text-xs sm:text-sm hover:brightness-110 shadow-[0_12px_32px_-8px_rgba(212,175,55,0.5),inset_0_1px_0_rgba(255,255,255,0.4)] transition-all duration-200 group text-center"
            >
              <span>{isAr ? 'ابدأ مشروعاً معنا' : 'Start a Project'}</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180"
              />
            </Link>

            <Link
              href={`${prefix}/services`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[var(--line-strong)] bg-[#141417]/85 text-[#F7F6F2] font-semibold text-xs sm:text-sm hover:border-[#D4AF37] hover:bg-[#1C1C21] transition-all duration-200 backdrop-blur-sm text-center shadow-lg"
            >
              <span>{isAr ? 'استكشف قدراتنا الهندسية' : 'Explore Capabilities'}</span>
            </Link>
          </div>

          {/* Clean Engineering Proof (No old project names) */}
          <div className="pt-6 flex flex-wrap items-center gap-5 border-t border-[var(--line)]">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse shadow-[0_0_10px_rgba(212,175,55,0.8)]" />
              <span className="font-mono text-xs md:text-sm text-[var(--muted)] tabular-nums">
                {isAr ? 'موثوق من 41+ شركة ومؤسسة' : 'Trusted by 41+ enterprises'}
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-3 text-xs font-mono text-[var(--muted)] tabular-nums">
              <span className="px-2.5 py-1 rounded-md border border-[var(--line)] bg-[#0E0E10] text-[#D4D4D8]">
                {isAr ? '11 تخصصاً هندسياً' : '11 Disciplines'}
              </span>
              <span className="px-2.5 py-1 rounded-md border border-[var(--line)] bg-[#0E0E10] text-[#EBD082] tabular-nums">
                {isAr ? '99.9% استقرار سحابي' : '99.9% Cloud SLA'}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Real-Time Three.js 3D Architectural Sculpture */}
        <div className="order-1 lg:order-2 lg:col-span-5 flex items-center justify-center">
          <HeroSculpture3D lang={lang} />
        </div>
      </div>
    </section>
  );
}
