import groq from 'groq'

/**
 * Fields rendered by ReviewBadgesBlock. Badges come from the referenced global
 * Review Badges document; badges without an uploaded image are skipped.
 */
export const reviewBadgesFields = groq`
  _type,
  _key,
  theme,
  background,
  textColor,
  paddingTop,
  paddingBottom,
  alignment,
  layout,
  eyebrow {
    text,
    color
  },
  heading {
    text,
    level
  },
  text,
  "badgeSet": badgeSet->{
    _id,
    _type,
    title,
    "badges": badges[defined(image.asset)] {
      _key,
      alt,
      href,
      openInNewTab,
      image {
        asset->{ _id, url, metadata { dimensions { width, height } } },
        crop,
        hotspot
      }
    }
  }
`
