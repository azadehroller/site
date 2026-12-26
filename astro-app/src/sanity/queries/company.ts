import groq from 'groq'

/** Fields rendered by the company page blocks (Careers). */

const image = groq`
    asset->{ _id, url, metadata { dimensions { width, height } } },
    crop,
    hotspot,
    alt
`

export const photoStripFields = groq`
  _type,
  _key,
  label,
  background,
  "photos": photos[defined(asset)]{ _key, ${image} },
  paddingTop,
  paddingBottom
`

export const letterFields = groq`
  _type,
  _key,
  greetingImage{ ${image} },
  text,
  signatureImage{ ${image} },
  paddingTop,
  paddingBottom
`

export const contentTabsFields = groq`
  _type,
  _key,
  label,
  "tabs": tabs[defined(label)]{
    _key,
    label,
    heading,
    text,
    link{ label, href, openInNewTab },
    "images": images[defined(asset)]{ _key, ${image} }
  },
  paddingTop,
  paddingBottom
`

export const locationsFields = groq`
  _type,
  _key,
  anchorId,
  heading,
  statement,
  "regions": regions[defined(name)]{ _key, name, text },
  mapImage{ ${image} },
  mapImageSmall{ ${image} },
  awardsImage{ ${image} }
`

export const openPositionsFields = groq`
  _type,
  _key,
  anchorId,
  heading,
  text,
  link{ label, href, openInNewTab },
  boardToken,
  jobsPerTab,
  "tabs": tabs[defined(label)]{ _key, label, departments, text, image{ ${image} } },
  paddingTop,
  paddingBottom
`
