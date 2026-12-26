import groq from 'groq'

/** Fields rendered by CtaBandBlock. */
export const ctaBandFields = groq`
  _type,
  _key,
  theme,
  eyebrow,
  heading,
  text,
  button{ label, href, openInNewTab },
  secondButton{ label, href, openInNewTab },
  buttonColour,
  headingSize,
  headingWrap,
  copyWidth,
  extraSpaceBelow,
  image { asset->{ _id, url, metadata { dimensions { width, height } } }, alt, crop, hotspot },
  phoneImage { asset->{ _id, url, metadata { dimensions { width, height } } }, alt, crop, hotspot },
  imageSide
`
