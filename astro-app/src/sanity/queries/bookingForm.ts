import groq from 'groq'

/**
 * Fields rendered by BookingFormBlock. The form reference resolves to the
 * `hubspotForm` global (draft version in preview); a missing or deleted form
 * comes back as null and the block shows its placeholder.
 */
export const bookingFormFields = groq`
  _type,
  _key,
  heading,
  body,
  anchorId,
  "form": form->{
    _id,
    name,
    portalId,
    formId,
    region
  }
`
