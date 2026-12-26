import { cleanStega } from '@utils/stega';
import type { SEOFields } from '../sanity/types';

/** Shape `Layout.astro` reads from its `seo` prop. */
export interface PageSeo {
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: { asset: { url: string }; alt?: string };
  noIndex?: boolean;
  canonicalUrl?: string;
  fallbackDescription?: string;
  fallbackImage?: { url?: string; alt?: string };
  /** When the document last changed, for the structured data. */
  modified?: string;
  /** Name in the breadcrumb, when the title does not start with it. */
  breadcrumbName?: string;
  /** Blog posts only: makes the page an "article" in link previews. */
  article?: { published?: string; modified?: string; author?: string; section?: string; tags?: string[] };
}

interface PageSeoFallbacks {
  /** Used when the document has no SEO description (e.g. a blog excerpt). */
  description?: string;
  /** Used when the document has no share image (e.g. a blog featured image). */
  image?: { url?: string; alt?: string };
}

/**
 * Build the `seo` prop for `Layout` from a page document that was queried with the
 * `seoFields` fragment (`sanity/queries/seo.ts`). Stega is stripped because these values
 * end up in attributes, not visible text. Missing fields stay undefined, so the layout
 * prints no tag rather than an empty one.
 *
 * `noIndex` here is the per-page switch for after go-live. It does not control the staging
 * lock (`utils/indexing.ts` and `vercel.json`), which applies to every page.
 */
export function pageSeo(doc: (Partial<SEOFields> & { _updatedAt?: string }) | null | undefined, fallbacks: PageSeoFallbacks = {}): PageSeo {
  const imageUrl = doc?.seoImage?.asset?.url;
  return {
    seoTitle: cleanStega(doc?.seoTitle) || undefined,
    seoDescription: cleanStega(doc?.seoDescription) || undefined,
    seoImage: imageUrl
      ? { asset: { url: imageUrl }, alt: cleanStega(doc?.seoImage?.alt) || undefined }
      : undefined,
    noIndex: doc?.noIndex === true,
    canonicalUrl: cleanStega(doc?.canonicalUrl) || undefined,
    fallbackDescription: fallbacks.description ? cleanStega(fallbacks.description) || undefined : undefined,
    fallbackImage: fallbacks.image?.url ? fallbacks.image : undefined,
    modified: doc?._updatedAt,
  };
}
