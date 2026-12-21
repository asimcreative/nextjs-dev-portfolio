# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [1.1.0] - 2026-12-21

### Fixed

- The content check now fails the build when `nav` links to `#testimonials` or `#services` while that list is empty. Those sections hide themselves when empty, so the menu link led nowhere (the sample nav links to `#services`).
- Navigation, call-to-action and résumé links that point at a file or page of the site (`/resume.pdf`, `/uses/`) now include `NEXT_PUBLIC_BASE_PATH`. On a GitHub Pages project site they pointed at the root of the domain and gave a 404.

### Added

- The content check also looks for the avatar, project covers and résumé in `public/`, and stops the build when one is missing or its name differs in upper and lower case. Before, the site was built with a broken image or a dead download link.

## [1.0.0] - 2026-12-16

### Added

- Single typed content file (`src/content.ts`) driving every section, with sample placeholder data.
- Hero with a typing role rotator, availability badge, calls to action, stats and a code-style card.
- About, skills (with optional level meters), experience timeline with auto durations, testimonials, services and contact sections.
- Project grid with category filters, featured badges and a case study modal built on the native `<dialog>`.
- Dark and light themes with no flash on load, following the system preference until the visitor chooses.
- Scroll reveal animations with a single `IntersectionObserver`, fully disabled for `prefers-reduced-motion`.
- Static export (`output: "export"`) with `NEXT_PUBLIC_BASE_PATH` support for GitHub Pages project sites.
- SEO: metadata, canonical URL, Open Graph and Twitter cards, Open Graph image, sitemap, robots and Person JSON-LD.
- Build-time content validation with readable error messages.
- Unit tests for content helpers using Node's built-in test runner.

[1.1.0]: https://github.com/asimcreative/nextjs-dev-portfolio/releases/tag/v1.1.0
[1.0.0]: https://github.com/asimcreative/nextjs-dev-portfolio/releases/tag/v1.0.0
