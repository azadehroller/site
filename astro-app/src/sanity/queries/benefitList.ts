import groq from 'groq'

/**
 * Fields rendered by BenefitListBlock. Benefits without a title are dropped
 * here; the component also needs a heading and at least one benefit.
 */
export const benefitListFields = groq`
  _type,
  _key,
  eyebrow,
  heading,
  headingLevel,
  intro,
  imageSide,
  imageHeight,
  background,
  design,
  button { label, href },
  bandImage {
    asset->{ _id, url, metadata { dimensions { width, height } } },
    alt,
    crop,
    hotspot
  },
  paddingTop,
  paddingBottom,
  "items": items[defined(title)]{
    _key,
    title,
    text,
    linkLabel,
    linkHref,
    icon {
      asset->{ _id, url, metadata { dimensions { width, height } } }
    }
  },
  image {
    asset->{ _id, url, metadata { dimensions { width, height } } },
    crop,
    hotspot,
    alt
  }
`
