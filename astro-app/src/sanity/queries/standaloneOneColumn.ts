import groq from 'groq'

/**
 * Fields rendered by StandaloneOneColumnBlock. Same shapes as the Standalone
 * Two Column copy, buttons and background image; no media.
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
  alignment,
  paddingTop,
  paddingBottom,
  eyebrow {
    text,
    color
  },
  heading {
    text,
    level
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
