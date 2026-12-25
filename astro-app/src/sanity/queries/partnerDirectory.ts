import groq from 'groq'

/**
 * Fields rendered by PartnerDirectoryBlock. The block lists every
 * `integrationPartner` document; partnerDirectory/partners.ts sorts them.
 */
export const partnerDirectoryFields = groq`
  _type,
  _key,
  anchorId,
  tabs[]{ _key, label, href, icon },
  heading,
  paddingTop,
  paddingBottom,
  "partners": *[_type == "integrationPartner" && defined(name) && defined(profileSlug)] | order(name asc)[0...300]{
    _id,
    name,
    profileSlug,
    tier,
    position,
    verified,
    logo{
      asset->{ _id, url, metadata { dimensions { width, height } } },
      crop,
      hotspot
    },
    text,
    keywords,
    regions,
    categories,
    supportedBy,
    status,
    helpWith,
    availability,
    apiAddOn
  }
`
