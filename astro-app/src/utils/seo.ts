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
 * lock, which `Layout.astro`, `vercel.json` and `robots.txt` apply to every page.
 */
export function pageSeo(doc: Partial<SEOFields> | null | undefined, fallbacks: PageSeoFallbacks = {}): PageSeo {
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
  };
}
