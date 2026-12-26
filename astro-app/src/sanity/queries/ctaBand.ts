import groq from 'groq'

/** Fields rendered by CtaBandBlock. */
export const ctaBandFields = groq`
  _type,
  _key,
  theme,
  eyebrow,
  heading,
  text,
  button{ label, action, href, openInNewTab, consensusId, consensusTitle, consensusDescription },
  secondButton{ label, action, href, openInNewTab, consensusId, consensusTitle, consensusDescription },
  buttonColour,
  headingSize,
  headingWrap,
  copyWidth,
  extraSpaceBelow,
  image { asset->{ _id, url, metadata { dimensions { width, height } } }, alt, crop, hotspot },
  phoneImage { asset->{ _id, url, metadata { dimensions { width, height } } }, alt, crop, hotspot },
  imageSide
`
