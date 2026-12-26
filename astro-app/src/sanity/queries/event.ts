import groq from 'groq'

const imageFields = groq`
  asset->{ _id, url, metadata { dimensions { width, height } } },
  alt,
  crop,
  hotspot
`

/** Fields rendered by EventAgendaBlock. */
export const eventAgendaFields = groq`
  _type,
  _key,
  design,
  anchorId,
  eyebrow,
  heading,
  intro,
  note,
  days[]{ _key, label, weekday, date, items[]{ _key, time, text } },
  button{ label, href, openInNewTab },
  backgroundImage{ ${imageFields} }
`

/** Fields rendered by EventPartnerCardsBlock. */
export const eventPartnerCardsFields = groq`
  _type,
  _key,
  heading,
  partners[]{ _key, logo{ ${imageFields} }, text, href }
`

/** Fields rendered by EventSignupBlock. */
export const eventSignupFields = groq`
  _type,
  _key,
  anchorId,
  eyebrow,
  heading,
  text,
  button{
    label,
    style,
    action,
    href,
    "form": form->{ _id, name, portalId, formId, region },
    afterSubmit{ action, message }
  },
  paddingTop,
  paddingBottom
`
