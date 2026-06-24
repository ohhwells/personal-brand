import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/constants';

const ROUTES = ['', '/about', '/podcast', '/work-with-me', '/newsletter', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: route === '' ? 1 : 0.7,
  }));
}
