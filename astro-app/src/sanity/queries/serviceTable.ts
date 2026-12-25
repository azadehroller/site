import groq from 'groq'

/** Fields rendered by ServiceTableBlock. */
export const serviceTableFields = groq`
  _type,
  _key,
  paddingTop,
  paddingBottom,
  "tables": tables[]{
    _key,
    title,
    note,
    "rows": rows[defined(name)]{
      _key,
      name,
      body,
      price,
      link{ label, href, openInNewTab }
    }
  }
`
