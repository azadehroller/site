import groq from 'groq'

/** Fields rendered by StorySummaryBlock. */
export const storySummaryFields = groq`
  _type,
  _key,
  label,
  summary,
  highlights[]{ _key, figure, text },
  facts[]{ _key, label, value, icon },
  logo {
    asset->{ _id, url, metadata { dimensions { width, height } } },
    crop,
    hotspot
  },
  logoAlt,
  decorative,
  customerHeading,
  customerDescription,
  customerLinkText,
  customerUrl,
  jumpLinks[]{ _key, label, anchorId }
`
