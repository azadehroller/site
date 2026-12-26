import {defineDocuments, defineLocations, type DocumentResolver} from 'sanity/presentation'
import {SYSTEM_PAGES} from '../../../../astro-app/src/components/systemPage/options'
import {ROOT_POST_SLUGS, postPath} from '../../../../astro-app/src/utils/postPath'

// Helper to normalize document ID (remove drafts. prefix for consistent resolution)
function normalizeId(id: string | undefined): string {
  if (!id) return ''
  return id.replace(/^drafts\./, '')
}

/**
 * Slug from presentation preview snapshot (`select: { slug: 'slug.current' }`).
 * `resolve` may run with `doc === null` while loading, or before slug is set — never coerce to the string "undefined" in URLs.
 */
function presentationSlug(doc: {slug?: unknown} | null | undefined): string | undefined {
  const s = doc?.slug
  if (typeof s === 'string' && s.length > 0) return s
  if (s && typeof s === 'object' && 'current' in s) {
    const c = (s as {current?: unknown}).current
    if (typeof c === 'string' && c.length > 0) return c
  }
  return undefined
}

/** Types served at /:slug, in the order `[slug].astro` picks one when a slug is used twice. */
const SLUG_PAGE_TYPES = ['webinarPage', 'reportPage', 'legalPage', 'eventPage', 'page']

/** Types served at /:section/:slug, in the order `[section]/[slug].astro` picks one. */
const TWO_PART_PAGE_TYPES = ['webinarPage', 'eventPage', 'page']

/** Matches only the document the site shows: no type earlier in the list has the same slug. */
const firstTypeFilter = (types: string[], slug: string) =>
  `slug.current == ${slug} && (${types
    .map((type, index) => {
      const earlier = types.slice(0, index)
      return earlier.length === 0
        ? `_type == "${type}"`
        : `(_type == "${type}" && count(*[_type in ${JSON.stringify(earlier)} && slug.current == ${slug}]) == 0)`
    })
    .join(' || ')})`

const slugPageFilter = firstTypeFilter(SLUG_PAGE_TYPES, '$slug')
const twoPartPageFilter = firstTypeFilter(TWO_PART_PAGE_TYPES, '$section + "/" + $slug')

// Configures the "Used on x pages" banner
export const locations = {
  // Map document types to frontend routes
  post: defineLocations({
    select: {title: 'title', slug: 'slug.current'},
    resolve: (doc) => {
      const slug = presentationSlug(doc)
      return {
        locations: slug
          ? [
              {title: doc?.title || 'Untitled', href: postPath(slug)},
              {title: 'Blog Index', href: '/blog'},
            ]
          : [{title: 'Blog Index', href: '/blog'}],
      }
    },
  }),
  blogTopic: defineLocations({
    select: {title: 'name', slug: 'slug.current'},
    resolve: (doc) => ({
      locations: doc?.slug ? [{title: doc.title || 'Untitled', href: `/blog/tag/${doc.slug}`}] : [],
    }),
  }),
  blogAuthor: defineLocations({
    select: {title: 'name', slug: 'slug.current'},
    resolve: (doc) => ({
      locations: doc?.slug ? [{title: doc.title || 'Untitled', href: `/blog/author/${doc.slug}`}] : [],
    }),
  }),
  blogLandingPage: defineLocations({
    locations: [{title: 'Blog Index', href: '/blog'}],
  }),
  page: defineLocations({
    select: {title: 'title', slug: 'slug.current'},
    resolve: (doc) => {
      const slug = presentationSlug(doc) ?? ''
      const href = slug === '' ? '/' : `/${slug}`
      return {
        locations: [
          {title: doc?.title || 'Untitled Page', href},
        ],
      }
    },
  }),
  homepage: defineLocations({
    select: {title: 'title'},
    resolve: (doc) => ({
      locations: [
        {title: doc?.title || 'Homepage', href: '/'},
      ],
    }),
  }),
  getStartedPage: defineLocations({
    select: {title: 'title'},
    resolve: (doc) => ({
      locations: [
        {title: doc?.title || 'Get Started', href: '/get-started'},
      ],
    }),
  }),
  demoPage: defineLocations({
    select: {title: 'title'},
    resolve: (doc) => ({
      locations: [
        {title: doc?.title || 'Demo', href: '/demo'},
      ],
    }),
  }),
  industriesLandingPage: defineLocations({
    select: {title: 'title'},
    resolve: (doc) => ({
      locations: [
        {title: doc?.title || 'Industries', href: '/industries'},
      ],
    }),
  }),
  featuresLandingPage: defineLocations({
    select: {title: 'title'},
    resolve: (doc) => ({
      locations: [
        {title: doc?.title || 'Features', href: '/features'},
      ],
    }),
  }),
  productLandingPage: defineLocations({
    select: {title: 'title'},
    resolve: (doc) => ({
      locations: [
        {title: doc?.title || 'Product Launch', href: '/product-launch'},
      ],
    }),
  }),
  rawHtmlPage: defineLocations({
    select: {title: 'title', slug: 'slug.current'},
    resolve: (doc) => {
      const slug = presentationSlug(doc) ?? '/'
      // Handle root slug "/" as homepage
      const href = slug === '/' ? '/' : `/${slug}`
      return {
        locations: [
          {title: doc?.title || 'Raw HTML Page', href},
        ],
      }
    },
  }),
  feature: defineLocations({
    select: {title: 'title', slug: 'slug.current'},
    resolve: (doc) => {
      const slug = presentationSlug(doc)
      return {
        locations: slug
          ? [{title: doc?.title || 'Feature', href: `/features/${slug}`}]
          : [{title: 'Features', href: '/features'}],
      }
    },
  }),
  productPage: defineLocations({
    select: {title: 'title', slug: 'slug.current'},
    resolve: (doc) => {
      const slug = presentationSlug(doc)
      return {
        locations: slug
          ? [{title: doc?.title || 'Product Launch', href: `/product-launch/${slug}`}]
          : [{title: 'Product Launch', href: '/product-launch'}],
      }
    },
  }),
  industry: defineLocations({
    select: {title: 'title', slug: 'slug.current'},
    resolve: (doc) => {
      const slug = presentationSlug(doc)
      return {
        locations: slug
          ? [{title: doc?.title || 'Industry', href: `/industries/${slug}`}]
          : [{title: 'Industries', href: '/industries'}],
      }
    },
  }),
  solution: defineLocations({
    select: {title: 'title', slug: 'slug.current'},
    resolve: (doc) => {
      const slug = presentationSlug(doc)
      return {
        locations: slug
          ? [{title: doc?.title || 'Solution', href: `/solutions/${slug}`}]
          : [{title: 'Solutions', href: '/solutions'}],
      }
    },
  }),
  partner: defineLocations({
    select: {title: 'title', slug: 'slug.current'},
    resolve: (doc) => {
      const slug = presentationSlug(doc)
      if (!slug) return {locations: []}
      // The program page lives at the site root.
      const href = slug === 'partner-program' ? '/partner-program' : `/partners/${slug}`
      return {locations: [{title: doc?.title || 'Partner', href}]}
    },
  }),
  competitor: defineLocations({
    select: {title: 'title', slug: 'slug.current'},
    resolve: (doc) => {
      const slug = presentationSlug(doc)
      return {
        locations: slug ? [{title: doc?.title || 'Competitor', href: `/competitor/${slug}`}] : [],
      }
    },
  }),
  testPage: defineLocations({
    select: {title: 'title'},
    resolve: (doc) => ({
      locations: [
        {title: doc?.title || 'Test Page', href: '/test'},
      ],
    }),
  }),
  customerStory: defineLocations({
    select: {title: 'title', slug: 'slug.current'},
    resolve: (doc) => {
      const slug = presentationSlug(doc)
      return {
        locations: slug
          ? [{title: doc?.title || 'Customer Story', href: `/customers/stories/${slug}`}]
          : [],
      }
    },
  }),
  customerStoriesLandingPage: defineLocations({
    select: {title: 'title'},
    resolve: (doc) => ({
      locations: [
        {title: doc?.title || 'Customer Stories', href: '/customers/stories'},
      ],
    }),
  }),
  solutionsLandingPage: defineLocations({
    select: {title: 'title'},
    resolve: (doc) => ({
      locations: [
        {title: doc?.title || 'Solutions', href: '/solutions'},
      ],
    }),
  }),
  // PLACEHOLDER URL: /resources is not a decided route yet (no Astro page exists). Update once the IA confirms it.
  resourcesLandingPage: defineLocations({
    select: {title: 'title'},
    resolve: (doc) => ({
      locations: [
        {title: doc?.title || 'Resources', href: '/resources'},
      ],
    }),
  }),
  // Root-level slugs, like `page`. The '/:slug' route in mainDocuments picks between them.
  reportPage: defineLocations({
    select: {title: 'title', slug: 'slug.current'},
    resolve: (doc) => {
      const slug = presentationSlug(doc)
      return {
        locations: slug ? [{title: doc?.title || 'Report Page', href: `/${slug}`}] : [],
      }
    },
  }),
  eventPage: defineLocations({
    select: {title: 'title', slug: 'slug.current'},
    resolve: (doc) => {
      const slug = presentationSlug(doc)
      return {
        locations: slug ? [{title: doc?.title || 'Event Page', href: `/${slug}`}] : [],
      }
    },
  }),
  webinarPage: defineLocations({
    select: {title: 'title', slug: 'slug.current'},
    resolve: (doc) => {
      const slug = presentationSlug(doc)
      return {
        locations: slug ? [{title: doc?.title || 'Webinar Page', href: `/${slug}`}] : [],
      }
    },
  }),
  integrationPartner: defineLocations({
    select: {name: 'name'},
    resolve: () => ({locations: [{title: 'Integrations', href: '/integrations'}]}),
  }),
  systemPage: defineLocations({
    select: {code: 'code'},
    resolve: (doc) => ({
      locations: doc?.code ? [{title: `${doc.code} page`, href: `/${doc.code}`}] : [],
    }),
  }),
  legalPage: defineLocations({
    select: {title: 'title', slug: 'slug.current'},
    resolve: (doc) => {
      const slug = presentationSlug(doc)
      return {
        locations: slug ? [{title: doc?.title || 'Legal Page', href: `/${slug}`}] : [],
      }
    },
  }),
}

/**
 * Custom document resolver that prefers drafts over published documents.
 * When a document ID is passed (from clicking in the frontend), this resolver
 * checks if a draft version exists and returns that instead of the published version.
 */
export const resolve: DocumentResolver = {
  locations,
  mainDocuments: defineDocuments([
    {
      route: '/',
      // Check for drafts first by using the perspective in the query
      filter: `_type == "homepage" || (_type == "rawHtmlPage" && slug.current == "/")`,
    },
    {
      route: '/get-started',
      filter: `_type == "getStartedPage"`,
    },
    {
      // Kept above the '/:slug' catch-all (which belongs to `page`) so /demo resolves to the singleton.
      route: '/demo',
      filter: `_type == "demoPage"`,
    },
    {
      route: '/industries',
      // By id too: a stray "drafts.drafts.industriesLandingPage" also has this type.
      filter: `_type == "industriesLandingPage" && _id in ["industriesLandingPage", "drafts.industriesLandingPage"]`,
    },
    {
      route: '/features',
      filter: `_type == "featuresLandingPage"`,
    },
    {
      route: '/product-launch',
      filter: `_type == "productLandingPage"`,
    },
    {
      route: '/blog',
      filter: `_type == "blogLandingPage"`,
    },
    {
      route: '/blog/tag/:slug',
      filter: `_type == "blogTopic" && slug.current == $slug`,
    },
    {
      route: '/blog/author/:slug',
      filter: `_type == "blogAuthor" && slug.current == $slug`,
    },
    {
      route: '/blog/:slug',
      filter: `_type == "post" && slug.current == $slug`,
    },
    {
      // Guide pages: general pages that keep their live address under /blog.
      route: '/blog/industries/:slug',
      filter: `_type == "page" && slug.current == "blog/industries/" + $slug`,
    },
    {
      // A few old posts have a longer address, e.g. "customer-stories/prison-island".
      route: '/blog/:folder/:slug',
      filter: `_type == "post" && slug.current == $folder + "/" + $slug && !(slug.current in ${JSON.stringify(ROOT_POST_SLUGS)})`,
    },
    {
      // Posts that keep their live address outside /blog.
      route: '/customer-stories/:slug',
      filter: `_type == "post" && slug.current == "customer-stories/" + $slug && slug.current in ${JSON.stringify(ROOT_POST_SLUGS)}`,
    },
    {
      route: '/blog/tag/:tag/:slug',
      filter: `_type == "post" && slug.current == "tag/" + $tag + "/" + $slug`,
    },
    {
      route: '/features/:slug',
      filter: `_type == "feature" && slug.current == $slug`,
    },
    {
      route: '/product-launch/:slug',
      filter: `_type == "productPage" && slug.current == $slug`,
    },
    {
      route: '/industries/:slug',
      filter: `_type == "industry" && slug.current == $slug`,
    },
    {
      // Industry x product sub-pages: an `industry` document whose slug holds two
      // segments, e.g. "family-entertainment-center-software/pos-system".
      route: '/industries/:industry/:product',
      filter: `_type == "industry" && slug.current == $industry + "/" + $product`,
    },
    {
      route: '/solutions/:slug',
      filter: `_type == "solution" && slug.current == $slug`,
    },
    {
      route: '/partner-program',
      filter: `_type == "partner" && slug.current == "partner-program"`,
    },
    {
      route: '/partners/:slug',
      filter: `_type == "partner" && slug.current == $slug`,
    },
    {
      route: '/competitor/:slug',
      filter: `_type == "competitor" && slug.current == $slug`,
    },
    // New hubs and customer stories. Kept above the '/:slug' catch-all so single-segment hub routes resolve first.
    {
      route: '/solutions',
      filter: `_type == "solutionsLandingPage"`,
    },
    {
      route: '/customers/stories',
      filter: `_type == "customerStoriesLandingPage"`,
    },
    {
      route: '/customers/stories/:slug',
      filter: `_type == "customerStory" && slug.current == $slug`,
    },
    {
      // PLACEHOLDER URL: /resources is not a decided route yet (no Astro page exists).
      route: '/resources',
      filter: `_type == "resourcesLandingPage"`,
    },
    {
      route: '/test',
      filter: `_type == "testPage"`,
    },
    {
      route: '/t',
      filter: `_type == "rawHtmlPage" && slug.current == "/"`,
    },
    // The error pages, above the '/:slug' catch-all.
    ...SYSTEM_PAGES.map(({code}) => ({
      route: `/${code}`,
      filter: `_type == "systemPage" && code == "${code}"`,
    })),
    {
      // Pages with a two-part address, e.g. slug "products/rfid" or "fr/commencer". Below every section route.
      route: '/:section/:slug',
      filter: twoPartPageFilter,
    },
    {
      route: '/:slug',
      filter: slugPageFilter,
    },
  ]),
}

// Export mainDocuments separately for backward compatibility
export const mainDocuments = resolve.mainDocuments
