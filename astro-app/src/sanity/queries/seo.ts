/**
 * GROQ fragment for the SEO group (`objects/seoFields.ts` in the studio).
 * Put `${seoFields}` in the top-level projection of every page query, then build the
 * head object with `pageSeo(doc)` (`@utils/seo`) and pass it to `Layout` as `seo`.
 * `_updatedAt` is the "last changed" date of the page's structured data.
 */
export const seoFields = `
      _updatedAt,
      seoTitle,
      seoDescription,
      seoImage{ asset->{ _id, url }, alt },
      noIndex,
      canonicalUrl,`
