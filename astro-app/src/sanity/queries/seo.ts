/**
 * GROQ fragment for the SEO group (`objects/seoFields.ts` in the studio).
 * Put `${seoFields}` in the top-level projection of every page query, then build the
 * head object with `pageSeo(doc)` (`@utils/seo`) and pass it to `Layout` as `seo`.
 */
export const seoFields = `
      seoTitle,
      seoDescription,
      seoImage{ asset->{ _id, url }, alt },
      noIndex,
      canonicalUrl,`
