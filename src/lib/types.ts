/**
 * Shapes of everything in `src/content.ts`.
 * Editing content? You should not need to touch this file.
 */

export type IconName =
  | 'github'
  | 'linkedin'
  | 'x'
  | 'dribbble'
  | 'youtube'
  | 'mail'
  | 'globe'
  | 'code'
  | 'layers'
  | 'server'
  | 'rocket'
  | 'palette'
  | 'gauge'
  | 'shield';

export interface Link {
  label: string;
  href: string;
}

export interface SocialLink extends Link {
  icon: IconName;
}

export interface SiteConfig {
  /** Your full name, used in the header, title and footer. */
  name: string;
  /** Short brand mark shown in the header logo, e.g. initials. */
  logoText: string;
  /** One-line job title. */
  role: string;
  location: string;
  /** Shown in the contact section and used for the mailto link. */
  email: string;
  /** Meta description for search engines and link previews. */
  description: string;
  keywords: string[];
  /** Optional link to a CV/resume file in /public, e.g. "/resume.pdf". */
  resumeUrl?: string;
  availability: {
    open: boolean;
    text: string;
  };
  socials: SocialLink[];
}

export interface HeroContent {
  greeting: string;
  /** Rotating job titles typed out after the greeting. */
  roles: string[];
  intro: string;
  primaryCta: Link;
  secondaryCta: Link;
  stats: { value: string; label: string }[];
}

export interface AboutContent {
  heading: string;
  paragraphs: string[];
  highlights: string[];
  /** Path inside /public. */
  avatar: string;
  avatarAlt: string;
}

export interface Skill {
  name: string;
  /** Optional 1-5 self-rating, shown as a small meter. */
  level?: 1 | 2 | 3 | 4 | 5;
}

export interface SkillCategory {
  name: string;
  icon: IconName;
  description: string;
  skills: Skill[];
}

/** Dates are "YYYY-MM" strings so they sort and format predictably. */
export type YearMonth = `${number}-${number}`;

export interface Experience {
  company: string;
  url?: string;
  role: string;
  location: string;
  start: YearMonth;
  /** Leave out for a current role. */
  end?: YearMonth;
  summary: string;
  highlights: string[];
  tech: string[];
}

export interface CaseStudy {
  role: string;
  duration: string;
  problem: string;
  solution: string;
  results: string[];
}

export interface Project {
  /** Unique, URL-safe id. */
  slug: string;
  title: string;
  summary: string;
  /** Path inside /public. */
  cover: string;
  /** Used for the filter buttons. */
  tags: string[];
  tech: string[];
  year: number;
  featured?: boolean;
  links: {
    live?: string;
    repo?: string;
  };
  caseStudy?: CaseStudy;
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
}

export interface Service {
  title: string;
  icon: IconName;
  description: string;
  points: string[];
}

export interface ContactContent {
  heading: string;
  text: string;
  /** Pre-filled subject for the mailto link. */
  subject: string;
}

export interface Content {
  site: SiteConfig;
  nav: Link[];
  hero: HeroContent;
  about: AboutContent;
  skills: SkillCategory[];
  experience: Experience[];
  projects: Project[];
  testimonials: Testimonial[];
  services: Service[];
  contact: ContactContent;
}
