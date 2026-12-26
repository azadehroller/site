import groq from 'groq'

const imageFields = groq`
  asset->{ _id, url, metadata { dimensions { width, height } } },
  alt,
  crop,
  hotspot
`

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
    quoterLogo { ${imageFields} }
  },
  quoteStyle,
  avatar { ${imageFields} },
  image { ${imageFields} },
  hideImageOnPhones,
  "phoneLogos": phoneLogos[defined(asset)]{ _key, ${imageFields} }
`
