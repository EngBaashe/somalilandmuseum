import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [], // add any paths you want to block, e.g. ['/admin', '/private']
    },
    sitemap: 'https://somalilandmuseum.org/sitemap.xml',
  };
}