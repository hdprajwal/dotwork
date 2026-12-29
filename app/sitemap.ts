import type { MetadataRoute } from 'next';
import { ITEMS } from '@/lib/catalog';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    ...ITEMS.map(({ name }) => ({ url: `${SITE_URL}/${name}` })),
  ];
}
