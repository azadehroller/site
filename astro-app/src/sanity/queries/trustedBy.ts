import groq from 'groq'

/**
 * Fields rendered by TrustedByBlock. Image assets resolve to their URL and
 * dimensions so the component can build a srcset and reserve space.
 */
export const trustedByFields = groq`
  _type,
  _key,
  theme,
  background,
  paddingTop,
  paddingBottom,
  heading,
  quote {
    quoteText,
    quoterName,
    quoterPosition,
    quoterLogo {
      asset->{ _id, url, metadata { dimensions { width, height } } },
      alt,
      crop,
      hotspot
    }
  },
  image {
    asset->{ _id, url, metadata { dimensions { width, height } } },
    alt,
    crop,
    hotspot
  },
  hideImageOnPhones
`
