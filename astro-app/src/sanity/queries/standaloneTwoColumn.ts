import groq from 'groq'

/** Row content: text, media, stat, quote, buttons. Shared by the block and each "More rows" item. */
export const standaloneTwoColumnRowFields = groq`
  mediaSide,
  mediaOnTopMobile,
  hideMediaOnPhones,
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
  imageWidth,
  squareImage,
  imageButton {
    label,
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
  },
  wistiaId,
  posterImage {
    asset->{ _id, url },
    alt
  },
  figureStyle,
  figures[] { _key, value, label },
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
    level,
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
  bodySpacing,
  textInset,
  quote {
    quoteText,
    quoterName,
    quoterPosition,
    bold,
    size,
    logoBeside,
    imageStyle,
    placement,
    lineColor,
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
  },
  reviewBadges {
    label,
    "badgeSet": badgeSet->{
      _id,
      _type,
      "badges": badges[defined(image.asset)] {
        _key,
        alt,
        href,
        openInNewTab,
        image {
          asset->{ _id, url, metadata { dimensions { width, height } } },
          crop,
          hotspot
        }
      }
    },
    "customBadges": customBadges[defined(image.asset)] {
      _key,
      alt,
      href,
      openInNewTab,
      image {
        asset->{ _id, url, metadata { dimensions { width, height } } },
        crop,
        hotspot
      }
    }
  }
`

export const standaloneTwoColumnFields = groq`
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
  layout,
  heroSpacing,
  rowMode,
  paddingTop,
  paddingBottom,
  rowGap,
  phoneMedia,
  fullWidthButtonsOnPhones,
  columnLoop[] {
    _key,
    heading,
    body,
    image {
      asset->{ _id, url },
      alt
    }
  },
  ${standaloneTwoColumnRowFields},
  moreRows[] {
    _key,
    ${standaloneTwoColumnRowFields}
  }
`
