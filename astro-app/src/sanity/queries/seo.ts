/** SEO fields for any page document using studio `seoFields`. Spread into a document projection. */
export const seoFieldsProjection = `
  seoTitle,
  seoDescription,
  seoImage{ asset->{ _id, url }, alt },
  noIndex,
  canonicalUrl
`;
