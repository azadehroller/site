/**
 * Where a blog post lives. Also read by the Studio (presentation/resolve.ts),
 * so this file has no imports.
 */

/**
 * Posts that keep their live address at the site root instead of under /blog:
 * the slug is the whole address, e.g. /customer-stories/rolling-on-over-to-jump-giants.
 * Listed one by one because other posts with the same first part are under
 * /blog on live, such as /blog/customer-stories/prison-island.
 */
export const ROOT_POST_SLUGS: readonly string[] = [
  'customer-stories/rockstar-climbing-increases-online-sales-by-over-25-after-switching-to-roller',
  'customer-stories/rolling-on-over-to-jump-giants',
];

export const isRootPost = (slug: string): boolean => ROOT_POST_SLUGS.includes(slug);

/** The address of a post, from its slug without stega characters. */
export const postPath = (slug: string): string => (isRootPost(slug) ? `/${slug}` : `/blog/${slug}`);
