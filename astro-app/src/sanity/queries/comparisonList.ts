import groq from 'groq'

/** Fields rendered by ComparisonListBlock. Empty items are dropped in the component. */
export const comparisonListFields = groq`
  _type,
  _key,
  eyebrow,
  heading,
  text,
  rollerColumn{ heading, items },
  othersColumn{ heading, items },
  background,
  headerWidth,
  paddingTop,
  paddingBottom
`
