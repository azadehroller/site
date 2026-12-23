import groq from 'groq'

/** One regional list from the global Logo Set; logos without an uploaded image are skipped. */
const logoList = (field: string) => groq`${field}[defined(image.asset)] {
      _key,
      alt,
      image {
        asset->{ _id, url, metadata { dimensions { width, height } } },
        crop,
        hotspot
      }
    }`

/**
 * Fields rendered by LogoCarouselBlock. All four regional lists are projected
 * (about two dozen small logos); the component picks one per request, so the
 * Sanity query and its CDN cache entry stay the same for every country.
 */
export const logoCarouselFields = groq`
  _type,
  _key,
  theme,
  background,
  textColor,
  paddingTop,
  paddingBottom,
  alignment,
  region,
  logoColour,
  style,
  inset,
  heading {
    text,
    level
  },
  "logoSet": logoSet->{
    _id,
    _type,
    "title": customTitle,
    "logos": {
      "amer": ${logoList('amerLogos')},
      "apac": ${logoList('apacLogos')},
      "emea": ${logoList('emeaLogos')},
      "uk": ${logoList('ukLogos')}
    }
  }
`
