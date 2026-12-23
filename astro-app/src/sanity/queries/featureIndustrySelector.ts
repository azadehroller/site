import groq from 'groq'

/** A decorative or icon image: the asset fields the component reads. */
const imageFields = groq`{
    asset->{ _id, url, metadata { dimensions { width, height } } },
    crop,
    hotspot
  }`

/**
 * Fields rendered by FeatureIndustrySelectorBlock. The industries come from
 * the referenced global Feature Industry List; items without a label or link
 * are dropped here, the rest are checked again in the component.
 */
export const featureIndustrySelectorFields = groq`
  _type,
  _key,
  eyebrow,
  heading,
  text,
  pickerLabel,
  buttonLabel,
  paddingTop,
  paddingBottom,
  cardStyle,
  background,
  backgroundImage ${imageFields},
  sideGraphic ${imageFields},
  "industryList": industryList->{
    _id,
    _type,
    title,
    "industries": industries[defined(label) && defined(href)]{
      _key,
      label,
      href,
      icon ${imageFields}
    },
    closingLink{ label, href }
  }
`
