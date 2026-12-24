import groq from 'groq'

/**
 * Fields rendered by FeatureSliderBlock. Slides without an image are dropped
 * here; the component also drops slides without a title.
 */
export const featureSliderFields = groq`
  _type,
  _key,
  eyebrow,
  heading,
  text,
  background,
  headingSize,
  textSize,
  slidesGap,
  paddingTop,
  paddingBottom,
  "slides": slides[defined(image.asset)]{
    _key,
    title,
    text,
    linkLabel,
    linkHref,
    image {
      asset->{ _id, url, metadata { dimensions { width, height } } },
      crop,
      hotspot,
      alt
    }
  }
`
