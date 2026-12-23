import groq from 'groq'

/**
 * Fields rendered by StandaloneOneColumnBlock. Same shapes as the Standalone
 * Two Column copy, buttons and background image, plus the optional image
 * above or below the text and the boxed card surround.
 */
export const standaloneOneColumnFields = groq`
  _type,
  _key,
  theme,
  background,
  textColor,
  backgroundImage {
    asset->{ _id, url, metadata { dimensions { width, height } } },
    crop,
    hotspot
  },
  backgroundPosition,
  backgroundSize,
  boxed,
  alignment,
  paddingTop,
  paddingBottom,
  eyebrow {
    text,
    color
  },
  heading {
    text,
    level,
    size,
    wrap
  },
  body[] {
    ...,
    markDefs[] {
      ...,
      _type == "link" => {
        href,
        openInNewTab
      }
    }
  },
  bodySize,
  textWidth,
  image {
    asset->{ _id, url, metadata { dimensions { width, height } } },
    alt,
    crop,
    hotspot
  },
  imagePosition,
  imageWidth,
  buttonPosition,
  "buttons": buttons[defined(label)] {
    _key,
    label,
    style,
    action,
    wistiaId,
    link {
      urlType,
      href,
      openInNewTab,
      noFollow,
      contentReference->{
        _type,
        title,
        slug { current }
      }
    }
  }
`
