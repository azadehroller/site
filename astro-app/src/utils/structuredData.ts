import { PRODUCTION_BASE } from './host';
import type { ShareImage } from './shareImage';

/**
 * Structured data (JSON-LD) printed on every page by Layout.astro. One graph whose
 * parts point at each other by @id, so search engines and AI assistants read one
 * company, one product and one site, not a new copy per page.
 */

export const ORGANIZATION_ID = `${PRODUCTION_BASE}/#organization`;
const WEBSITE_ID = `${PRODUCTION_BASE}/#website`;
const SOFTWARE_ID = `${PRODUCTION_BASE}/#software`;

const SUPPORT_URL = `${PRODUCTION_BASE}/support`;
const supportLine = (areaServed: string, telephone: string) => ({
  '@type': 'ContactPoint',
  contactType: 'customer support',
  areaServed,
  telephone,
  url: SUPPORT_URL,
});

const ORGANIZATION = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'ROLLER',
  legalName: 'ROLLER Networks Pty Ltd',
  alternateName: 'ROLLER Software',
  description: 'Software for attractions, leisure, and entertainment venues: ticketing, POS, memberships, and more.',
  url: `${PRODUCTION_BASE}/`,
  logo: 'https://3375779.fs1.hubspotusercontent-na1.net/hubfs/3375779/ROLLER%20Logo.svg',
  foundingDate: '2010',
  sameAs: [
    'https://www.facebook.com/ROLLERSOFTWARE/',
    'https://www.youtube.com/channel/UC7k0OBldm_7etXYmUrJopvA',
    'https://www.instagram.com/rollersoftware/',
    'https://www.linkedin.com/company/roller/',
  ],
  contactPoint: [
    { '@type': 'ContactPoint', contactType: 'customer support', areaServed: 'Worldwide', url: SUPPORT_URL },
    supportLine('US', '+1 855 939 3313'),
    supportLine('GB', '+44 808 258 0167'),
    supportLine('AU', '+61 3 8592 6384'),
  ],
};

const WEBSITE = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'ROLLER',
  url: `${PRODUCTION_BASE}/`,
  publisher: { '@id': ORGANIZATION_ID },
};

const SOFTWARE = {
  '@type': 'SoftwareApplication',
  '@id': SOFTWARE_ID,
  name: 'ROLLER',
  url: `${PRODUCTION_BASE}/`,
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Venue Management Software',
  operatingSystem: 'Web',
  publisher: { '@id': ORGANIZATION_ID },
};

/** First parts of an address that have a page of their own, for the breadcrumb. */
const SECTION_PAGES: Record<string, string> = {
  features: 'Features',
  industries: 'Industries',
  blog: 'Blog',
  'product-launch': 'Product launches',
};

/** Pages about the product itself: these describe the software as well. */
const PRODUCT_PATHS = /^\/$|^\/(?:features|industries|solutions|pricing|get-started)(?:\/|$)/;

export interface PageFacts {
  path: string;
  /** Canonical address. */
  url: string;
  title: string;
  description?: string;
  image: ShareImage;
  language: string;
  modified?: string;
  /** Name of this page in the breadcrumb. Default: the title up to the first " | ". */
  breadcrumbName?: string;
}

function breadcrumb({ path, url, title, breadcrumbName }: PageFacts) {
  const [section, ...rest] = path.split('/').filter(Boolean);
  if (!section) return undefined;
  const items = [{ name: 'Home', item: `${PRODUCTION_BASE}/` }];
  if (rest.length > 0 && SECTION_PAGES[section]) {
    items.push({ name: SECTION_PAGES[section], item: `${PRODUCTION_BASE}/${section}` });
  }
  // "Point of Sale | ROLLER" is "Point of Sale" in a trail.
  items.push({ name: breadcrumbName || title.split(' | ')[0], item: url });
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, ...item })),
  };
}

export function pageGraph(page: PageFacts) {
  const trail = breadcrumb(page);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${page.url}#webpage`,
        url: page.url,
        name: page.title,
        description: page.description,
        inLanguage: page.language,
        isPartOf: { '@id': WEBSITE_ID },
        primaryImageOfPage: { '@type': 'ImageObject', ...page.image },
        dateModified: page.modified,
        breadcrumb: trail && { '@id': trail['@id'] },
        about: PRODUCT_PATHS.test(page.path) ? { '@id': SOFTWARE_ID } : undefined,
      },
      trail,
      ORGANIZATION,
      WEBSITE,
      PRODUCT_PATHS.test(page.path) ? SOFTWARE : undefined,
    ].filter(Boolean),
  };
}

/** JSON for a <script> tag: "<" is escaped, so text from the CMS cannot close the tag. */
export const jsonLd = (data: unknown): string => JSON.stringify(data).replace(/</g, '\\u003c');
