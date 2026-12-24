import groq from 'groq'

/** Fields rendered by EventsListBlock. Events without a title are dropped here. */
export const eventsListFields = groq`
  _type,
  _key,
  anchorId,
  image {
    asset->{ _id, url, metadata { dimensions { width, height } } },
    alt
  },
  heading,
  text,
  showFilter,
  paddingTop,
  paddingBottom,
  "events": events[defined(title)]{
    _key,
    title,
    date,
    region,
    link{ label, href, openInNewTab }
  }
`
