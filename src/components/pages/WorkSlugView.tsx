'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  getProjectBySlug,
  getAdjacentProjects,
  ProjectShowcaseItem,
} from '@/content/projects-showcase';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FinalCta } from '@/components/sections/FinalCta';
import { Card3D } from '@/components/ui/Card3D';

interface WorkSlugViewProps {
  slug: string;
  lang?: 'en' | 'ar';
}

export function WorkSlugView({ slug, lang = 'en' }: WorkSlugViewProps) {
  const isAr = lang === 'ar';
  const prefix = isAr ? '/ar' : '';

  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(slug);
  const adjacentList: ProjectShowcaseItem[] = [prev, next].filter(
    (item): item is ProjectShowcaseItem => item !== null && item.slug !== project.slug
  );

  const title = isAr ? project.titleAr : project.title;
  const category = isAr ? project.category.ar : project.category.en;
  const overview = isAr ? project.overview.ar : project.overview.en;
  const builtItems = isAr ? project.whatWeBuilt.ar : project.whatWeBuilt.en;

  const industry = isAr ? project.specs.industry.ar : project.specs.industry.en;
  const services = isAr ? project.specs.services.ar : project.specs.services.en;
  const runsOn = isAr ? project.specs.runsOn.ar : project.specs.runsOn.en;
  const languages = isAr ? project.specs.languages.ar : project.specs.languages.en;
  const accentColor = project.color || '#D4AF37';

  return (
    <div className="relative z-10 pt-28 md:pt-40 pb-0 bg-transparent overflow-hidden">
      {/* 1. Project Hero */}
      <section className="relative isolate overflow-hidden pb-12 lg:pb-16 border-b border-[var(--line)]">
        <div aria-hidden="true" className="bg-grid mask-radial absolute inset-0 -z-10 opacity-60 pointer-events-none" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 opacity-40"
          style={{
            background: `radial-gradient(ellipse 50% 60% at 50% 0%, ${accentColor}35 0%, transparent 70%)`,
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 lg:col-span-7 space-y-6"
          >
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
                  <Link href={`${prefix}/work`} className="hover:text-[#EBD082] transition-colors">
                    {isAr ? 'أعمالنا' : 'Work'}
                  </Link>
                </li>
                <li>
                  <span className="text-[var(--line-strong)]">/</span>
                </li>
                <li>
                  <span className="text-[#F7F6F2] font-medium truncate max-w-[180px] sm:max-w-none" aria-current="page">
                    {title}
                  </span>
                </li>
              </ol>
            </nav>

            <div className="flex items-center gap-3 font-mono text-xs text-[var(--muted)] pt-2">
              <span className="h-px w-8" style={{ background: accentColor }} />
              <span className="tracking-widest uppercase font-semibold text-[#EBD082]">
                {isAr ? 'دراسة حالة تفصيلية' : 'Case study'}
              </span>
              <span className="text-[var(--line-strong)]">·</span>
              <span className="text-[#F7F6F2] font-mono tabular-nums">{project.number}</span>
            </div>

            <h1 className="hero-h1 text-[#F7F6F2]">
              {title}
            </h1>

            <p className="text-sm sm:text-lg md:text-xl text-[var(--muted)] max-w-2xl leading-relaxed font-sans">
              {category}
            </p>

            {project.liveUrl && (
              <div className="pt-2">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[#0E0E10] text-[#F7F6F2] font-medium text-xs sm:text-sm hover:border-[#D4AF37] hover:text-[#EBD082] transition-all shadow-lg group/link"
                >
                  <span>{isAr ? 'زيارة المنصة الحية مباشرة' : 'Visit live site'}</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 rtl:group-hover/link:-translate-x-0.5 rtl:scale-x-[-1]"
                  />
                </a>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex items-center justify-center select-none perspective-1200"
          >
            <div
              className="relative mx-auto aspect-square w-full max-w-[18rem] sm:max-w-[26rem] flex items-center justify-center"
              style={{ transform: 'rotateX(10deg) rotateY(-10deg)' }}
            >
              <svg viewBox="0 0 400 400" className="h-full w-full" fill="none" aria-hidden="true">
                <defs>
                  <radialGradient id={`project-core-glow-${slug}`} cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={accentColor} stopOpacity="0.42" />
                    <stop offset="60%" stopColor="#D4AF37" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#070708" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <circle cx="200" cy="200" r="170" fill={`url(#project-core-glow-${slug})`} opacity="0.6" />

                <g className="origin-center animate-[spin_90s_linear_infinite]" style={{ transformOrigin: '200px 200px' }}>
                  <ellipse cx="200" cy="200" rx="92" ry="57" stroke="rgba(212,175,55,0.45)" strokeWidth="0.8" />
                  <ellipse cx="200" cy="200" rx="140" ry="87" stroke="rgba(212,212,216,0.28)" strokeWidth="0.8" />
                  <ellipse cx="200" cy="200" rx="180" ry="112" stroke="rgba(212,175,55,0.22)" strokeWidth="0.8" />
                  <circle cx="292" cy="200" r="3" fill={accentColor} />
                  <circle cx="200" cy="257" r="3" fill={accentColor} />
                  <circle cx="108" cy="200" r="3" fill="#D4D4D8" />
                  <circle cx="200" cy="143" r="3" fill={accentColor} />
                </g>

                <g>
                  <rect
                    x="165"
                    y="165"
                    width="70"
                    height="70"
                    rx="18"
                    fill="#0E0E10"
                    stroke={accentColor}
                    strokeWidth="1.5"
                  />
                  <text
                    x="200"
                    y="209"
                    textAnchor="middle"
                    fill={accentColor}
                    fontFamily="var(--font-heading)"
                    fontWeight="900"
                    fontSize="32"
                  >
                    {project.number}
                  </text>
                </g>
              </svg>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Showcase Banner & Specs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 lg:pt-16">
        <Card3D intensity={3} className="rounded-t-2xl overflow-hidden">
          <div className="relative grid place-items-center overflow-hidden bg-[#070708] aspect-[21/9] max-sm:aspect-[4/3]">
            <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-50 pointer-events-none" />
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-75 pointer-events-none"
              style={{
                background: `radial-gradient(ellipse at 50% 100%, ${accentColor}38 0%, transparent 75%)`,
              }}
            />
            <div className="relative w-auto max-w-[70%] h-20 sm:h-28 flex items-center justify-center p-4 z-10">
              {project.logo ? (
                <Image
                  src={project.logo}
                  alt={title}
                  width={586}
                  height={140}
                  priority
                  className="relative max-h-20 sm:max-h-28 w-auto object-contain opacity-95"
                />
              ) : (
                <span className="font-heading font-black text-3xl sm:text-5xl gold-metallic-text">{title}</span>
              )}
            </div>
          </div>
        </Card3D>

        <dl className="grid gap-px overflow-hidden border-x border-b border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4 shadow-xl rounded-b-2xl">
          <div className="bg-[#0E0E10] p-4 sm:p-6">
            <dt className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
              {isAr ? 'المجال' : 'Industry'}
            </dt>
            <dd className="mt-2 text-sm sm:text-base font-medium text-[#F7F6F2] leading-snug">
              {industry || category}
            </dd>
          </div>
          <div className="bg-[#0E0E10] p-4 sm:p-6">
            <dt className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
              {isAr ? 'الخدمات المشمولة' : 'Services involved'}
            </dt>
            <dd className="mt-2 text-sm sm:text-base font-medium text-[#F7F6F2] leading-snug">
              {services || (isAr ? 'تطوير البرمجيات والأنظمة' : 'Custom Software & Systems')}
            </dd>
          </div>
          <div className="bg-[#0E0E10] p-4 sm:p-6">
            <dt className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
              {isAr ? 'تعمل على' : 'Runs on'}
            </dt>
            <dd className="mt-2 text-sm sm:text-base font-medium text-[#F7F6F2] leading-snug">
              {runsOn || 'Cloud Architecture'}
            </dd>
          </div>
          <div className="bg-[#0E0E10] p-4 sm:p-6">
            <dt className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
              {isAr ? 'اللغات' : 'Languages'}
            </dt>
            <dd className="mt-2 text-sm sm:text-base font-medium text-[#F7F6F2] leading-snug">
              {languages || (isAr ? 'العربية والإنجليزية' : 'Arabic & English')}
            </dd>
          </div>
        </dl>
      </section>

      {/* 3. Overview & What We Built */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-24 border-b border-[var(--line)]">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--muted)] flex items-center gap-2">
              <span className="size-2 rounded-full" style={{ background: accentColor }} />
              <span>{isAr ? 'نظرة عامة على المشروع' : 'Overview'}</span>
            </h2>
            <p className="text-xl sm:text-2xl lg:text-3xl font-normal leading-relaxed text-[#F7F6F2] text-balance">
              {overview}
            </p>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
              {isAr ? 'ما قمنا ببنائه وهندسته' : 'What we built'}
            </h2>
            <ul className="border-t border-[var(--line)] divide-y divide-[var(--line)]">
              {builtItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-4 py-4 text-sm sm:text-base text-[var(--muted)] hover:text-[#F7F6F2] transition-colors">
                  <span className="font-mono text-xs text-[#EBD082] pt-1 shrink-0 tabular-nums" dir="ltr">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Adjacent Projects (Only when available) */}
      {adjacentList.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-24 border-b border-[var(--line)]">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
              {isAr ? 'أعمال ومشاريع أخرى' : 'More work'}
            </h2>
            <Link
              href={`${prefix}/work`}
              className="text-xs font-mono text-[var(--accent)] hover:text-[#EBD082] hover:underline inline-flex items-center gap-1.5"
            >
              <span>{isAr ? 'استعراض كافة الأعمال' : 'All projects'}</span>
              <ArrowRight size={13} className="rtl:rotate-180" />
            </Link>
          </div>

          <ul className="grid gap-6 md:grid-cols-2">
            {adjacentList.map((adj) => {
              const adjTitle = isAr ? adj.titleAr : adj.title;
              const adjCat = isAr ? adj.category.ar : adj.category.en;
              return (
                <li key={adj.slug}>
                  <Link href={`${prefix}/work/${adj.slug}`} className="group block">
                    <Card3D intensity={5} className="rounded-2xl overflow-hidden">
                      <div className="relative grid place-items-center overflow-hidden bg-[#070708] aspect-[16/9] border-b border-[var(--line)]">
                        <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-50 pointer-events-none" />
                        <div className="relative w-auto max-w-[70%] h-12 flex items-center justify-center p-2 z-10">
                          {adj.logo ? (
                            <Image
                              src={adj.logo}
                              alt={adjTitle}
                              width={280}
                              height={70}
                              className="relative max-h-12 w-auto object-contain opacity-90 group-hover:scale-105 transition-transform"
                            />
                          ) : (
                            <span className="font-heading font-bold text-lg gold-metallic-text">{adjTitle}</span>
                          )}
                        </div>
                      </div>

                      <div className="relative z-10 flex items-center justify-between gap-4 p-5 sm:p-6">
                        <div>
                          <span className="block text-lg sm:text-xl font-bold font-heading text-[#F7F6F2] group-hover:text-[#EBD082] transition-colors">
                            {adjTitle}
                          </span>
                          <span className="block text-xs text-[var(--muted)] font-mono mt-1">
                            {adjCat}
                          </span>
                        </div>
                        <ArrowRight
                          size={18}
                          className="text-[var(--muted)] group-hover:text-[#EBD082] transition-all group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180"
                        />
                      </div>
                    </Card3D>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <FinalCta lang={lang} />
    </div>
  );
}
