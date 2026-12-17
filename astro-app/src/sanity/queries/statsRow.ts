import groq from 'groq'

/** Fields rendered by StatsRowBlock. Only items with a number or label. */
export const statsRowFields = groq`
  _type,
  _key,
  theme,
  background,
  paddingTop,
  paddingBottom,
  noSpaceAboveOnPhones,
  "items": items[defined(number) || defined(label)]{
    _key,
    number,
    label
  }
`
