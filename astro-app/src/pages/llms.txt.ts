import type { APIRoute } from 'astro';
import { getIndexedPages, type IndexedPage } from '../sanity/queries/siteIndex';
import { PRODUCTION_BASE } from '@utils/host';
import { cleanStega } from '@utils/stega';

/** Newest posts listed here. All of them are in the sitemap and under their tag. */
const POST_LIMIT = 50;

/** One line of text that cannot break the Markdown link around it. */
const line = (value: unknown) => cleanStega(String(value ?? '').replace(/\s+/g, ' ')).replace(/[[\]]/g, '').trim();

function link({ path, title, description }: IndexedPage): string {
  const note = line(description);
  return `- [${line(title) || path}](${new URL(path, PRODUCTION_BASE).href})${note ? `: ${note}` : ''}`;
}

/**
 * A map of the site for AI assistants (llmstxt.org): what ROLLER is, then every
 * page by section with its meta description, read from Sanity.
 */
export const GET: APIRoute = async ({ request }) => {
  const pages = await getIndexedPages(request);
  const byType = (...types: string[]) => pages.filter((page) => types.includes(page._type));
  const section = (heading: string, list: IndexedPage[]) =>
    list.length > 0 ? `## ${heading}\n\n${list.map(link).join('\n')}\n` : '';

  const body = [
    `# ROLLER

> ROLLER is cloud-based venue management software for attractions, leisure and entertainment venues. It brings online ticketing, point of sale, memberships, party bookings, waivers, payments, gift cards and guest experience tools together in one platform.

- Company: ROLLER Networks Pty Ltd, founded in 2010
- Request a demo: ${PRODUCTION_BASE}/get-started
- Customer support: ${PRODUCTION_BASE}/support
- Sitemap: ${PRODUCTION_BASE}/sitemap.xml
- Blog feed: ${PRODUCTION_BASE}/blog/rss.xml
`,
    section('Main pages', byType('homepage', 'featuresLandingPage', 'industriesLandingPage', 'productLandingPage', 'blogLandingPage', 'getStartedPage', 'competitorsLandingPage')),
    section('Features', byType('feature')),
    section('Industries', byType('industry')),
    section('Solutions', byType('solution')),
    section('Company, pricing and services', byType('page')),
    section('Comparisons with other software', byType('competitor')),
    section('Customer stories', byType('customerStory')),
    section('Integrations and partners', byType('partner', 'partnersLandingPage')),
    section('Research reports and guides', byType('reportPage')),
    section('Product launches', byType('productPage')),
    section('Blog topics', byType('blogTopic')),
    section('Latest articles', byType('post').slice(0, POST_LIMIT)),
    section('Optional', byType('webinarPage', 'eventPage', 'legalPage')),
  ];
  return new Response(body.filter(Boolean).join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
