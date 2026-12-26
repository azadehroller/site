import groq from 'groq'

/** Fields of the blocks only general pages can use (components/landing). */

const image = groq`
    asset->{ _id, url, metadata { dimensions { width, height } } },
    crop,
    hotspot,
    alt
`

const copy = groq`
  eyebrow,
  heading,
  body[] {
    ...,
    markDefs[] {
      ...,
      _type == "link" => { href, openInNewTab }
    }
  }
`

const link = groq`{ label, href, openInNewTab }`

export const rollupHeroFields = groq`
  _type,
  _key,
  strip,
  cropped,
  image{ ${image} },
  mobileImage{ ${image} },
  backgroundImage{ ${image} }
`

export const monthlyFeaturesFields = groq`
  _type,
  _key,
  ${copy},
  headingLevel,
  look,
  items[]{ _key, month, title, href, icon{ ${image} } }
`

export const imageCardsFields = groq`
  _type,
  _key,
  ${copy},
  cards[]{ _key, column, image{ ${image} }, mobileImage{ ${image} } },
  confetti,
  paddingTop,
  paddingBottom
`

export const storyStatsFields = groq`
  _type,
  _key,
  ${copy},
  items[]{ _key, brand, number, link${link} },
  background,
  paddingTop,
  paddingBottom
`

export const rollupBandFields = groq`
  _type,
  _key,
  ${copy},
  badges[]{ _key, ${image} },
  button${link},
  buttonColour,
  centred,
  buttonBelow,
  background,
  backgroundImage{ ${image} },
  hideBackgroundImageOnPhones,
  phoneHeading,
  phoneButton${link}
`

export const bookingCalendarFields = groq`
  _type,
  _key,
  heading,
  body[] {
    ...,
    markDefs[] {
      ...,
      _type == "link" => { href, openInNewTab }
    }
  },
  calendarHeading,
  calendar{ regions[]{ _key, region, bookingUrl }, defaultRegion }
`
