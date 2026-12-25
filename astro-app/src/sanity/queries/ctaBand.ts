import groq from 'groq'

/** Fields rendered by CtaBandBlock. */
export const ctaBandFields = groq`
  _type,
  _key,
  theme,
  heading,
  text,
  button{ label, href, openInNewTab },
  secondButton{ label, href, openInNewTab },
  buttonColour,
  headingSize,
  headingWrap,
  copyWidth,
  extraSpaceBelow
`
