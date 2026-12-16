import groq from 'groq'

/** Fields rendered by LegalNoticeBlock. Regions without a label or text are dropped. */
export const legalNoticeFields = groq`
  _type,
  _key,
  eyebrow,
  heading,
  intro,
  "regions": regions[defined(label) && defined(text)]{ _key, label, text },
  closingText,
  paddingTop,
  paddingBottom
`
