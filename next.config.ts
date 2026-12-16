import type { NextConfig } from 'next';

/**
 * The site is exported as plain static files (`out/`), so it can be hosted
 * on GitHub Pages, Netlify, Vercel, S3 or any web server.
 *
 * Set NEXT_PUBLIC_BASE_PATH when the site lives in a sub-folder, for example
 * "/nextjs-dev-portfolio" for a GitHub Pages project site.
 */
const rawBasePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').trim().replace(/^\/+|\/+$/g, '');
const basePath = rawBasePath ? `/${rawBasePath}` : '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath: basePath || undefined,
  // Expose the normalised value so asset helpers agree with the router.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // "/about/" -> "/about/index.html" works on every static host without rewrites.
  trailingSlash: true,
  images: {
    // The default image optimiser needs a server; a static export serves files as-is.
    unoptimized: true,
  },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
