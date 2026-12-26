import groq from 'groq'

const imageFields = groq`
  asset->{ _id, url, metadata { dimensions { width, height } } },
  alt,
  crop,
  hotspot
`

const formFields = groq`{ _id, name, portalId, formId, region }`

const formButtonFields = groq`
  label,
  style,
  action,
  href,
  "form": form->${formFields},
  redirectTo,
  videoId
`

/** Fields rendered by WebinarHeroBlock. */
export const webinarHeroFields = groq`
  _type,
  _key,
  design,
  background,
  logo { ${imageFields} },
  eyebrow,
  heading,
  h1,
  body[] {
    ...,
    markDefs[] {
      ...,
      _type == "link" => { href, openInNewTab }
    }
  },
  button { ${formButtonFields} },
  image { ${imageFields} },
  imageWidth,
  video { wistiaId, mode },
  spaceBelow
`

/** Fields rendered by PeopleBlock. */
export const peopleBlockFields = groq`
  _type,
  _key,
  design,
  groups[] {
    _key,
    title,
    people[] {
      _key,
      name,
      role,
      company,
      photo { ${imageFields} }
    }
  },
  button { ${formButtonFields} },
  shiftRight
`

/** Fields rendered by FormSectionBlock. */
export const formSectionFields = groq`
  _type,
  _key,
  anchorId,
  heading,
  text,
  background,
  "form": form->${formFields},
  redirectTo
`
