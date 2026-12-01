import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

// Cloudflare adds its content-signal comments above this; the Sitemap line is what search engines need.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://frameos.net/sitemap.xml',
    host: 'https://frameos.net',
  };
}
