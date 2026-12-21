import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { Content } from './types';

/**
 * Checks that the files content.ts points at are really in /public. It reads
 * the disk, so it is kept out of content-helpers.ts, which also runs in the
 * browser.
 */

/** Every file below `dir`, as a URL path such as "/images/avatar.svg". */
export function listPublicFiles(dir: string = join(process.cwd(), 'public')): string[] {
  return readdirSync(dir, { recursive: true, encoding: 'utf8' }).map((file) => `/${file.replaceAll('\\', '/')}`);
}

/**
 * Return a problem for each avatar, project cover or résumé that is missing.
 * Names are compared exactly: "Avatar.png" for a file called "avatar.png"
 * works on Windows and macOS, and gives a 404 on most web hosts.
 */
export function findMissingFiles(content: Content, files: string[] = listPublicFiles()): string[] {
  const exact = new Set(files);
  const byLowerCase = new Map(files.map((file) => [file.toLowerCase(), file]));

  const used: [where: string, path: string | undefined][] = [
    ['site.resumeUrl', content.site.resumeUrl],
    ['about.avatar', content.about.avatar],
    ...content.projects.map((p, i): [string, string] => [`projects[${i}] (${p.title || 'untitled'}): cover`, p.cover]),
  ];

  const problems: string[] = [];
  for (const [where, path] of used) {
    // Only paths of this site: skip empty values, https:, data: and //cdn URLs.
    if (!path || !/^\/(?!\/)/.test(path)) continue;
    const file = decodeURI(path.replace(/[?#].*$/, ''));
    if (exact.has(file)) continue;
    const similar = byLowerCase.get(file.toLowerCase());
    problems.push(
      similar
        ? `${where} "${path}" does not match the file name public${similar}. Upper and lower case must be the same.`
        : `${where} "${path}" was not found. Put the file at public${file} or change the path.`,
    );
  }
  return problems;
}
