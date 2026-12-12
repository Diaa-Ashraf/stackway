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
import { ProjectDeviceShowcase3D } from '@/components/motion/ProjectDeviceShowcase3D';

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
      {/* 1. Project Architectural Hero */}
      <section className="relative isolate overflow-hidden pb-12 lg:pb-16 border-b border-[var(--line)]">
        <div aria-hidden="true" className="bg-grid mask-radial absolute inset-0 -z-10 opacity-50 pointer-events-none" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 opacity-40"
          style={{
            background: `radial-gradient(ellipse 50% 60% at 50% 0%, ${accentColor}35 0%, transparent 70%)`,
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 lg:col-span-7 space-y-6"
          >
            <nav aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'}>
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
                  <span className="inline-block align-bottom text-[#F7F6F2] font-medium truncate max-w-[180px] sm:max-w-none" aria-current="page">
                    {title}
                  </span>
                </li>
              </ol>
            </nav>

            <div className="flex items-center gap-3 font-mono text-xs text-[var(--muted)] pt-2">
              <span className="w-2 h-2 rotate-45" style={{ background: accentColor }} />
              <span className="tracking-widest uppercase font-semibold text-[#EBD082]">
                {isAr ? 'دراسة حالة تفصيلية' : 'Case study'}
              </span>
              <span className="text-[var(--line-strong)]">·</span>
              <span className="text-[#F7F6F2] font-mono tabular-nums">{project.number}</span>
            </div>

            <h1 className="hero-h1 text-[#F7F6F2]">{title}</h1>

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

          {/* 3D Isometric Case Spec Monolith (Replaces gyroscope SVG) */}
          <div className="lg:col-span-5 perspective-1200 flex items-center justify-center">
            <Card3D
              intensity={6}
              className="w-full max-w-sm rounded-3xl p-6 sm:p-8 arch-corner-frame space-y-5"
            >
              <div className="relative z-10 flex items-center justify-between border-b border-[var(--line)] pb-4">
                <span className="font-mono text-xs text-[#EBD082] font-bold tabular-nums">
                  {isAr ? `مشروع #${project.number}` : `CASE #${project.number}`}
                </span>
                <span className="w-2.5 h-2.5 rotate-45" style={{ background: accentColor }} />
              </div>
              <div className="relative z-10 space-y-3 text-xs font-mono">
                <div className="flex justify-between gap-3">
                  <span className="text-[var(--muted)]">{isAr ? 'القطاع' : 'INDUSTRY'}</span>
                  <span className="text-[#F7F6F2] text-end">{industry}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[var(--muted)]">{isAr ? 'البنية' : 'RUNTIME'}</span>
                  <span className="text-[#EBD082] text-end">{runsOn}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[var(--muted)]">{isAr ? 'اللغات' : 'LOCALES'}</span>
                  <span className="text-[#F7F6F2] text-end">{languages}</span>
                </div>
              </div>
            </Card3D>
          </div>
        </div>
      </section>

      {/* 2. Showcase Banner & Specs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 lg:pt-16">
        <Card3D intensity={3} className="group rounded-t-2xl overflow-hidden">
          <div className="relative grid place-items-center overflow-hidden bg-[#070708] min-h-[290px] sm:min-h-[420px] lg:min-h-[500px]">
            <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-50 pointer-events-none" />
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-75 pointer-events-none"
              style={{
                background: `radial-gradient(ellipse at 50% 100%, ${accentColor}38 0%, transparent 75%)`,
              }}
            />
            <ProjectDeviceShowcase3D
              title={title}
              desktopImage={project.desktopImage}
              mobileImages={project.mobileImages}
              logo={project.logo}
              accentColor={accentColor}
              variant="banner"
              priority
            />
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

      {/* 2.5 Responsive Multi-Device Gallery */}
      {(project.desktopImage || (project.desktopGallery && project.desktopGallery.length > 0) || (project.mobileImages && project.mobileImages.length > 0)) && (() => {
        const hasMobile = Boolean(project.mobileImages && project.mobileImages.length > 0);
        const desktopScreens = [project.desktopImage, ...(project.desktopGallery || [])].filter(
          (src): src is string => Boolean(src)
        );
        const isDesktopOnlyMulti = !hasMobile && desktopScreens.length > 1;

        return (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 lg:pt-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] flex items-center gap-2">
                  <span className="size-2 rounded-full" style={{ background: accentColor }} />
                  <span>
                    {hasMobile
                      ? isAr
                        ? 'واجهة المنصة عبر الأجهزة'
                        : 'Multi-Device Interface'
                      : desktopScreens.length > 1
                        ? isAr
                          ? 'واجهات سطح المكتب'
                          : 'Multi-Screen Desktop Interface'
                        : isAr
                          ? 'واجهة المنصة'
                          : 'Desktop Platform Interface'}
                  </span>
                </h2>
                <p className="mt-2 text-lg sm:text-xl font-heading font-bold text-[#F7F6F2]">
                  {hasMobile
                    ? isAr
                      ? 'تجربة متكاملة على شاشات الكمبيوتر والموبايل'
                      : 'Precision-built across desktop and mobile viewports'
                    : desktopScreens.length > 1
                      ? isAr
                        ? 'استعراض شامل لشاشات المنصة والكتالوج التفاعلي'
                        : 'Key desktop platform views and product discovery screens'
                      : isAr
                        ? 'استعراض الواجهة الرئيسية للمنصة ولوحة التحكم'
                        : 'Primary desktop platform view and live operational interface'}
                </p>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
                {hasMobile
                  ? isAr
                    ? 'ديسكتوب + موبايل RTL'
                    : 'Desktop + Mobile Viewport'
                  : desktopScreens.length > 1
                    ? isAr
                      ? 'استعراض سطح المكتب'
                      : 'Desktop Viewports'
                    : isAr
                      ? 'نسخة سطح المكتب'
                      : 'Desktop Viewport'}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {desktopScreens.map((deskSrc, idx) => (
                <Card3D
                  key={deskSrc}
                  intensity={4}
                  className={`${
                    hasMobile
                      ? 'lg:col-span-7'
                      : isDesktopOnlyMulti
                        ? desktopScreens.length === 3 && idx === 0
                          ? 'lg:col-span-12'
                          : 'lg:col-span-6'
                        : 'lg:col-span-12 max-w-4xl mx-auto w-full'
                  } rounded-2xl p-4 sm:p-5 obsidian-surface border border-[var(--line)] flex flex-col`}
                >
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--line)]">
                    <div className="flex items-center gap-1.5">
                      <span className="size-2.5 rounded-full bg-[#D4AF37]/80" />
                      <span className="size-2.5 rounded-full bg-white/20" />
                      <span className="size-2.5 rounded-full bg-white/10" />
                    </div>
                    <span className="font-mono text-[11px] text-[var(--muted)] uppercase tracking-wider tabular-nums">
                      {desktopScreens.length > 1
                        ? isAr
                          ? `نسخة سطح المكتب ${String(idx + 1).padStart(2, '0')}`
                          : `Desktop View ${String(idx + 1).padStart(2, '0')}`
                        : isAr
                          ? 'نسخة سطح المكتب'
                          : 'Desktop Viewport'}
                    </span>
                  </div>
                  <div
                    className={`relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#070708] ${
                      isDesktopOnlyMulti ? 'aspect-[16/9]' : 'aspect-[16/10]'
                    }`}
                  >
                    <Image
                      src={deskSrc}
                      alt={`${title} desktop view ${idx + 1}`}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                </Card3D>
              ))}

              {hasMobile && project.mobileImages && (
                <div
                  className={`grid gap-4 sm:gap-5 ${
                    desktopScreens.length > 0
                      ? project.mobileImages.length === 1
                        ? 'lg:col-span-5 grid-cols-1 max-w-[270px] mx-auto w-full'
                        : 'lg:col-span-5 grid-cols-2'
                      : 'lg:col-span-12 grid-cols-1 sm:grid-cols-2 md:grid-cols-3'
                  }`}
                >
                  {project.mobileImages.map((mobImg, idx) => (
                    <Card3D
                      key={mobImg}
                      intensity={5}
                      className="rounded-2xl p-3 sm:p-4 obsidian-surface border border-[var(--line)] flex flex-col items-center"
                    >
                      <div className="w-full flex items-center justify-between pb-2.5 mb-2.5 border-b border-[var(--line)]">
                        <span className="w-6 h-1 rounded-full bg-[#D4AF37]/60" />
                        <span className="font-mono text-[10px] text-[var(--muted)] uppercase tabular-nums">
                          {isAr
                            ? `موبايل ${String(idx + 1).padStart(2, '0')}`
                            : `Mobile ${String(idx + 1).padStart(2, '0')}`}
                        </span>
                      </div>
                      <div className="relative w-full aspect-[9/19] overflow-hidden rounded-[1.1rem] border border-[#D4AF37]/35 bg-[#070708] shadow-[0_14px_34px_rgba(0,0,0,0.85)]">
                        <Image
                          src={mobImg}
                          alt={`${title} mobile screen ${idx + 1}`}
                          fill
                          className="object-cover object-top"
                        />
                      </div>
                    </Card3D>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })()}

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

      {/* 4. Adjacent Projects */}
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

          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {adjacentList.map((adj) => {
              const adjTitle = isAr ? adj.titleAr : adj.title;
              const adjCat = isAr ? adj.category.ar : adj.category.en;
              return (
                <li key={adj.slug} className="min-w-0">
                  <Link href={`${prefix}/work/${adj.slug}`} className="group block">
                    <Card3D intensity={5} className="rounded-2xl overflow-hidden arch-corner-frame">
                      <div className="relative grid place-items-center overflow-hidden bg-[#070708] aspect-[4/3] border-b border-[var(--line)]">
                        <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-50 pointer-events-none" />
                        <ProjectDeviceShowcase3D
                          title={adjTitle}
                          desktopImage={adj.desktopImage}
                          mobileImages={adj.mobileImages}
                          logo={adj.logo}
                          accentColor={adj.color}
                          variant="card"
                        />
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
