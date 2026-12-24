import groq from 'groq'

/** Fields rendered by ItemListBlock. Items without a title are dropped here. */
export const itemListFields = groq`
  _type,
  _key,
  layout,
  eyebrow,
  heading,
  text,
  paddingTop,
  paddingBottom,
  link{ label, href, openInNewTab },
  image {
    asset->{ _id, url, metadata { dimensions { width, height } } },
    crop,
    hotspot,
    alt
  },
  backgroundImage {
    asset->{ _id, url, metadata { dimensions { width, height } } },
    crop,
    hotspot
  },
  "items": items[defined(title)]{
    _key,
    title,
    text,
    link{ label, href, openInNewTab },
    icon {
      asset->{ _id, url, metadata { dimensions { width, height } } }
    }
  }
`
