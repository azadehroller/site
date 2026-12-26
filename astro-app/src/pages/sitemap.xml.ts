import type { APIRoute } from 'astro';
import { getIndexedPages } from '../sanity/queries/siteIndex';
import { PRODUCTION_BASE } from '@utils/host';
import { shareImage } from '@utils/shareImage';
import { escapeXml } from '@utils/xml';

/**
 * Every published page of the site, read from Sanity, so a new page is listed as
 * soon as it is published. Pages with "Hide from Search Engines" are left out.
 * Addresses always use the live domain. The partner directory (/partners and the
 * partner profiles) belongs to PartnerPage and is not listed here.
 */
export const GET: APIRoute = async ({ request }) => {
  const pages = await getIndexedPages(request);
  const urls = pages.map(({ path, _updatedAt, imageUrl }) => {
    const image = shareImage(imageUrl)?.url;
    return [
      '<url>',
      `<loc>${escapeXml(new URL(path, PRODUCTION_BASE).href)}</loc>`,
      `<lastmod>${_updatedAt}</lastmod>`,
      image ? `<image:image><image:loc>${escapeXml(image)}</image:loc></image:image>` : '',
      '</url>',
    ].join('');
  });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
