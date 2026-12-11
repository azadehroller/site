import groq from 'groq'

/** Fields rendered by CardsCarouselBlock. Cards without a title are skipped. */
export const cardsCarouselFields = groq`
  _type,
  _key,
  theme,
  background,
  textColor,
  paddingTop,
  paddingBottom,
  eyebrow {
    text,
    color
  },
  heading {
    text,
    level
  },
  "cards": cards[defined(title)] {
    _key,
    title,
    text,
    linkLabel,
    link {
      href,
      openInNewTab,
      noFollow
    },
    image {
      asset->{ _id, url, metadata { dimensions { width, height } } },
      alt,
      crop,
      hotspot
    }
  }
`
