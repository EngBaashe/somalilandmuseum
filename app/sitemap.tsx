import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://somalilandmuseum.org';
  const now = new Date();

  return [
    // Main pages
    { url: baseUrl, lastModified: now, priority: 1.0, changeFrequency: 'weekly' },
    { url: `${baseUrl}/collections`, lastModified: now, priority: 0.9, changeFrequency: 'weekly' },
    { url: `${baseUrl}/contact`, lastModified: now, priority: 0.8, changeFrequency: 'monthly' },

    // Visit section (overview + subpages)
    { url: `${baseUrl}/visit`, lastModified: now, priority: 0.9, changeFrequency: 'weekly' },
    { url: `${baseUrl}/visit/hours`, lastModified: now, priority: 0.7, changeFrequency: 'monthly' },
    { url: `${baseUrl}/visit/location`, lastModified: now, priority: 0.7, changeFrequency: 'monthly' },
    { url: `${baseUrl}/visit/tickets`, lastModified: now, priority: 0.7, changeFrequency: 'monthly' },

    // Museum section
    { url: `${baseUrl}/museum/about`, lastModified: now, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${baseUrl}/museum/history`, lastModified: now, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${baseUrl}/museum/leadership`, lastModified: now, priority: 0.7, changeFrequency: 'monthly' },

    // News & Events (add when pages exist)
    { url: `${baseUrl}/news`, lastModified: now, priority: 0.6, changeFrequency: 'weekly' },
    { url: `${baseUrl}/events`, lastModified: now, priority: 0.6, changeFrequency: 'weekly' },

    // Legal / footer pages (if they exist)
    { url: `${baseUrl}/privacy`, lastModified: now, priority: 0.3, changeFrequency: 'yearly' },
    { url: `${baseUrl}/accessibility`, lastModified: now, priority: 0.3, changeFrequency: 'yearly' },
    { url: `${baseUrl}/terms`, lastModified: now, priority: 0.3, changeFrequency: 'yearly' },
  ];
}