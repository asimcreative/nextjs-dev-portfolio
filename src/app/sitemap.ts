import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';

// Required for `output: 'export'`: render the sitemap once at build time.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
