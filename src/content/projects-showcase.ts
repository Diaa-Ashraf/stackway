// Detailed project showcase structure ready for Stackway's new client portfolio case studies

export interface ProjectShowcaseItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  titleAr: string;
  category: { en: string; ar: string };
  color: string;
  logo: string;
  liveUrl?: string;
  specs: {
    industry: { en: string; ar: string };
    services: { en: string; ar: string };
    runsOn: { en: string; ar: string };
    languages: { en: string; ar: string };
  };
  overview: { en: string; ar: string };
  whatWeBuilt: { en: string[]; ar: string[] };
}

export const PROJECTS_SHOWCASE: ProjectShowcaseItem[] = [];

export function getProjectBySlug(slug: string): ProjectShowcaseItem | undefined {
  return PROJECTS_SHOWCASE.find((p) => p.slug === slug);
}

export function getAdjacentProjects(
  slug: string
): { prev: ProjectShowcaseItem | null; next: ProjectShowcaseItem | null } {
  if (PROJECTS_SHOWCASE.length === 0) {
    return { prev: null, next: null };
  }
  const index = PROJECTS_SHOWCASE.findIndex((p) => p.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const nextIndex = (safeIndex + 1) % PROJECTS_SHOWCASE.length;
  const prevIndex = (safeIndex - 1 + PROJECTS_SHOWCASE.length) % PROJECTS_SHOWCASE.length;
  return {
    prev: PROJECTS_SHOWCASE[prevIndex],
    next: PROJECTS_SHOWCASE[nextIndex],
  };
}
