import groq from 'groq'

/**
 * Fields rendered by CardGridBlock. Cards without a title are dropped here;
 * the text keeps text blocks only (the schema allows nothing else) and the
 * link fields rendered.
 */
export const cardGridFields = groq`
  _type,
  _key,
  eyebrow,
  heading,
  "text": text[_type == "block"]{
    _key,
    _type,
    style,
    listItem,
    level,
    children[]{ _key, _type, text, marks },
    markDefs[]{ _key, _type, href, openInNewTab }
  },
  cardStyle,
  columns,
  headingAlign,
  headingSize,
  titlePlacement,
  linkStyle,
  background,
  paddingTop,
  paddingBottom,
  "cards": cards[defined(title)]{
    _key,
    label,
    title,
    text,
    quoterName,
    quoterPosition,
    link{ label, href, openInNewTab },
    image {
      asset->{ _id, url, metadata { dimensions { width, height } } },
      crop,
      hotspot,
      alt
    }
  }
`
