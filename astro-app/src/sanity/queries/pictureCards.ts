import groq from 'groq'

/** Fields rendered by PictureCardsBlock. Cards without a title are dropped here. */
export const pictureCardsFields = groq`
  _type,
  _key,
  anchorId,
  heading,
  text,
  style,
  paddingTop,
  paddingBottom,
  "cards": cards[defined(title)]{
    _key,
    title,
    text,
    image {
      asset->{ _id, url, metadata { dimensions { width, height } } },
      crop,
      hotspot,
      alt
    },
    button{ label, href, openInNewTab },
    link{ label, href, openInNewTab }
  }
`
