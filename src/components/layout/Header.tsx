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
  const megaMenuContainerRef = useRef<HTMLDivElement | null>(null);

  const isAr = lang === 'ar' || pathname.startsWith('/ar');
  const prefix = isAr ? '/ar' : '';

  useEffect(() => {
    let prev = false;
    const handleScroll = () => {
      const next = window.scrollY > 30;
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
    const handleClickOutside = (e: MouseEvent) => {
      if (megaMenuContainerRef.current && !megaMenuContainerRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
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
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#070708]/92 backdrop-blur-xl py-3 border-b border-[var(--line)] shadow-[0_12px_40px_rgba(0,0,0,0.8)]'
            : 'bg-transparent py-4 md:py-5 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo with Metallic Gold 3D Badge */}
          <Link
            href={prefix || '/'}
            className="group flex items-center gap-2 sm:gap-3 transition-transform duration-200 hover:scale-[1.02] shrink-0"
            aria-label={isAr ? 'الصفحة الرئيسية لستاك واي' : 'Stackway home'}
          >
            <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-[#D4AF37]/70 shadow-[0_0_20px_rgba(212,175,55,0.28)] shrink-0 bg-[#070708]">
              <Image
                src="/images/stackway-brand-logo.webp"
                alt="Stackway"
                fill
                sizes="40px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col" dir="ltr">
              <span className="font-heading font-black text-lg sm:text-2xl tracking-tight gold-metallic-text select-none leading-none">
                STACKWAY<span className="text-[#EBD082]">.</span>
              </span>
              <span className="hidden sm:block text-[8px] sm:text-[9px] font-mono tracking-[0.2em] text-[#D4AF37]/85 uppercase mt-0.5 select-none">
                BUILD · GROW · TOGETHER
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label={isAr ? 'التنقل الرئيسي' : 'Primary'} className="mx-auto hidden lg:flex items-center gap-0.5 xl:gap-1.5">
            <Link
              href={prefix || '/'}
              className={`px-2.5 xl:px-3.5 py-2 rounded-lg text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${
                pathname === '/' || pathname === '/ar'
                  ? 'text-[#F7F6F2] bg-[var(--surface-strong)] border border-[var(--line)]'
                  : 'text-[var(--muted)] hover:text-[#F7F6F2] hover:bg-[var(--surface)]'
              }`}
            >
              {isAr ? 'الرئيسية' : 'Home'}
            </Link>

            {/* Services Mega-Menu */}
            <div
              ref={megaMenuContainerRef}
              className="relative"
              onMouseEnter={() => {
                if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
                setServicesOpen(true);
              }}
              onMouseLeave={() => {
                servicesTimeoutRef.current = setTimeout(() => setServicesOpen(false), 150);
              }}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen(!servicesOpen)}
                className={`flex items-center gap-1.5 px-2.5 xl:px-3.5 py-2 rounded-lg text-xs xl:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  servicesOpen || pathname.includes('/services')
                    ? 'text-[#F7F6F2] bg-[var(--surface-strong)] border border-[var(--line)]'
                    : 'text-[var(--muted)] hover:text-[#F7F6F2] hover:bg-[var(--surface)]'
                }`}
              >
                <span>{isAr ? 'الخدمات' : 'Services'}</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180 text-[#D4AF37]' : ''}`}
                />
              </button>

              {servicesOpen && (
                <div
                  className="fixed start-1/2 top-[4.5rem] -translate-x-1/2 rtl:translate-x-1/2 z-50 pt-2 w-[min(64rem,calc(100vw-3rem))]"
                  onMouseEnter={() => {
                    if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
                  }}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <div className="rounded-2xl obsidian-surface backdrop-blur-2xl shadow-[0_32px_90px_-15px_rgba(0,0,0,0.9)] overflow-hidden">
                    <div className="flex items-center justify-between border-b border-[var(--line)] px-6 py-3.5 bg-white/[0.02]">
                      <span className="font-mono text-xs tracking-wider uppercase text-[var(--accent)] font-semibold">
                        {isAr ? '// خمسة عشر تخصصاً هندسياً، فريق متكامل' : '// FIFTEEN SERVICES, ONE TEAM.'}
                      </span>
                      <Link
                        href={`${prefix}/services`}
                        onClick={() => setServicesOpen(false)}
                        className="text-xs font-mono text-[var(--muted)] hover:text-[#EBD082] flex items-center gap-1"
                      >
                        <span>{isAr ? 'عرض كافة الخدمات' : 'View all capabilities'}</span>
                        <ArrowUpRight size={12} className="rtl:scale-x-[-1]" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-4 gap-4 p-6">
                      {groups.map((group) => {
                        const items = SERVICES_LIST.filter((s) => s.group === group.key);
                        return (
                          <div key={group.key} className="space-y-2.5">
                            <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--muted)] pb-2 border-b border-[var(--line)]">
                              {group.label}
                            </h4>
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
                                    <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#070708] text-[var(--muted)] group-hover:text-[var(--accent)] border border-[var(--line)]">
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
              className={`px-2.5 xl:px-3.5 py-2 rounded-lg text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${
                pathname.includes('/solutions')
                  ? 'text-[#F7F6F2] bg-[var(--surface-strong)] border border-[var(--line)]'
                  : 'text-[var(--muted)] hover:text-[#F7F6F2] hover:bg-[var(--surface)]'
              }`}
            >
              {isAr ? 'الحلول' : 'Solutions'}
            </Link>

            <Link
              href={`${prefix}/work`}
              className={`px-2.5 xl:px-3.5 py-2 rounded-lg text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${
                pathname.includes('/work')
                  ? 'text-[#F7F6F2] bg-[var(--surface-strong)] border border-[var(--line)]'
                  : 'text-[var(--muted)] hover:text-[#F7F6F2] hover:bg-[var(--surface)]'
              }`}
            >
              {isAr ? 'أعمالنا' : 'Work'}
            </Link>

            <Link
              href={`${prefix}/company`}
              className={`px-2.5 xl:px-3.5 py-2 rounded-lg text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${
                pathname.includes('/company')
                  ? 'text-[#F7F6F2] bg-[var(--surface-strong)] border border-[var(--line)]'
                  : 'text-[var(--muted)] hover:text-[#F7F6F2] hover:bg-[var(--surface)]'
              }`}
            >
              {isAr ? 'الشركة' : 'Company'}
            </Link>

            <Link
              href={`${prefix}/insights`}
              className={`px-2.5 xl:px-3.5 py-2 rounded-lg text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${
                pathname.includes('/insights')
                  ? 'text-[#F7F6F2] bg-[var(--surface-strong)] border border-[var(--line)]'
                  : 'text-[var(--muted)] hover:text-[#F7F6F2] hover:bg-[var(--surface)]'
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
              className="p-2 rounded-lg text-[var(--muted)] hover:text-[#EBD082] hover:bg-[var(--surface)] transition-colors cursor-pointer"
            >
              <Search size={17} />
            </button>

            <Link
              href={switchLangHref}
              className="px-2 sm:px-2.5 py-1.5 rounded-lg font-mono text-xs font-semibold text-[var(--muted)] hover:text-[#EBD082] hover:bg-[var(--surface)] transition-colors"
              title={isAr ? 'Switch to English' : 'التحويل إلى العربية'}
            >
              {isAr ? 'EN' : 'AR'}
            </Link>

            <a
              href="https://clients.stackway.net"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[var(--line-strong)] bg-[#0E0E10]/85 text-[#F7F6F2] hover:border-[#D4AF37] hover:bg-[#141417] text-xs font-semibold tracking-wide backdrop-blur-sm transition-all whitespace-nowrap"
              title={isAr ? 'دخول / تسجيل حساب' : 'Login / Register'}
            >
              <User size={14} className="text-[var(--accent)]" />
              <span>{isAr ? 'تسجيل الدخول' : 'Login / Register'}</span>
            </a>

            <Link
              href={`${prefix}/start`}
              className="group hidden sm:inline-flex items-center gap-2 px-3.5 xl:px-4 py-2 rounded-lg bg-gradient-to-r from-[#EBD082] via-[#D4AF37] to-[#B89027] text-[#070708] text-xs font-bold hover:brightness-110 shadow-[0_6px_24px_-4px_rgba(212,175,55,0.45)] transition-all duration-200 whitespace-nowrap"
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
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)] transition-all cursor-pointer"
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
