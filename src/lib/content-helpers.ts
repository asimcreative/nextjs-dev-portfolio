/**
 * Small, pure helpers that turn raw content into what the UI shows.
 * Pure on purpose: no React, no DOM, no Date.now() unless passed in.
 */

import type { Content, Experience, Project, YearMonth } from './types';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const ALL_TAG = 'All';

/** Parse "YYYY-MM" into a { year, month } pair (month is 1-12), or null. */
export function parseYearMonth(value: string | undefined): { year: number; month: number } | null {
  if (!value) return null;
  const match = /^(\d{4})-(\d{1,2})$/.exec(value.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (month < 1 || month > 12) return null;
  return { year, month };
}

/** "2023-04" -> "Apr 2023". Uses fixed English names so server and client agree. */
export function formatYearMonth(value: YearMonth | string): string {
  const parsed = parseYearMonth(value);
  if (!parsed) return String(value);
  return `${MONTHS[parsed.month - 1]} ${parsed.year}`;
}

/** "Apr 2023 – Present" or "Sep 2020 – Mar 2023". */
export function formatDateRange(start: YearMonth | string, end?: YearMonth | string): string {
  return `${formatYearMonth(start)} – ${end ? formatYearMonth(end) : 'Present'}`;
}

/**
 * Human duration between two months, inclusive of the start month, e.g.
 * "2 yrs 7 mos". `now` is only used when there is no end date.
 */
export function formatDuration(start: YearMonth | string, end?: YearMonth | string, now: Date = new Date()): string {
  const from = parseYearMonth(start);
  const to = end ? parseYearMonth(end) : { year: now.getUTCFullYear(), month: now.getUTCMonth() + 1 };
  if (!from || !to) return '';
  const total = Math.max(1, (to.year - from.year) * 12 + (to.month - from.month) + 1);
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} yr${years === 1 ? '' : 's'}`);
  if (months) parts.push(`${months} mo${months === 1 ? '' : 's'}`);
  return parts.join(' ');
}

/** Newest role first; current roles (no end date) before finished ones. */
export function sortExperience(items: Experience[]): Experience[] {
  const key = (v?: string) => {
    const p = parseYearMonth(v);
    return p ? p.year * 12 + p.month : Number.POSITIVE_INFINITY;
  };
  return [...items].sort((a, b) => key(b.end) - key(a.end) || key(b.start) - key(a.start));
}

/** Featured projects first, then newest first. Stable for equal keys. */
export function sortProjects(projects: Project[]): Project[] {
  return projects
    .map((project, index) => ({ project, index }))
    .sort(
      (a, b) =>
        Number(Boolean(b.project.featured)) - Number(Boolean(a.project.featured)) ||
        b.project.year - a.project.year ||
        a.index - b.index,
    )
    .map(({ project }) => project);
}

/** Filter buttons: "All" followed by tags ordered by how often they are used. */
export function getProjectTags(projects: Project[]): string[] {
  const counts = new Map<string, number>();
  for (const project of projects) {
    for (const tag of new Set(project.tags)) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  const tags = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([tag]) => tag);
  return [ALL_TAG, ...tags];
}

export function filterProjects(projects: Project[], tag: string): Project[] {
  if (!tag || tag === ALL_TAG) return projects;
  return projects.filter((p) => p.tags.includes(tag));
}

/** Count projects per tag, including the "All" bucket. */
export function countByTag(projects: Project[]): Record<string, number> {
  const counts: Record<string, number> = { [ALL_TAG]: projects.length };
  for (const p of projects) for (const tag of new Set(p.tags)) counts[tag] = (counts[tag] ?? 0) + 1;
  return counts;
}

/** Normalise a base path: "" or "/sub" (leading slash, no trailing slash). */
export function normalizeBasePath(basePath: string | undefined): string {
  const trimmed = (basePath ?? '').trim().replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}` : '';
}

/**
 * Prefix a public asset path or a link to a page of this site with the
 * configured base path. External URLs, data URIs and in-page anchors are
 * returned untouched. Plain `<a href>` needs this; `next/link` adds it itself.
 */
export function withBasePath(path: string, basePath: string | undefined = process.env.NEXT_PUBLIC_BASE_PATH): string {
  if (!path || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(path)) return path;
  const base = normalizeBasePath(basePath);
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (base && (clean === base || clean.startsWith(`${base}/`))) return clean;
  return `${base}${clean}`;
}

/** Join a site URL and a path without doubling or dropping slashes. */
export function absoluteUrl(path: string, siteUrl: string): string {
  const base = siteUrl.replace(/\/+$/, '');
  if (!path || path === '/') return `${base}/`;
  return `${base}/${path.replace(/^\/+/, '')}`;
}

/** Build a mailto: link with an optional, properly encoded subject and body. */
export function mailtoHref(email: string, subject?: string, body?: string): string {
  const params = [
    subject ? `subject=${encodeURIComponent(subject)}` : '',
    body ? `body=${encodeURIComponent(body)}` : '',
  ].filter(Boolean);
  return `mailto:${email}${params.length ? `?${params.join('&')}` : ''}`;
}

/** "Your Name" -> "YN". */
export function initials(name: string, max = 2): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, max)
    .map((part) => part[0]!.toUpperCase())
    .join('');
}

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Sanity-check content and return a list of human-readable problems.
 * The build fails if this returns anything, so mistakes surface early.
 */
export function validateContent(content: Content): string[] {
  const problems: string[] = [];
  const isUrl = (v: string) => /^(https?:\/\/|mailto:)/.test(v);

  if (!content.site.name.trim()) problems.push('site.name is empty.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(content.site.email)) problems.push(`site.email "${content.site.email}" does not look like an email address.`);
  if (content.hero.roles.length === 0) problems.push('hero.roles needs at least one role.');

  content.site.socials.forEach((s, i) => {
    if (!isUrl(s.href)) problems.push(`site.socials[${i}] (${s.label}) needs a full https:// URL.`);
  });

  // Testimonials and services hide themselves when their list is empty, so a
  // nav link to them would lead nowhere.
  const hiddenSections: Record<string, boolean> = {
    '#testimonials': content.testimonials.length === 0,
    '#services': content.services.length === 0,
  };
  for (const link of content.nav) {
    if (!link.href.startsWith('#') && !isUrl(link.href) && !link.href.startsWith('/')) {
      problems.push(`nav item "${link.label}" has an unexpected href "${link.href}".`);
    } else if (hiddenSections[link.href]) {
      const list = link.href.slice(1);
      problems.push(`nav item "${link.label}" links to ${link.href}, but ${list} is empty so that section is not shown. Remove the nav item or add ${list}.`);
    }
  }

  const slugs = new Set<string>();
  content.projects.forEach((p, i) => {
    const where = `projects[${i}] (${p.title || 'untitled'})`;
    if (!SLUG_RE.test(p.slug)) problems.push(`${where}: slug "${p.slug}" must be lower-case words joined by dashes.`);
    if (slugs.has(p.slug)) problems.push(`${where}: duplicate slug "${p.slug}".`);
    slugs.add(p.slug);
    if (!p.cover.startsWith('/') && !isUrl(p.cover)) problems.push(`${where}: cover should start with "/" (a file in /public).`);
    if (p.tags.length === 0) problems.push(`${where}: add at least one tag so it shows up in a filter.`);
    for (const [key, url] of Object.entries(p.links)) {
      if (url && !isUrl(url)) problems.push(`${where}: links.${key} needs a full https:// URL.`);
    }
  });

  content.experience.forEach((e, i) => {
    const where = `experience[${i}] (${e.company})`;
    const start = parseYearMonth(e.start);
    const end = e.end ? parseYearMonth(e.end) : null;
    if (!start) problems.push(`${where}: start "${e.start}" must be YYYY-MM.`);
    if (e.end && !end) problems.push(`${where}: end "${e.end}" must be YYYY-MM.`);
    if (start && end && end.year * 12 + end.month < start.year * 12 + start.month) {
      problems.push(`${where}: end date is before the start date.`);
    }
  });

  content.skills.forEach((c) => {
    c.skills.forEach((s) => {
      if (s.level !== undefined && (s.level < 1 || s.level > 5)) problems.push(`skills "${c.name}" > "${s.name}": level must be 1-5.`);
    });
  });

  return problems;
}
