import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import content from '../content.ts';
import type { Content } from './types.ts';
import { findMissingFiles, listPublicFiles } from './public-files.ts';

describe('files used by content.ts', () => {
  it('are all in /public for the shipped sample content', () => {
    assert.ok(listPublicFiles().includes('/images/avatar.svg'));
    assert.deepEqual(findMissingFiles(content), []);
  });

  it('are reported when they are missing', () => {
    const broken: Content = structuredClone(content);
    broken.site.resumeUrl = '/resume.pdf';
    broken.about.avatar = '/images/me.jpg';
    broken.projects[1]!.cover = '/images/projects/new.webp?v=2';

    const problems = findMissingFiles(broken);
    assert.equal(problems.length, 3);
    assert.match(problems[0]!, /^site\.resumeUrl "\/resume\.pdf" was not found\. Put the file at public\/resume\.pdf/);
    assert.match(problems[1]!, /^about\.avatar/);
    assert.match(problems[2]!, /^projects\[1\] .*public\/images\/projects\/new\.webp /);
  });

  it('must match in upper and lower case, as on a Linux web host', () => {
    const wrongCase: Content = structuredClone(content);
    wrongCase.about.avatar = '/images/Avatar.svg';
    assert.deepEqual(findMissingFiles(wrongCase), [
      'about.avatar "/images/Avatar.svg" does not match the file name public/images/avatar.svg. Upper and lower case must be the same.',
    ]);
  });

  it('are not looked up for external URLs, and spaces may be encoded', () => {
    const other: Content = structuredClone(content);
    other.site.resumeUrl = 'https://example.com/cv.pdf';
    other.about.avatar = '//cdn.example.com/me.jpg';
    other.projects = [{ ...other.projects[0]!, cover: '/images/my%20cover.png' }];
    assert.deepEqual(findMissingFiles(other, ['/images/my cover.png']), []);
  });
});
