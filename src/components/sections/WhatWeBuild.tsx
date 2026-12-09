'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICES_LIST } from '@/content/site-data';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Card3D } from '@/components/ui/Card3D';
import { ArrowUpRight } from 'lucide-react';

interface WhatWeBuildProps {
  lang?: 'en' | 'ar';
}

export function WhatWeBuild({ lang = 'en' }: WhatWeBuildProps) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';
  const [selectedId, setSelectedId] = useState<string>(SERVICES_LIST[0].id);
  const [userInteracted, setUserInteracted] = useState(false);
  const autoTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const selectedService = SERVICES_LIST.find((s) => s.id === selectedId) || SERVICES_LIST[0];

  useEffect(() => {
    if (userInteracted) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    autoTimerRef.current = setInterval(() => {
      setSelectedId((prev) => {
        const currentIndex = SERVICES_LIST.findIndex((s) => s.id === prev);
        const nextIndex = (currentIndex + 1) % SERVICES_LIST.length;
        return SERVICES_LIST[nextIndex].id;
      });
    }, 6000);

    return () => {
      if (autoTimerRef.current) clearInterval(autoTimerRef.current);
    };
  }, [userInteracted]);

  const handleSelect = (id: string) => {
    setUserInteracted(true);
    setSelectedId(id);
  };

  const groups = [
    { key: 'technology', label: isAr ? 'التكنولوجيا البرمجية' : 'Technology' },
    { key: 'infrastructure', label: isAr ? 'البنية التحتية والخدمات' : 'Infrastructure & Digital Services' },
    { key: 'growth', label: isAr ? 'النمو والتسويق' : 'Growth' },
    { key: 'brand', label: isAr ? 'الهوية والمحتوى' : 'Brand' },
  ];

  return (
    <section id="services" className="py-24 md:py-32 border-b border-[var(--line)] bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          number="02"
          eyebrow={isAr ? 'مجالات العمل والخدمات' : 'WHAT WE BUILD'}
          title={isAr ? 'كل ما تحتاجه للبناء والإطلاق والنمو.' : 'Everything you need to build, launch and grow.'}
          subtitle={
            isAr
              ? 'خمس عشرة خدمة متخصصة، تحت إشراف فريق هندسي واحد. اختر التخصص لتكتشف كيف نجسده على أرض الواقع.'
              : 'Fifteen services, one team. Choose a capability to see how it takes shape.'
          }
        />

        {/* Mobile Horizontal Scroll-Snap Chips */}
        <div className="lg:hidden flex overflow-x-auto gap-2 pb-4 mb-6 -mx-4 px-4 sm:-mx-6 sm:px-6 no-scrollbar mask-gradient-x">
          {SERVICES_LIST.map((service) => {
            const isSelected = service.id === selectedId;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => handleSelect(service.id)}
                className={`shrink-0 px-3.5 sm:px-4 py-2 rounded-xl border text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#EBD082] to-[#D4AF37] text-[#070708] font-bold border-[#EBD082]'
                    : 'bg-[#0E0E10] text-[var(--muted)] border-[var(--line)]'
                }`}
              >
                <span className="font-mono me-1.5 opacity-75 tabular-nums">{service.number}</span>
                <span>{isAr ? service.title.ar : service.title.en}</span>
              </button>
            );
          })}
        </div>

        {/* Desktop Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Grouped Vertical Tabs */}
          <div className="hidden lg:block lg:col-span-5 space-y-8 pe-4">
            {groups.map((group) => {
              const servicesInGroup = SERVICES_LIST.filter((s) => s.group === group.key);

              return (
                <div key={group.key} className="space-y-2">
                  <span className="mono-tag text-[11px] text-[var(--muted)] tracking-wider uppercase px-3">
                    // {group.label}
                  </span>
                  <div className="space-y-1">
                    {servicesInGroup.map((service) => {
                      const isSelected = service.id === selectedId;

                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => handleSelect(service.id)}
                          className={`relative w-full text-start px-4 py-3 rounded-xl transition-all duration-200 flex items-center justify-between group cursor-pointer ${
                            isSelected ? 'text-[#F7F6F2]' : 'text-[var(--muted)] hover:text-[#F7F6F2] hover:bg-[#141417]/70'
                          }`}
                        >
                          {isSelected && (
                            <motion.div
                              layoutId="activeServiceTabPill"
                              className="absolute inset-0 bg-[#141417] border border-[var(--line-strong)] rounded-xl -z-10 shadow-[0_10px_28px_-10px_rgba(212,175,55,0.2)]"
                              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                            />
                          )}

                          <div className="flex items-center gap-3">
                            <span
                              className={`font-mono text-xs font-semibold tabular-nums ${
                                isSelected ? 'text-[#EBD082]' : 'text-[var(--muted)]'
                              }`}
                            >
                              {service.number}
                            </span>
                            <span className="font-medium text-sm md:text-base">
                              {isAr ? service.title.ar : service.title.en}
                            </span>
                          </div>

                          <span
                            className={`mono-tag text-[10px] px-2 py-0.5 rounded border ${
                              isSelected
                                ? 'bg-[var(--accent-light)] border-[var(--line-strong)] text-[#EBD082] font-bold'
                                : 'bg-[#0E0E10] border-[var(--line-neutral)] text-[var(--muted)]'
                            }`}
                          >
                            {service.code}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            <div className="pt-4">
              <Link
                href={`${prefix}/services`}
                className="inline-flex items-center gap-2 text-sm font-mono text-[var(--accent)] hover:text-[#EBD082] hover:underline"
              >
                <span>{isAr ? 'عرض كافة الخدمات بتفاصيلها الكاملة' : 'Explore all capabilities & scopes'}</span>
                <ArrowUpRight size={14} className="rtl:scale-x-[-1]" />
              </Link>
            </div>
          </div>

          {/* Right Column: Sticky 3D Detail Panel */}
          <div className="lg:col-span-7 sticky top-28 perspective-1200">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedService.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card3D intensity={5} className="p-5 sm:p-8 md:p-12 rounded-3xl flex flex-col justify-between min-h-[420px] md:min-h-[500px]">
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6">
                      <span className="mono-tag text-xs font-bold text-[#EBD082] px-3 py-1 rounded-full bg-[var(--accent-light)] border border-[var(--line-strong)] tabular-nums">
                        {selectedService.number} / {selectedService.code}
                      </span>
                      <span className="mono-tag text-xs text-[var(--muted)]">
                        {isAr ? selectedService.groupName.ar : selectedService.groupName.en}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold font-heading text-[#F7F6F2] mb-4">
                      {isAr ? selectedService.title.ar : selectedService.title.en}
                    </h3>

                    <p className="text-base md:text-lg text-[#D4D4D8] font-medium mb-3 leading-relaxed">
                      {isAr ? selectedService.subtitle.ar : selectedService.subtitle.en}
                    </p>

                    <p className="text-xs sm:text-sm md:text-base text-[var(--muted)] mb-8 leading-relaxed">
                      {isAr ? selectedService.description.ar : selectedService.description.en}
                    </p>

                    <div className="space-y-2.5 mb-8 sm:mb-10">
                      <span className="mono-tag text-xs text-[var(--muted)] tracking-wider uppercase block mb-1">
                        {isAr ? '// مخرجات التنفيذ' : '// WHAT WE DELIVER'}
                      </span>
                      {(isAr ? selectedService.deliverables.ar : selectedService.deliverables.en).map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3 text-xs md:text-sm text-[var(--ink)]">
                          <div className="w-1.5 h-1.5 rotate-45 bg-[var(--accent)] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3D Layered Architectural Module Stage */}
                  <div className="relative z-10 my-4 sm:my-6 p-4 sm:p-6 rounded-2xl border border-[var(--line)] bg-[#070708]/95 overflow-hidden">
                    <div className="flex items-center justify-between mb-3 border-b border-[var(--line)] pb-2 text-[10px] font-mono text-[var(--muted)]">
                      <span>SYSTEM_MODULE // {selectedService.code}</span>
                      <span className="text-[#EBD082] tabular-nums">ONLINE // 99.9%</span>
                    </div>

                    <div className="h-32 flex items-center justify-center perspective-1200">
                      <div
                        className="w-full max-w-md flex items-center justify-center"
                        style={{ transform: 'rotateX(10deg)' }}
                      >
                        <div className="w-full flex items-center justify-center">
                          {selectedService.iconType === 'browser' && (
                            <div
                              className="w-full h-28 border border-[var(--line-strong)] rounded-xl p-3 flex flex-col justify-between bg-[#141417]/80 shadow-xl"
                              style={{ transform: 'rotateX(8deg) rotateY(-4deg)' }}
                            >
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                                <div className="w-2 h-2 rounded-full bg-[#D4D4D8]/60" />
                                <div className="w-2 h-2 rounded-full bg-[#9A9892]/50" />
                                <div className="h-2 w-36 bg-white/10 rounded-full ms-2" />
                              </div>
                              <div className="grid grid-cols-3 gap-2">
                                <div className="h-12 bg-[var(--accent-light)] border border-[var(--line-strong)] rounded-lg" />
                                <div className="h-12 bg-white/[0.04] border border-white/10 rounded-lg" />
                                <div className="h-12 bg-white/[0.04] border border-white/10 rounded-lg" />
                              </div>
                            </div>
                          )}

                          {selectedService.iconType === 'phone' && (
                            <div
                              className="w-36 h-28 border-2 border-[var(--line-strong)] rounded-2xl p-2.5 flex flex-col justify-between bg-[#141417] shadow-2xl"
                              style={{ transform: 'rotateY(-12deg) rotateX(8deg)' }}
                            >
                              <div className="w-8 h-1 bg-[#D4AF37]/60 rounded-full mx-auto" />
                              <div className="space-y-1.5">
                                <div className="h-2 w-full bg-[var(--accent-light)] border border-[var(--line)] rounded" />
                                <div className="h-2 w-3/4 bg-white/10 rounded" />
                              </div>
                              <div className="w-4 h-4 rounded-full bg-gradient-to-br from-[#EBD082] to-[#D4AF37] mx-auto" />
                            </div>
                          )}

                          {selectedService.iconType === 'cart' && (
                            <div
                              className="p-4 rounded-xl border border-[var(--line-strong)] bg-[#141417] flex items-center gap-3 shadow-2xl"
                              style={{ transform: 'rotateX(8deg) rotateY(8deg)' }}
                            >
                              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#EBD082] to-[#D4AF37] text-[#070708] flex items-center justify-center font-bold text-xs">
                                SHOP
                              </div>
                              <div>
                                <div className="text-xs font-bold text-[#F7F6F2]">1-Click Fast Checkout</div>
                                <div className="text-[10px] text-[#EBD082] font-mono tabular-nums">Conversion: 4.8%</div>
                              </div>
                            </div>
                          )}

                          {selectedService.iconType === 'nodes' && (
                            <div className="flex items-center gap-3 sm:gap-4 flex-wrap justify-center">
                              <div className="px-3 py-1.5 rounded-lg border border-[var(--line-strong)] bg-[var(--accent-light)] text-xs font-mono text-[#EBD082]">
                                Core ERP
                              </div>
                              <div className="w-6 sm:w-8 h-0.5 bg-[#D4AF37]" />
                              <div className="px-3 py-1.5 rounded-lg border border-[var(--line-neutral)] bg-[#141417] text-xs font-mono text-[#D4D4D8]">
                                API Gateway
                              </div>
                              <div className="w-6 sm:w-8 h-0.5 bg-white/20" />
                              <div className="px-3 py-1.5 rounded-lg border border-[var(--line-neutral)] bg-[#141417] text-xs font-mono text-[#D4D4D8]">
                                Microservices
                              </div>
                            </div>
                          )}

                          {selectedService.iconType !== 'browser' &&
                            selectedService.iconType !== 'phone' &&
                            selectedService.iconType !== 'cart' &&
                            selectedService.iconType !== 'nodes' && (
                              <div className="p-3.5 rounded-xl border border-[var(--line-strong)] bg-[#141417] text-xs font-mono shadow-xl">
                                <span className="text-[#EBD082] font-bold">{selectedService.code}</span> :: ACTIVE PROTOCOL
                              </div>
                            )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Action Link */}
                  <div className="relative z-10 pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
                    <Button
                      href={`${prefix}/services/${selectedService.slug}`}
                      variant="primary"
                      size="md"
                    >
                      {isAr ? `استكشف ${selectedService.title.ar}` : `Explore ${selectedService.title.en}`}
                    </Button>

                    <span className="text-xs font-mono text-[var(--muted)] tabular-nums">
                      EST_TIME // 2-4 WEEKS
                    </span>
                  </div>
                </Card3D>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
