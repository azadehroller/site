import groq from 'groq'

/**
 * Fields rendered by BookingFormBlock. The form reference resolves to the
 * `hubspotForm` global (draft version in preview); a missing or deleted form
 * comes back as null and the block shows its placeholder.
 *
 * `scheduler`: only complete rows; the component validates the links again.
 */
export const bookingFormFields = groq`
  _type,
  _key,
  layout,
  eyebrow,
  heading,
  body,
  anchorId,
  "scheduler": scheduler{
    enabled,
    defaultRegion,
    bookedTagFormId,
    "regions": regions[defined(region) && defined(bookingUrl)]{ region, bookingUrl },
    "countryOverrides": countryOverrides[defined(country) && defined(bookingUrl)]{ country, bookingUrl }
  },
  "form": form->{
    _id,
    name,
    portalId,
    formId,
    region
  }
`
