'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Layers } from 'lucide-react';
import { PROJECTS_SHOWCASE, ProjectShowcaseItem } from '@/content/projects-showcase';
import { FinalCta } from '@/components/sections/FinalCta';
import { Card3D } from '@/components/ui/Card3D';
import { Button } from '@/components/ui/Button';

interface WorkPageViewProps {
  lang?: 'en' | 'ar';
}

interface ProjectCardData {
  slug: string;
  title: string;
  titleAr: string;
  tag: string;
  tagAr: string;
  desc: string;
  descAr: string;
  color: string;
  logo: string;
  liveUrl?: string;
}

export function WorkPageView({ lang = 'en' }: WorkPageViewProps) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';

  const projects: ProjectCardData[] = PROJECTS_SHOWCASE.map((proj: ProjectShowcaseItem) => ({
    slug: proj.slug,
    title: proj.title,
    titleAr: proj.titleAr,
    tag: proj.category.en,
    tagAr: proj.category.ar,
    desc: proj.overview.en,
    descAr: proj.overview.ar,
    color: proj.color,
    logo: proj.logo,
    liveUrl: proj.liveUrl,
  }));

  return (
    <div className="relative z-10 pt-28 md:pt-40 pb-0 bg-transparent overflow-hidden">
      {/* 1. Hero Section */}
      <section className="relative isolate overflow-hidden pb-16 lg:pb-24 border-b border-[var(--line)]">
        <div aria-hidden="true" className="bg-grid mask-radial absolute inset-0 -z-10 opacity-60 pointer-events-none" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgba(212,175,55,0.14),transparent)]"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid items-center gap-10 lg:grid-cols-12">
          <div className="relative z-10 lg:col-span-7 space-y-6">
            <nav aria-label="Breadcrumb">
              <ol className="font-mono text-xs flex items-center gap-2 text-[var(--muted)]">
                <li>
                  <Link href={prefix || '/'} className="hover:text-[#EBD082] transition-colors">
                    {isAr ? 'الرئيسية' : 'Home'}
                  </Link>
                </li>
                <li>
                  <span className="text-[var(--line-strong)]">/</span>
                </li>
                <li>
                  <span className="text-[#F7F6F2] font-medium" aria-current="page">
                    {isAr ? 'أعمالنا' : 'Work'}
                  </span>
                </li>
              </ol>
            </nav>

            <div className="flex items-center gap-3 font-mono text-xs text-[var(--muted)] pt-2">
              <span className="h-px w-8 bg-[var(--accent)]" />
              <span className="tracking-widest uppercase font-semibold text-[#EBD082]">
                {isAr ? 'أعمال ومشاريع مختارة' : 'Selected work'}
              </span>
            </div>

            <h1 className="hero-h1 text-[#F7F6F2]">
              {isAr ? 'مشاريع حقيقية. نتائج ملموسة.' : 'Real projects. Real results.'}
            </h1>

            <p className="text-sm sm:text-base md:text-xl text-[var(--muted)] max-w-2xl leading-relaxed font-sans">
              {isAr
                ? 'منصات وأنظمة برمجية نبنيها لشركات في مجالات الـ SaaS، التجارة الإلكترونية، التعليم والخدمات المؤسسية.'
                : 'Digital platforms and bespoke systems built across SaaS, commerce, and enterprise services.'}
            </p>
          </div>

          {/* 3D Gold & Platinum Architectural Gyroscope */}
          <div className="lg:col-span-5 flex items-center justify-center select-none perspective-1200">
            <div
              className="relative mx-auto aspect-square w-full max-w-[18rem] sm:max-w-[26rem] flex items-center justify-center"
              style={{ transform: 'rotateX(12deg) rotateY(-10deg)' }}
            >
              <svg viewBox="0 0 400 400" className="h-full w-full" fill="none" aria-hidden="true">
                <defs>
                  <radialGradient id="work-gold-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#EBD082" stopOpacity="0.45" />
                    <stop offset="55%" stopColor="#D4AF37" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#070708" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <circle cx="200" cy="200" r="170" fill="url(#work-gold-glow)" opacity="0.6" />

                <g className="origin-center animate-[spin_90s_linear_infinite]" style={{ transformOrigin: '200px 200px' }}>
                  <ellipse cx="200" cy="200" rx="92" ry="57" stroke="rgba(212,175,55,0.45)" strokeWidth="0.9" />
                  <ellipse cx="200" cy="200" rx="140" ry="87" stroke="rgba(212,212,216,0.28)" strokeWidth="0.8" />
                  <ellipse cx="200" cy="200" rx="180" ry="112" stroke="rgba(212,175,55,0.22)" strokeWidth="0.8" />

                  <circle cx="292" cy="200" r="3.5" fill="#EBD082" />
                  <circle cx="200" cy="257" r="3" fill="#D4AF37" />
                  <circle cx="108" cy="200" r="3" fill="#D4D4D8" />
                  <circle cx="200" cy="143" r="3.5" fill="#EBD082" />
                </g>

                <g>
                  <rect
                    x="165"
                    y="165"
                    width="70"
                    height="70"
                    rx="18"
                    fill="#0E0E10"
                    stroke="#D4AF37"
                    strokeWidth="1.5"
                  />
                  <text
                    x="200"
                    y="211"
                    textAnchor="middle"
                    fill="#EBD082"
                    fontFamily="var(--font-heading)"
                    fontWeight="900"
                    fontSize="34"
                  >
                    S
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Projects Grid or 3D Empty Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-24">
        {projects.length === 0 ? (
          <Card3D intensity={4} className="rounded-3xl p-8 sm:p-12 md:p-16 text-center space-y-6">
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <div className="w-16 h-16 mx-auto rounded-2xl border border-[var(--line-strong)] bg-[#070708] flex items-center justify-center shadow-[0_12px_30px_rgba(212,175,55,0.22)]">
                <Layers size={28} className="text-[#EBD082]" />
              </div>

              <span className="mono-tag inline-block text-xs text-[#EBD082] px-3 py-1 rounded-full border border-[var(--line-strong)] bg-[var(--accent-light)]">
                {isAr ? '// جاري تحديث المعرض' : '// PORTFOLIO VAULT'}
              </span>

              <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#F7F6F2]">
                {isAr
                  ? 'معرض الأعمال الجديدة قيد التجهيز'
                  : 'New flagship projects coming shortly'}
              </h2>

              <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                {isAr
                  ? 'نعمل حالياً على توثيق أحدث المنصات والأنظمة التي أطلقناها لعرضها بدراسات حالة تفصيلية وتجربة ثلاثية الأبعاد.'
                  : 'We are currently curating detailed architectural case studies for our latest platforms and cloud deployments.'}
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <Button href={`${prefix}/start`} variant="primary" size="md">
                  {isAr ? 'ابدأ مشروعاً جديداً' : 'Start a Project'}
                </Button>
                <Button href={`${prefix}/services`} variant="secondary" size="md">
                  {isAr ? 'تصفح الخدمات الهندسية' : 'Explore Services'}
                </Button>
              </div>
            </div>
          </Card3D>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((proj) => {
              const title = isAr ? proj.titleAr : proj.title;
              const tag = isAr ? proj.tagAr : proj.tag;
              const desc = isAr ? proj.descAr : proj.desc;

              return (
                <li key={proj.slug}>
                  <Link href={`${prefix}/work/${proj.slug}`} className="group block h-full">
                    <Card3D intensity={6} className="flex h-full flex-col rounded-2xl overflow-hidden">
                      <div className="relative grid place-items-center overflow-hidden bg-[#070708] aspect-[4/3] border-b border-[var(--line)]">
                        <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-50 pointer-events-none" />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none"
                          style={{
                            background: `radial-gradient(ellipse at 50% 100%, ${proj.color || '#D4AF37'}38 0%, transparent 70%)`,
                          }}
                        />
                        <div className="relative w-auto max-w-[72%] h-16 flex items-center justify-center p-2 z-10">
                          {proj.logo ? (
                            <Image
                              src={proj.logo}
                              alt={title}
                              width={280}
                              height={80}
                              className="relative max-h-16 w-auto object-contain opacity-90 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                            />
                          ) : (
                            <span className="font-heading font-bold text-xl gold-metallic-text">{title}</span>
                          )}
                        </div>
                      </div>

                      <div className="relative z-10 flex flex-1 flex-col gap-3 p-5 sm:p-6">
                        <p className="font-mono text-xs flex items-center gap-2 text-[var(--muted)]">
                          <span className="size-2 rounded-full shrink-0" style={{ background: proj.color || '#D4AF37' }} />
                          <span className="truncate">{tag}</span>
                        </p>

                        <h2 className="text-xl sm:text-2xl font-bold font-heading text-[#F7F6F2] tracking-tight group-hover:text-[#EBD082] transition-colors">
                          {title}
                        </h2>

                        <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed line-clamp-3">
                          {desc}
                        </p>

                        <span className="mt-auto inline-flex items-center gap-2 pt-4 text-xs sm:text-sm font-semibold text-[#F7F6F2] group-hover:text-[#EBD082] transition-colors">
                          <span>{isAr ? 'عرض دراسة المشروع' : 'View project'}</span>
                          <ArrowRight
                            size={14}
                            className="transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180"
                          />
                        </span>
                      </div>
                    </Card3D>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <FinalCta lang={lang} />
    </div>
  );
}
