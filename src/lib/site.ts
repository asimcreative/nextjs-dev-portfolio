/**
 * Build-time site settings that come from environment variables.
 * See `.env.example`.
 */

import { normalizeBasePath } from './content-helpers';

/** Sub-path the site is served from, e.g. "/nextjs-dev-portfolio" on GitHub Pages. */
export const basePath = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);

/**
 * Public URL of the deployed site, including the base path, without a
 * trailing slash. Used for canonical URLs, Open Graph tags and the sitemap.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || `http://localhost:3000${basePath}`).replace(/\/+$/, '');

/** Where the template credit in the footer points. */
export const TEMPLATE_CREDIT = {
  label: 'Muhammad Asim Saleem',
  href: 'https://www.asimsaleem.dev',
  repo: 'https://github.com/asimcreative/nextjs-dev-portfolio',
};

/**
 * Base for Next.js metadata. Next adds the base path to file-based metadata
 * (Open Graph image, icons) itself, so it is removed here to avoid
 * "/repo/repo/opengraph-image.png".
 */
export const metadataBase =
  basePath && siteUrl.endsWith(basePath) ? `${siteUrl.slice(0, -basePath.length)}/` : `${siteUrl}/`;
