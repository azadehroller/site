import { cleanStega } from "@utils/stega";

interface SeoSource {
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: { asset?: { url?: string }; alt?: string };
  noIndex?: boolean;
  canonicalUrl?: string;
}

interface SeoFallbacks {
  fallbackDescription?: string;
  fallbackImage?: { url?: string; alt?: string };
}

export interface PageSeo {
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: { asset: { url: string }; alt?: string };
  noIndex: boolean;
  canonicalUrl?: string;
  fallbackDescription?: string;
  fallbackImage?: { url: string; alt?: string };
}

/**
 * Builds the `seo` prop for Layout from a Sanity document's SEO fields.
 * Stega is stripped because these values end up in attributes, not visible text.
 */
export function pageSeo(doc: SeoSource | null | undefined, fallbacks: SeoFallbacks = {}): PageSeo {
  const imageUrl = doc?.seoImage?.asset?.url;
  const fallbackImageUrl = fallbacks.fallbackImage?.url;
  return {
    seoTitle: cleanStega(doc?.seoTitle) || undefined,
    seoDescription: cleanStega(doc?.seoDescription) || undefined,
    seoImage: imageUrl
      ? { asset: { url: imageUrl }, alt: cleanStega(doc?.seoImage?.alt) || undefined }
      : undefined,
    noIndex: doc?.noIndex === true,
    canonicalUrl: cleanStega(doc?.canonicalUrl) || undefined,
    fallbackDescription: cleanStega(fallbacks.fallbackDescription) || undefined,
    fallbackImage: fallbackImageUrl
      ? { url: fallbackImageUrl, alt: cleanStega(fallbacks.fallbackImage?.alt) || undefined }
      : undefined,
  };
}
