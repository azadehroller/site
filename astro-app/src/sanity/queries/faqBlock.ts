import groq from 'groq'

/**
 * Fields rendered by FaqBlock. Only items with a question; answers keep text
 * blocks only (the schema allows nothing else) and the link fields rendered.
 */
export const faqBlockFields = groq`
  _type,
  _key,
  theme,
  background,
  paddingTop,
  paddingBottom,
  eyebrow,
  heading,
  openFirst,
  "items": items[defined(question)]{
    _key,
    question,
    "answer": answer[_type == "block"]{
      _key,
      _type,
      style,
      listItem,
      level,
      children[]{ _key, _type, text, marks },
      markDefs[]{ _key, _type, href, openInNewTab }
    }
  }
`
