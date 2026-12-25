import groq from 'groq'

const imageFields = groq`
  asset->{ _id, url, metadata { dimensions { width, height } } },
  alt,
  crop,
  hotspot
`

const bodyFields = groq`body[] {
    ...,
    markDefs[] {
      ...,
      _type == "link" => { href, openInNewTab }
    }
  }`

const videoFields = groq`video { wistiaId, poster { ${imageFields} } }`

const linkFields = groq`label, href, openInNewTab`

/** Fields rendered by LaunchHeroBlock. */
export const launchHeroFields = groq`
  _type,
  _key,
  title,
  sideLine1,
  sideLine2,
  ${bodyFields},
  textWidth,
  ${videoFields}
`

/** Fields rendered by LaunchFeatureBlock. */
export const launchFeatureFields = groq`
  _type,
  _key,
  eyebrow,
  eyebrowColour,
  title,
  phoneTitle,
  phoneTitleSize,
  tag,
  ${bodyFields},
  textSize,
  buttons[] { _key, ${linkFields}, style },
  mediaType,
  ${videoFields},
  image { ${imageFields} },
  phoneImage { ${imageFields} },
  highlights[] { _key, icon { ${imageFields} }, title, text }
`

/** Fields rendered by LaunchReleasesBlock. */
export const launchReleasesFields = groq`
  _type,
  _key,
  releases[] {
    _key,
    eyebrow,
    title,
    ${bodyFields},
    features[] { _key, icon { ${imageFields} }, title, text },
    link { ${linkFields} },
    image { ${imageFields} },
    phoneImage { ${imageFields} }
  }
`

/** Fields rendered by LaunchUpdatesBlock. */
export const launchUpdatesFields = groq`
  _type,
  _key,
  layout,
  eyebrow,
  title,
  ${bodyFields},
  groups[] { _key, title, icon, links[] { _key, ${linkFields} } }
`

/** Fields rendered by LaunchReportsBlock. */
export const launchReportsFields = groq`
  _type,
  _key,
  bandImage { ${imageFields} },
  phoneBandImage { ${imageFields} },
  eyebrow,
  title,
  ${bodyFields},
  reports[] { _key, title, link { ${linkFields} } },
  spaceAbove
`
