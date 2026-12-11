import groq from 'groq'

export const standaloneTwoColumnFields = groq`
  _type,
  _key,
  theme,
  background,
  textColor,
  layout,
  rowMode,
  paddingTop,
  paddingBottom,
  columnLoop[] {
    _key,
    heading,
    body,
    image {
      asset->{ _id, url },
      alt
    }
  },
  mediaSide,
  mediaOnTopMobile,
  mediaType,
  image {
    asset->{ _id, url, metadata { dimensions { width, height } } },
    alt,
    crop,
    hotspot
  },
  mobileImage {
    asset->{ _id, url, metadata { dimensions { width, height } } },
    crop,
    hotspot
  },
  imageLoading,
  imageShadow,
  wistiaId,
  posterImage {
    asset->{ _id, url },
    alt
  },
  stat {
    number,
    label,
    suffix,
    placement
  },
  eyebrow {
    text,
    color
  },
  heading {
    text,
    size,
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
  quote {
    quoteText,
    quoterName,
    quoterPosition,
    quoterLogo {
      asset->{ _id, url, metadata { dimensions { width, height } } },
      alt,
      crop,
      hotspot
    }
  },
  buttons[] {
    _key,
    label,
    style,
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
