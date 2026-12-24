import groq from 'groq'

/** Fields rendered by VideoHeroBlock. */
export const videoHeroFields = groq`
  _type,
  _key,
  heading { title, text[_type == "block"] },
  headingBreakAfter,
  logo {
    asset->{ _id, url, metadata { dimensions { width, height } } },
    alt
  },
  showWatchButton,
  watchLabel,
  videoId,
  "buttons": buttons[defined(label)]{
    _key,
    label,
    link {
      urlType,
      href,
      openInNewTab,
      noFollow,
      contentReference->{ _type, title, slug { current } }
    }
  },
  "backgroundVideoUrl": backgroundVideo.asset->url,
  "backgroundVideoWebmUrl": backgroundVideoWebm.asset->url,
  posterImage {
    asset->{ _id, url, metadata { dimensions { width, height } } },
    crop,
    hotspot
  },
  posterAlt,
  decorative,
  focalPoint { x, y }
`
