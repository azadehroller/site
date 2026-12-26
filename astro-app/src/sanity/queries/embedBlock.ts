import groq from 'groq'

/** Fields rendered by EmbedBlock. */
export const embedBlockFields = groq`
  _type,
  _key,
  provider,
  embedId,
  title,
  titleIsPageHeading,
  paddingTop,
  paddingBottom
`
