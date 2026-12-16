import groq from 'groq'

/**
 * Fields rendered by FeatureCategoriesBlock. Groups without a heading and
 * cards without a title are dropped here; the component also drops groups
 * left with no cards.
 */
export const featureCategoriesFields = groq`
  _type,
  _key,
  eyebrow,
  heading,
  background,
  paddingTop,
  paddingBottom,
  "groups": groups[defined(heading)]{
    _key,
    anchorId,
    eyebrow,
    heading,
    text,
    layout,
    collapseOnPhones,
    "cards": cards[defined(title)]{
      _key,
      title,
      text,
      linkLabel,
      linkHref,
      icon {
        asset->{ _id, url, metadata { dimensions { width, height } } },
        crop,
        hotspot,
        alt
      }
    }
  }
`
