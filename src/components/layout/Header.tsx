'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, ArrowUpRight, ChevronDown, ArrowRight, Search, User } from 'lucide-react';
import { MenuOverlay } from './MenuOverlay';
import { SERVICES_LIST } from '@/content/site-data';

interface HeaderProps {
  lang?: 'en' | 'ar';
}

export function Header({ lang = 'en' }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  const servicesTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ribbonRef = useRef<HTMLDivElement | null>(null);

  const isAr = lang === 'ar' || pathname.startsWith('/ar');
  const prefix = isAr ? '/ar' : '';

  useEffect(() => {
    let prev = false;
    const handleScroll = () => {
      const next = window.scrollY > 24;
      if (next !== prev) {
        prev = next;
        setScrolled(next);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (!servicesOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setServicesOpen(false);
    };
    const handleOutside = (e: MouseEvent) => {
      if (ribbonRef.current && !ribbonRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleOutside);
    };
  }, [servicesOpen]);

  const currentPathWithoutLang = isAr
    ? pathname.replace(/^\/ar/, '') || '/'
    : pathname;
  const switchLangHref = isAr
    ? currentPathWithoutLang
    : `/ar${currentPathWithoutLang === '/' ? '' : currentPathWithoutLang}`;

  const groups = [
    { key: 'technology', label: isAr ? 'التكنولوجيا' : 'Technology' },
    { key: 'infrastructure', label: isAr ? 'البنية التحتية' : 'Infrastructure' },
    { key: 'growth', label: isAr ? 'النمو الرقمي' : 'Growth' },
    { key: 'brand', label: isAr ? 'الهوية والعلامة' : 'Brand' },
  ];

  return (
    <>
      {/* Floating Obsidian Architectural Dock */}
      <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-7xl mx-auto rounded-2xl transition-all duration-300 px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 sm:gap-4 ${
            scrolled
              ? 'bg-[#09090B]/92 backdrop-blur-2xl border border-[var(--line-strong)] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9),0_0_30px_-12px_rgba(212,175,55,0.18)]'
              : 'bg-[#09090B]/70 backdrop-blur-xl border border-[var(--line)] shadow-[0_12px_32px_-12px_rgba(0,0,0,0.7)]'
          }`}
        >
          {/* Brand Monogram & Wordmark */}
          <Link
            href={prefix || '/'}
            className="group flex items-center gap-2 sm:gap-3 transition-transform duration-200 hover:scale-[1.02] shrink-0"
            aria-label={isAr ? 'الصفحة الرئيسية لستاك واي' : 'Stackway home'}
          >
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden border border-[#D4AF37]/70 shadow-[0_0_16px_rgba(212,175,55,0.28)] shrink-0 bg-[#070708]">
              <Image
                src="/images/stackway-brand-logo.webp"
                alt="Stackway"
                fill
                sizes="36px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col" dir="ltr">
              <span className="font-heading font-black text-base sm:text-xl tracking-tight gold-metallic-text select-none leading-none">
                STACKWAY<span className="text-[#EBD082]">.</span>
              </span>
              <span className="hidden sm:block text-[8px] font-mono tracking-[0.2em] text-[#D4AF37]/80 uppercase mt-0.5 select-none">
                ARCHITECTURAL STUDIO
              </span>
            </div>
          </Link>

          {/* Centered Floating Pill Navigation Capsule */}
          <nav
            aria-label={isAr ? 'التنقل الرئيسي' : 'Primary'}
            className="hidden lg:flex items-center gap-0.5 rounded-xl bg-[#070708]/85 border border-[var(--line)] p-1"
          >
            <Link
              href={prefix || '/'}
              className={`px-3 xl:px-3.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${
                pathname === '/' || pathname === '/ar'
                  ? 'text-[#070708] bg-gradient-to-r from-[#EBD082] to-[#D4AF37] font-bold shadow-xs'
                  : 'text-[var(--muted)] hover:text-[#F7F6F2]'
              }`}
            >
              {isAr ? 'الرئيسية' : 'Home'}
            </Link>

            {/* Services Ribbon Drawer Trigger */}
            <div
              ref={ribbonRef}
              className="relative"
              onMouseEnter={() => {
                if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
                setServicesOpen(true);
              }}
              onMouseLeave={() => {
                servicesTimeoutRef.current = setTimeout(() => setServicesOpen(false), 160);
              }}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen(!servicesOpen)}
                className={`flex items-center gap-1.5 px-3 xl:px-3.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  servicesOpen || pathname.includes('/services')
                    ? 'text-[#070708] bg-gradient-to-r from-[#EBD082] to-[#D4AF37] font-bold'
                    : 'text-[var(--muted)] hover:text-[#F7F6F2]'
                }`}
              >
                <span>{isAr ? 'الخدمات' : 'Services'}</span>
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {servicesOpen && (
                <div
                  className="fixed start-1/2 top-[5.1rem] -translate-x-1/2 rtl:translate-x-1/2 z-50 pt-2 w-[min(66rem,calc(100vw-3rem))]"
                  onMouseEnter={() => {
                    if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
                  }}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <div className="rounded-2xl obsidian-surface arch-corner-frame backdrop-blur-2xl shadow-[0_32px_90px_-15px_rgba(0,0,0,0.95)] overflow-hidden">
                    <div className="flex items-center justify-between border-b border-[var(--line)] px-6 py-3.5 bg-white/[0.02]">
                      <div className="flex items-center gap-2.5">
                        <span className="w-2 h-2 rotate-45 bg-[#D4AF37]" />
                        <span className="font-mono text-xs tracking-wider uppercase text-[#EBD082] font-semibold">
                          {isAr ? 'أربعة محاور هندسية · خمس عشرة خدمة' : 'FOUR PILLARS · FIFTEEN CAPABILITIES'}
                        </span>
                      </div>
                      <Link
                        href={`${prefix}/services`}
                        onClick={() => setServicesOpen(false)}
                        className="text-xs font-mono text-[var(--muted)] hover:text-[#EBD082] flex items-center gap-1"
                      >
                        <span>{isAr ? 'تصفح الدليل الكامل' : 'Full directory'}</span>
                        <ArrowUpRight size={12} className="rtl:scale-x-[-1]" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-4 gap-5 p-6">
                      {groups.map((group, gIdx) => {
                        const items = SERVICES_LIST.filter((s) => s.group === group.key);
                        return (
                          <div key={group.key} className="space-y-3">
                            <div className="flex items-center justify-between pb-2 border-b border-[var(--line)]">
                              <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#F7F6F2]">
                                {group.label}
                              </h4>
                              <span className="font-mono text-[10px] text-[#EBD082] tabular-nums">
                                0{gIdx + 1}
                              </span>
                            </div>
                            <ul className="space-y-1.5">
                              {items.map((svc) => (
                                <li key={svc.id}>
                                  <Link
                                    href={`${prefix}/services/${svc.slug}`}
                                    onClick={() => setServicesOpen(false)}
                                    className="group flex items-center justify-between p-2 rounded-lg hover:bg-[var(--surface-strong)] transition-all"
                                  >
                                    <span className="text-xs font-medium text-[var(--ink)]/90 group-hover:text-[#EBD082] transition-colors line-clamp-1">
                                      {isAr ? svc.title.ar : svc.title.en}
                                    </span>
                                    <span className="font-mono text-[10px] text-[var(--muted)] group-hover:text-[#EBD082]">
                                      {svc.code}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href={`${prefix}/solutions`}
              className={`px-3 xl:px-3.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${
                pathname.includes('/solutions')
                  ? 'text-[#070708] bg-gradient-to-r from-[#EBD082] to-[#D4AF37] font-bold'
                  : 'text-[var(--muted)] hover:text-[#F7F6F2]'
              }`}
            >
              {isAr ? 'الحلول' : 'Solutions'}
            </Link>

            <Link
              href={`${prefix}/work`}
              className={`px-3 xl:px-3.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${
                pathname.includes('/work')
                  ? 'text-[#070708] bg-gradient-to-r from-[#EBD082] to-[#D4AF37] font-bold'
                  : 'text-[var(--muted)] hover:text-[#F7F6F2]'
              }`}
            >
              {isAr ? 'أعمالنا' : 'Work'}
            </Link>

            <Link
              href={`${prefix}/company`}
              className={`px-3 xl:px-3.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${
                pathname.includes('/company')
                  ? 'text-[#070708] bg-gradient-to-r from-[#EBD082] to-[#D4AF37] font-bold'
                  : 'text-[var(--muted)] hover:text-[#F7F6F2]'
              }`}
            >
              {isAr ? 'الشركة' : 'Company'}
            </Link>

            <Link
              href={`${prefix}/insights`}
              className={`px-3 xl:px-3.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${
                pathname.includes('/insights')
                  ? 'text-[#070708] bg-gradient-to-r from-[#EBD082] to-[#D4AF37] font-bold'
                  : 'text-[var(--muted)] hover:text-[#F7F6F2]'
              }`}
            >
              {isAr ? 'المقالات' : 'Insights'}
            </Link>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={isAr ? 'البحث في الخدمات والصفحات' : 'Search services and pages'}
              className="p-2 rounded-lg text-[var(--muted)] hover:text-[#EBD082] hover:bg-[#141417] transition-colors cursor-pointer"
            >
              <Search size={16} />
            </button>

            <Link
              href={switchLangHref}
              className="px-2 sm:px-2.5 py-1.5 rounded-lg font-mono text-xs font-semibold text-[var(--muted)] hover:text-[#EBD082] hover:bg-[#141417] transition-colors"
              title={isAr ? 'Switch to English' : 'التحويل إلى العربية'}
            >
              {isAr ? 'EN' : 'AR'}
            </Link>

            <a
              href="https://clients.stackway.net"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--line-strong)] bg-[#0E0E10] text-[#F7F6F2] hover:border-[#D4AF37] hover:bg-[#141417] text-xs font-semibold transition-all whitespace-nowrap"
              title={isAr ? 'دخول / تسجيل حساب' : 'Client Portal'}
            >
              <User size={14} className="text-[var(--accent)]" />
              <span>{isAr ? 'بوابة العملاء' : 'Client Portal'}</span>
            </a>

            <Link
              href={`${prefix}/start`}
              className="group hidden sm:inline-flex items-center gap-1.5 px-3.5 xl:px-4 py-2 rounded-xl bg-gradient-to-r from-[#EBD082] via-[#D4AF37] to-[#B89027] text-[#070708] text-xs font-bold hover:brightness-110 shadow-[0_6px_22px_-4px_rgba(212,175,55,0.45)] transition-all duration-200 whitespace-nowrap"
            >
              <span>{isAr ? 'ابدأ مشروعاً' : 'Start a Project'}</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 rtl:rotate-180"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={isAr ? 'فتح القائمة' : 'Open menu'}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl border border-[var(--line)] bg-[#141417] text-[var(--ink)] hover:border-[var(--accent)] transition-all cursor-pointer"
            >
              <Menu size={16} />
              <span className="text-xs font-semibold uppercase tracking-wider hidden xl:inline">
                {isAr ? 'القائمة' : 'Menu'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <MenuOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} lang={lang} />
    </>
  );
}
