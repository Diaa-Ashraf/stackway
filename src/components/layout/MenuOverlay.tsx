'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowUpRight, Mail, Phone, MessageCircle } from 'lucide-react';
import { SERVICES_LIST } from '@/content/site-data';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  lang?: 'en' | 'ar';
}

export function MenuOverlay({ isOpen, onClose, lang = 'en' }: MenuOverlayProps) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const mainPages = [
    { num: '01', title: isAr ? 'الرئيسية' : 'Home', desc: isAr ? 'النظرة الشاملة' : 'Studio overview', href: `${prefix || '/'}` },
    { num: '02', title: isAr ? 'الخدمات' : 'Services', desc: isAr ? '11 تخصصاً هندسياً' : '11 engineering scopes', href: `${prefix}/services` },
    { num: '03', title: isAr ? 'الحلول' : 'Solutions', desc: isAr ? 'معماريات القطاعات' : 'Industry blueprints', href: `${prefix}/solutions` },
    { num: '04', title: isAr ? 'أعمالنا' : 'Work', desc: isAr ? 'معرض الإنجازات' : 'Portfolio vault', href: `${prefix}/work` },
    { num: '05', title: isAr ? 'الشركة' : 'Company', desc: isAr ? 'القصة والقيم' : 'Collective & values', href: `${prefix}/company` },
    { num: '06', title: isAr ? 'المقالات' : 'Insights', desc: isAr ? 'رؤى وأفكار تقنية' : 'Architectural essays', href: `${prefix}/insights` },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-[#070708]/98 backdrop-blur-2xl flex flex-col justify-between overflow-y-auto"
        >
          {/* Top Bar */}
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-4 sm:py-6 flex items-center justify-between border-b border-[var(--line)]">
            <Link
              href={prefix || '/'}
              onClick={onClose}
              className="flex items-center gap-3"
              aria-label={isAr ? 'الصفحة الرئيسية لستاك واي' : 'Stackway home'}
            >
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden border border-[#D4AF37]/70 shadow-[0_0_18px_rgba(212,175,55,0.3)] shrink-0 bg-[#070708]">
                <Image
                  src="/images/stackway-brand-logo.webp"
                  alt="Stackway"
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col" dir="ltr">
                <span className="font-heading font-black text-xl sm:text-2xl tracking-tight gold-metallic-text select-none leading-none">
                  STACKWAY<span className="text-[#EBD082]">.</span>
                </span>
                <span className="text-[8px] sm:text-[9px] font-mono tracking-[0.2em] text-[#D4AF37]/80 uppercase mt-0.5 select-none">
                  ARCHITECTURAL STUDIO
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded border border-[var(--line)] text-xs text-[var(--muted)] font-mono">
                <span>{isAr ? 'اضغط' : 'press'}</span>
                <kbd className="px-1.5 py-0.5 bg-[var(--surface)] rounded border border-[var(--line)] font-semibold text-[#F7F6F2]">
                  esc
                </kbd>
                <span>{isAr ? 'للإغلاق' : 'to close'}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق القائمة' : 'Close menu'}
                className="p-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[#D4AF37] hover:text-[#EBD082] transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Split Architectural Command Drawer */}
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 flex-grow items-start">
            {/* Left 2x3 Sculptural Navigation Grid */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rotate-45 bg-[#D4AF37]" />
                <span className="mono-tag text-[var(--muted)] text-xs tracking-widest uppercase">
                  {isAr ? 'التنقل المعماري' : 'ARCHITECTURAL DIRECTORY'}
                </span>
              </div>

              <nav className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {mainPages.map((page, idx) => (
                  <motion.div
                    key={page.num}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.03 * idx, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={page.href}
                      onClick={onClose}
                      className="group obsidian-surface arch-corner-frame p-5 rounded-2xl flex items-center justify-between hover:border-[#D4AF37] hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <div>
                        <span className="font-mono text-xs font-bold text-[#EBD082] tabular-nums block mb-1">
                          {page.num}
                        </span>
                        <span className="font-heading text-xl sm:text-2xl font-bold text-[#F7F6F2] group-hover:text-[#EBD082] transition-colors block">
                          {page.title}
                        </span>
                        <span className="text-xs text-[var(--muted)] mt-0.5 block">{page.desc}</span>
                      </div>
                      <ArrowUpRight
                        size={18}
                        className="text-[var(--muted)] group-hover:text-[#EBD082] transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 rtl:scale-x-[-1]"
                      />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href={`${prefix}/start`}
                  onClick={onClose}
                  className="inline-flex items-center gap-3 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#EBD082] via-[#D4AF37] to-[#B89027] text-[#070708] font-bold hover:brightness-110 shadow-[0_12px_32px_-6px_rgba(212,175,55,0.45)] transition-all duration-200"
                >
                  <span>{isAr ? 'ابدأ مشروعك الآن' : 'Start a Project'}</span>
                  <ArrowRight size={17} className="rtl:rotate-180" />
                </Link>
                <Link
                  href={`${prefix}/hosting`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[var(--line-strong)] bg-[#0E0E10] text-[#F7F6F2] text-sm font-semibold hover:border-[#D4AF37] transition-all"
                >
                  <span>{isAr ? 'باقات الاستضافة السحابية' : 'Managed Cloud Hosting'}</span>
                </Link>
              </div>
            </div>

            {/* Right Quick Capabilities & Contact Block */}
            <div className="lg:col-span-5 space-y-5">
              <div className="p-6 rounded-2xl obsidian-surface">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-[var(--line)]">
                  <span className="mono-tag text-[var(--muted)] text-xs tracking-widest uppercase">
                    {isAr ? 'التخصصات البرمجية' : 'CAPABILITIES'}
                  </span>
                  <Link
                    href={`${prefix}/services`}
                    onClick={onClose}
                    className="text-xs font-mono text-[var(--accent)] hover:underline flex items-center gap-1"
                  >
                    <span>{isAr ? 'عرض الكل' : 'View all'}</span>
                    <ArrowUpRight size={12} className="rtl:scale-x-[-1]" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pe-1">
                  {SERVICES_LIST.map((service) => (
                    <Link
                      key={service.id}
                      href={`${prefix}/services/${service.slug}`}
                      onClick={onClose}
                      className="group flex items-center justify-between p-2 rounded-lg border border-transparent hover:border-[var(--line)] hover:bg-[var(--surface-strong)] transition-colors"
                    >
                      <span className="text-xs font-medium text-[var(--ink)] group-hover:text-[#EBD082] transition-colors line-clamp-1">
                        {isAr ? service.title.ar : service.title.en}
                      </span>
                      <span className="mono-tag text-[10px] text-[var(--muted)] group-hover:text-[#EBD082]">
                        {service.code}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-2xl obsidian-surface flex flex-wrap items-center justify-between gap-4">
                <a
                  href="https://wa.me/201202325201"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300 tabular-nums"
                >
                  <MessageCircle size={15} />
                  <span>{isAr ? 'واتساب: 01202325201' : 'WhatsApp'}</span>
                </a>
                <a
                  href="mailto:hello@stackway.net"
                  className="inline-flex items-center gap-2 text-xs font-mono text-[var(--muted)] hover:text-[#EBD082]"
                >
                  <Mail size={14} />
                  <span>hello@stackway.net</span>
                </a>
                <a
                  href="tel:+201202325201"
                  className="inline-flex items-center gap-2 text-xs font-mono text-[var(--muted)] hover:text-[#EBD082] tabular-nums"
                >
                  <Phone size={14} />
                  <span dir="ltr">01202325201</span>
                </a>
                <a
                  href="tel:+201029596799"
                  className="inline-flex items-center gap-2 text-xs font-mono text-[var(--muted)] hover:text-[#EBD082] tabular-nums"
                >
                  <Phone size={14} />
                  <span dir="ltr">01029596799</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-4 sm:py-5 border-t border-[var(--line)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--muted)]">
            <div className="tabular-nums">
              © 2026 Stackway LLC. {isAr ? 'جميع الحقوق محفوظة' : 'All rights reserved.'}
            </div>
            <div className="font-mono text-[11px] text-[#EBD082]">
              {isAr ? 'وايومنغ · القاهرة' : 'WYOMING, USA · CAIRO, EG'}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
