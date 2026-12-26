import groq from 'groq'

const imageFields = groq`
  asset->{ _id, url, metadata { dimensions { width, height } } },
  alt,
  crop,
  hotspot
`

const formFields = groq`{ _id, name, portalId, formId, region }`

const afterSubmitFields = groq`
  action,
  "url": coalesce(file.asset->url, url),
  message,
  linkIntro,
  linkLabel,
  "linkUrl": coalesce(file.asset->url, linkUrl)
`

const bodyFields = groq`
  ...,
  markDefs[]{
    ...,
    _type == "link" => { href, openInNewTab }
  }
`

/** Fields rendered by GatedContentBlock. */
export const gatedContentFields = groq`
  _type,
  _key,
  anchorId,
  layout,
  eyebrow,
  eyebrowColor,
  heading,
  h1,
  body[]{ ${bodyFields} },
  listSpacing,
  image { ${imageFields} },
  imageSize,
  topImage { ${imageFields} },
  "form": form->${formFields},
  afterSubmit { ${afterSubmitFields} },
  background,
  align,
  submitColor,
  submitWidth,
  formWidth,
  spaceAbove,
  spaceBelow
`

/** Fields rendered by ReportHeroBlock. */
export const reportHeroFields = groq`
  _type,
  _key,
  eyebrow,
  eyebrowColor,
  heading,
  headingSize,
  h1,
  body[]{ ${bodyFields} },
  button {
    label,
    style,
    action,
    href,
    "form": form->${formFields},
    afterSubmit { ${afterSubmitFields} }
  },
  image { ${imageFields} },
  imagePosition,
  cards[]{ _key, ${imageFields} },
  background,
  backgroundImage { ${imageFields} }
`

/** Fields rendered by ImageBandBlock. */
export const imageBandFields = groq`
  _type,
  _key,
  image { ${imageFields} },
  phoneImage { ${imageFields} },
  fit,
  background,
  spaceBelow
`
