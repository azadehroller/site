import groq from 'groq'

/** Fields rendered by MetricCardsBlock. Cards without a figure are dropped here. */
export const metricCardsFields = groq`
  _type,
  _key,
  anchorId,
  heading,
  text,
  paddingTop,
  paddingBottom,
  "cards": cards[defined(figure)]{
    _key,
    figure,
    result,
    detail,
    link{ label, href, openInNewTab },
    image {
      asset->{ _id, url, metadata { dimensions { width, height } } },
      crop,
      hotspot
    },
    logo {
      asset->{ _id, url, metadata { dimensions { width, height } } },
      alt
    }
  }
`
