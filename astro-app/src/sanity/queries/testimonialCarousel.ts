import groq from 'groq'

/**
 * Fields rendered by TestimonialCarouselBlock: a page-level
 * `testimonialCarouselReference` and the global carousel it points to.
 * Same shape as the columnsBlock projection (kept unchanged there), plus the
 * logo's alt text and only the asset fields the component renders.
 */
export const testimonialCarouselReferenceFields = groq`
  _type,
  _key,
  design,
  background,
  heading,
  paddingTop,
  cardStyle,
  italicQuotes,
  loopBackground,
  closingCard{ text, linkLabel, href, openInNewTab, noFollow },
  reference->{
    _id,
    _type,
    eyebrow,
    testimonials[]{
      _key,
      content,
      boldText,
      author,
      position,
      logo{ asset->{ _id, url }, alt },
      link{ href, openInNewTab, noFollow }
    }
  }
`
