import groq from 'groq'

/** Fields rendered by CtaBannerBlock. Buttons without a label are skipped. */
export const ctaBannerFields = groq`
  _type,
  _key,
  theme,
  background,
  textColor,
  paddingTop,
  paddingBottom,
  alignment,
  eyebrow {
    text,
    color
  },
  heading {
    text,
    level
  },
  text,
  "buttons": buttons[defined(label)] {
    _key,
    label,
    style,
    action,
    consensusId,
    consensusTitle,
    consensusDescription,
    link {
      href,
      openInNewTab,
      noFollow
    }
  },
  image {
    asset->{ _id, url, metadata { dimensions { width, height } } },
    alt,
    crop,
    hotspot
  },
  imageLoading
`
