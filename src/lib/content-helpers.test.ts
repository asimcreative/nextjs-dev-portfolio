import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import content from '../content.ts';
import type { Content, Experience, Project } from './types.ts';
import {
  ALL_TAG,
  absoluteUrl,
  countByTag,
  filterProjects,
  formatDateRange,
  formatDuration,
  formatYearMonth,
  getProjectTags,
  initials,
  mailtoHref,
  normalizeBasePath,
  parseYearMonth,
  sortExperience,
  sortProjects,
  validateContent,
  withBasePath,
} from './content-helpers.ts';

const project = (over: Partial<Project>): Project => ({
  slug: 'p',
  title: 'P',
  summary: '',
  cover: '/c.svg',
  tags: ['Web'],
  tech: [],
  year: 2024,
  links: {},
  ...over,
});

const job = (over: Partial<Experience>): Experience => ({
  company: 'C',
  role: 'R',
  location: 'L',
  start: '2020-01',
  summary: '',
  highlights: [],
  tech: [],
  ...over,
});

describe('dates', () => {
  it('parses YYYY-MM and rejects junk', () => {
    assert.deepEqual(parseYearMonth('2023-04'), { year: 2023, month: 4 });
    assert.deepEqual(parseYearMonth('2023-4'), { year: 2023, month: 4 });
    assert.equal(parseYearMonth('2023-13'), null);
    assert.equal(parseYearMonth('April 2023'), null);
    assert.equal(parseYearMonth(undefined), null);
  });

  it('formats months and ranges', () => {
    assert.equal(formatYearMonth('2023-04'), 'Apr 2023');
    assert.equal(formatYearMonth('nonsense'), 'nonsense');
    assert.equal(formatDateRange('2020-09', '2023-03'), 'Sep 2020 – Mar 2023');
    assert.equal(formatDateRange('2023-04'), 'Apr 2023 – Present');
  });

  it('formats durations inclusively', () => {
    assert.equal(formatDuration('2020-09', '2023-03'), '2 yrs 7 mos');
    assert.equal(formatDuration('2023-01', '2023-01'), '1 mo');
    assert.equal(formatDuration('2022-01', '2022-12'), '1 yr');
    assert.equal(formatDuration('2024-06', undefined, new Date(Date.UTC(2026, 11, 16))), '2 yrs 7 mos');
    assert.equal(formatDuration('bad', '2020-01'), '');
  });
});

describe('sorting', () => {
  it('puts current roles first, then newest', () => {
    const sorted = sortExperience([
      job({ company: 'old', start: '2015-01', end: '2017-01' }),
      job({ company: 'current', start: '2022-01' }),
      job({ company: 'recent', start: '2018-01', end: '2021-12' }),
    ]);
    assert.deepEqual(sorted.map((j) => j.company), ['current', 'recent', 'old']);
  });

  it('puts featured projects first, then newest, keeping original order for ties', () => {
    const sorted = sortProjects([
      project({ slug: 'a', year: 2020 }),
      project({ slug: 'b', year: 2026 }),
      project({ slug: 'c', year: 2019, featured: true }),
      project({ slug: 'd', year: 2026 }),
    ]);
    assert.deepEqual(sorted.map((p) => p.slug), ['c', 'b', 'd', 'a']);
  });
});

describe('project filters', () => {
  const projects = [
    project({ slug: 'a', tags: ['Web', 'Open Source'] }),
    project({ slug: 'b', tags: ['Web'] }),
    project({ slug: 'c', tags: ['Mobile', 'Mobile'] }),
  ];

  it('lists "All" then tags by frequency, then alphabetically', () => {
    assert.deepEqual(getProjectTags(projects), [ALL_TAG, 'Web', 'Mobile', 'Open Source']);
  });

  it('filters by tag and treats "All" as no filter', () => {
    assert.deepEqual(filterProjects(projects, 'Web').map((p) => p.slug), ['a', 'b']);
    assert.equal(filterProjects(projects, ALL_TAG).length, 3);
    assert.equal(filterProjects(projects, '').length, 3);
    assert.equal(filterProjects(projects, 'Nope').length, 0);
  });

  it('counts projects per tag without double counting', () => {
    assert.deepEqual(countByTag(projects), { All: 3, Web: 2, 'Open Source': 1, Mobile: 1 });
  });
});

describe('paths and links', () => {
  it('normalises base paths', () => {
    assert.equal(normalizeBasePath(''), '');
    assert.equal(normalizeBasePath(undefined), '');
    assert.equal(normalizeBasePath('repo'), '/repo');
    assert.equal(normalizeBasePath('/repo/'), '/repo');
  });

  it('prefixes local assets with the base path once', () => {
    assert.equal(withBasePath('/images/a.png', '/repo'), '/repo/images/a.png');
    assert.equal(withBasePath('images/a.png', 'repo'), '/repo/images/a.png');
    assert.equal(withBasePath('/repo/images/a.png', '/repo'), '/repo/images/a.png');
    assert.equal(withBasePath('/images/a.png', ''), '/images/a.png');
    assert.equal(withBasePath('/repository/a.png', '/repo'), '/repo/repository/a.png');
  });

  it('prefixes links to files and pages of the site', () => {
    assert.equal(withBasePath('/resume.pdf', '/repo'), '/repo/resume.pdf');
    assert.equal(withBasePath('/', '/repo'), '/repo/');
    assert.equal(withBasePath('/uses/#editor', '/repo'), '/repo/uses/#editor');
  });

  it('is applied to every link that comes from content.ts', () => {
    for (const file of ['Header.tsx', 'sections/Hero.tsx']) {
      const source = readFileSync(new URL(`../components/${file}`, import.meta.url), 'utf8');
      const raw = source.match(/href=\{(?:item|cta|hero\.\w+|site)\.\w+\}/g) ?? [];
      assert.deepEqual(raw, [], `${file} prints a link without withBasePath()`);
    }
  });

  it('leaves external URLs and anchors alone', () => {
    assert.equal(withBasePath('https://cdn.example.com/a.png', '/repo'), 'https://cdn.example.com/a.png');
    assert.equal(withBasePath('//cdn.example.com/a.png', '/repo'), '//cdn.example.com/a.png');
    assert.equal(withBasePath('#contact', '/repo'), '#contact');
    assert.equal(withBasePath('mailto:a@example.com', '/repo'), 'mailto:a@example.com');
  });

  it('joins absolute URLs', () => {
    assert.equal(absoluteUrl('/', 'https://example.com/'), 'https://example.com/');
    assert.equal(absoluteUrl('/sitemap.xml', 'https://example.com/repo'), 'https://example.com/repo/sitemap.xml');
    assert.equal(absoluteUrl('og.png', 'https://example.com/repo/'), 'https://example.com/repo/og.png');
  });

  it('encodes mailto subject and body', () => {
    assert.equal(mailtoHref('a@example.com'), 'mailto:a@example.com');
    assert.equal(mailtoHref('a@example.com', 'Hi & hello?', 'Line 1\nLine 2'), 
      'mailto:a@example.com?subject=Hi%20%26%20hello%3F&body=Line%201%0ALine%202',
    );
  });

  it('makes initials', () => {
    assert.equal(initials('Your Name'), 'YN');
    assert.equal(initials('  ada   lovelace byron '), 'AL');
    assert.equal(initials('Prince', 2), 'P');
  });
});

describe('validateContent', () => {
  it('accepts the shipped sample content', () => {
    assert.deepEqual(validateContent(content), []);
  });

  it('reports common mistakes', () => {
    const broken: Content = structuredClone(content);
    broken.site.email = 'not-an-email';
    broken.site.socials[0]!.href = 'github.com/me';
    broken.projects[1]!.slug = broken.projects[0]!.slug;
    broken.projects[2]!.slug = 'Has Spaces';
    broken.projects[3]!.links.live = 'example.com';
    broken.projects[4]!.tags = [];
    broken.experience[1]!.end = '2019-01';
    broken.experience[2]!.start = '2018' as Experience['start'];

    const problems = validateContent(broken);
    assert.equal(problems.length, 8);
    assert.match(problems.join('\n'), /does not look like an email/);
    assert.match(problems.join('\n'), /duplicate slug/);
    assert.match(problems.join('\n'), /must be lower-case words/);
    assert.match(problems.join('\n'), /links\.live needs a full/);
    assert.match(problems.join('\n'), /end date is before the start date/);
    assert.match(problems.join('\n'), /must be YYYY-MM/);
  });

  it('reports nav links to sections that are hidden because they are empty', () => {
    const noServices: Content = structuredClone(content);
    noServices.services = [];
    assert.ok(noServices.nav.some((n) => n.href === '#services'));
    const problems = validateContent(noServices);
    assert.equal(problems.length, 1);
    assert.match(problems[0]!, /nav item "Services" links to #services, but services is empty/);

    noServices.nav = noServices.nav.filter((n) => n.href !== '#services');
    assert.deepEqual(validateContent(noServices), []);
  });
});

describe('sample content', () => {
  it('only uses obviously placeholder contact details', () => {
    assert.equal(content.site.name, 'Your Name');
    assert.equal(content.site.email.endsWith('@example.com'), true);
  });

  it('has unique nav anchors that point at real sections', () => {
    const anchors = content.nav.map((n) => n.href);
    assert.equal(new Set(anchors).size, anchors.length);
    const known = ['#about', '#skills', '#experience', '#projects', '#services', '#contact', '#testimonials'];
    for (const a of anchors) assert.ok(known.includes(a), a);
  });
});
