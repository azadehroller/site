import { postPath } from './postPath';

/** Section of each document type whose pages share one: /<section>/<slug>. */
const SECTIONS: Record<string, string> = {
  feature: 'features',
  industry: 'industries',
  solution: 'solutions',
  competitor: 'competitor',
  productPage: 'product-launch',
  customerStory: 'customers/stories',
  blogTopic: 'blog/tag',
  blogAuthor: 'blog/author',
};

/** Types with one document and a fixed address. */
const SINGLE_PAGES: Record<string, string> = {
  homepage: '/',
  featuresLandingPage: '/features',
  industriesLandingPage: '/industries',
  productLandingPage: '/product-launch',
  blogLandingPage: '/blog',
  getStartedPage: '/get-started',
  competitorsLandingPage: '/competitors',
  partnersLandingPage: '/partners',
};

/** Types whose slug is the whole address. */
const ROOT_TYPES = ['page', 'eventPage', 'legalPage', 'webinarPage', 'reportPage'];

/** Every document type that has its own page. */
export const PAGE_TYPES = [...Object.keys(SECTIONS), ...Object.keys(SINGLE_PAGES), ...ROOT_TYPES, 'post', 'partner'];

/** The address of a document's page on this site, or undefined when it has none. */
export function documentPath(type: string, slug?: string | null): string | undefined {
  if (SINGLE_PAGES[type]) return SINGLE_PAGES[type];
  const clean = slug?.replace(/^\/+|\/+$/g, '');
  if (!clean) return undefined;
  if (type === 'post') return postPath(clean);
  if (type === 'partner') return clean === 'partner-program' ? '/partner-program' : `/partners/${clean}`;
  if (ROOT_TYPES.includes(type)) return `/${clean}`;
  return SECTIONS[type] ? `/${SECTIONS[type]}/${clean}` : undefined;
}
