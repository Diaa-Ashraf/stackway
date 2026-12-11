'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SERVICES_LIST } from '@/content/site-data';
import { ArrowUpRight, Phone, Mail, MessageCircle, MapPin } from 'lucide-react';

interface FooterProps {
  lang?: 'en' | 'ar';
}

export function Footer({ lang = 'en' }: FooterProps) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';

  return (
    <footer className="relative overflow-hidden border-t border-[var(--line-strong)] bg-[#070708] text-[var(--ink)] pt-16 pb-10">
      {/* Subtle Top Gold Accent Line */}
      <div aria-hidden="true" className="gold-hairline-h absolute top-0 inset-x-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 space-y-12">
        {/* Zone 1: Architectural Brand & Tagline Strip */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-10 border-b border-[var(--line)]">
          <Link href={prefix || '/'} className="flex items-center gap-3.5" aria-label={isAr ? 'الصفحة الرئيسية لستاك واي' : 'Stackway home'}>
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden border border-[#D4AF37]/70 shadow-[0_0_20px_rgba(212,175,55,0.28)] shrink-0 bg-[#070708]">
              <Image
                src="/images/stackway-brand-logo.webp"
                alt="Stackway"
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col" dir="ltr">
              <span className="font-heading font-black text-2xl sm:text-3xl tracking-tight gold-metallic-text select-none leading-none">
                STACKWAY<span className="text-[#EBD082]">.</span>
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono tracking-[0.22em] text-[#D4AF37]/80 uppercase mt-1 select-none">
                BUILD · GROW · TOGETHER
              </span>
            </div>
          </Link>

          <p className="text-sm sm:text-base text-[var(--muted)] max-w-xl leading-relaxed">
            {isAr
              ? 'لا نكتفي بتصميم المواقع، بل نبني الأنظمة الرقمية المتكاملة والبنية التحتية السحابية التي تدير الشركات أعمالها عليها باستقرار.'
              : "We don't just build websites. We engineer the software systems and cloud infrastructure businesses run on."}
          </p>
        </div>

        {/* Zone 2: 3-Column Modular Directory & Offices Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Capabilities */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="mono-tag text-xs font-bold text-[#EBD082] tracking-wider">
              {isAr ? 'القدرات الهندسية' : 'CAPABILITIES'}
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs text-[var(--muted)]">
              {SERVICES_LIST.slice(0, 8).map((s) => (
                <li key={s.id}>
                  <Link
                    href={`${prefix}/services/${s.slug}`}
                    className="hover:text-[#EBD082] transition-colors line-clamp-1"
                  >
                    {isAr ? s.title.ar : s.title.en}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={`${prefix}/services`}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#EBD082] hover:underline tabular-nums pt-1"
            >
              <span>{isAr ? 'استعراض جميع الخدمات (15)' : 'All 15 capabilities'}</span>
              <ArrowUpRight size={12} className="rtl:scale-x-[-1]" />
            </Link>
          </div>

          {/* Navigation & Resources */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="mono-tag text-xs font-bold text-[#EBD082] tracking-wider">
              {isAr ? 'الشركة والمصادر' : 'STUDIO & RESOURCES'}
            </h4>
            <ul className="grid grid-cols-2 gap-2.5 text-xs text-[var(--muted)]">
              <li>
                <Link href={prefix || '/'} className="hover:text-[#EBD082] transition-colors">
                  {isAr ? 'الرئيسية' : 'Home'}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/solutions`} className="hover:text-[#EBD082] transition-colors">
                  {isAr ? 'الحلول' : 'Solutions'}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/company`} className="hover:text-[#EBD082] transition-colors">
                  {isAr ? 'عن ستاك واي' : 'About'}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/hosting`} className="hover:text-[#EBD082] transition-colors">
                  {isAr ? 'الاستضافة' : 'Hosting'}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/work`} className="hover:text-[#EBD082] transition-colors">
                  {isAr ? 'الأعمال' : 'Work'}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/insights`} className="hover:text-[#EBD082] transition-colors">
                  {isAr ? 'المقالات' : 'Insights'}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/start`} className="text-[#F7F6F2] font-semibold hover:text-[#EBD082] transition-colors">
                  {isAr ? 'ابدأ مشروعاً' : 'Start Project'}
                </Link>
              </li>
              <li>
                <a
                  href="https://clients.stackway.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#EBD082] transition-colors inline-flex items-center gap-1"
                >
                  <span>{isAr ? 'بوابة العملاء' : 'Client Portal'}</span>
                  <ArrowUpRight size={11} className="rtl:scale-x-[-1]" />
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Channels & Offices Card */}
          <div className="md:col-span-2 lg:col-span-5 p-5 sm:p-6 rounded-2xl obsidian-surface space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
              <span className="mono-tag text-xs font-bold text-[#EBD082]">
                {isAr ? 'قنوات التواصل والمكاتب' : 'DIRECT CHANNELS & OFFICES'}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[var(--muted)]">
                <MapPin size={12} className="text-[#D4AF37]" />
                <span>{isAr ? 'وايومنغ · القاهرة' : 'Wyoming · Cairo'}</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[var(--muted)]">
              <a
                href="https://wa.me/201202325201"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-2 tabular-nums"
              >
                <MessageCircle size={14} className="shrink-0" />
                <span>{isAr ? 'واتساب: 01202325201' : 'WhatsApp: +201202325201'}</span>
              </a>
              <a
                href="mailto:hello@stackway.net"
                className="hover:text-[#EBD082] transition-colors flex items-center gap-2"
              >
                <Mail size={14} className="shrink-0 text-[#D4AF37]" />
                <span>hello@stackway.net</span>
              </a>
              <a
                href="tel:+201111433787"
                className="hover:text-[#EBD082] transition-colors flex items-center gap-2 tabular-nums"
              >
                <Phone size={14} className="shrink-0 text-[#D4AF37]" />
                <span dir="ltr">+20 111 143 3787</span>
              </a>
              <a
                href="tel:+13072893064"
                className="hover:text-[#EBD082] transition-colors flex items-center gap-2 tabular-nums"
              >
                <Phone size={14} className="shrink-0 text-[#D4AF37]" />
                <span dir="ltr">+1 307 289 3064</span>
              </a>
            </div>
          </div>
        </div>

        {/* Zone 3: Legal & Language Bar */}
        <div className="pt-6 border-t border-[var(--line)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--muted)]">
          <div className="tabular-nums">
            © 2026 Stackway LLC. {isAr ? 'جميع الحقوق محفوظة' : 'All rights reserved.'}
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://facebook.com/stackway"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#EBD082] transition-colors inline-flex items-center gap-0.5"
            >
              <span>Facebook</span>
              <ArrowUpRight size={10} className="rtl:scale-x-[-1]" />
            </a>
            <a
              href="https://instagram.com/stackway"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#EBD082] transition-colors inline-flex items-center gap-0.5"
            >
              <span>Instagram</span>
              <ArrowUpRight size={10} className="rtl:scale-x-[-1]" />
            </a>
            <Link href={`${prefix}/privacy`} className="hover:text-[#F7F6F2] transition-colors">
              {isAr ? 'سياسة الخصوصية' : 'Privacy'}
            </Link>
            <Link href={`${prefix}/terms`} className="hover:text-[#F7F6F2] transition-colors">
              {isAr ? 'شروط الخدمة' : 'Terms'}
            </Link>
            <Link href={isAr ? '/' : '/ar'} className="text-[#EBD082] font-semibold hover:underline">
              {isAr ? 'English' : 'العربية'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
