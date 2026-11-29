import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://aevstudios.in';
  const lastModified = new Date();

  const routes = ['', '/about', '/services', '/solutions', '/work', '/process', '/contact'];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
  }));
}
