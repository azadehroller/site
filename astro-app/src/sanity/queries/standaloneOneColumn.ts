import groq from 'groq'

/**
 * Fields rendered by StandaloneOneColumnBlock. Same shapes as the Standalone
 * Two Column copy, buttons and background image, plus the optional image
 * above, below or beside the text, the boxed card surround (colour and image) and the optional HubSpot
 * form (null when none is set or the form document is missing).
 */
export const standaloneOneColumnFields = groq`
  _type,
  _key,
  anchorId,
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
  surroundImage {
    asset->{ _id, url, metadata { dimensions { width, height } } },
    crop,
    hotspot
  },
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
  "form": form->{
    _id,
    name,
    portalId,
    formId,
    region
  },
  formLayout,
  "buttons": buttons[defined(label)] {
    _key,
    label,
    style,
    action,
    wistiaId,
    consensusId,
    consensusTitle,
    consensusDescription,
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
