import type { MetadataRoute } from 'next';
import { SITE } from '@/content/site';
import { PROJECTS } from '@/content/projects';
import { ARTICLES } from '@/content/articles';
import { SERVICE_DETAILS } from '@/content/services';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const now = new Date('2026-12-15');

  const staticRoutes = [
    '',
    '/work',
    '/services',
    '/pricing',
    '/estimate',
    '/process',
    '/about',
    '/faq',
    '/notes',
    '/contact',
    '/book',
    '/pay',
    '/privacy',
    '/terms',
  ].map((route) => ({
    url: `${base}${route || '/'}`,
    lastModified: now,
    changeFrequency: route === '' ? 'weekly' as const : 'monthly' as const,
    priority: route === '' ? 1 : route === '/contact' ? 0.9 : 0.7,
  }));

  const projectRoutes = PROJECTS.map((p) => ({
    url: `${base}/work/${p.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const serviceRoutes = SERVICE_DETAILS.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const noteRoutes = ARTICLES.map((a) => ({
    url: `${base}/notes/${a.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes, ...serviceRoutes, ...noteRoutes];
}
