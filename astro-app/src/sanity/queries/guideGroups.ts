import groq from 'groq'

/**
 * Fields rendered by GuideGroupsBlock. Guides without a title or a link, and
 * groups without a label or headline, are dropped here; the component also
 * drops groups left without guides.
 */
export const guideGroupsFields = groq`
  _type,
  _key,
  paddingTop,
  paddingBottom,
  "groups": groups[defined(label) && defined(headline)]{
    _key,
    label,
    headline,
    guideType,
    text[] {
      ...,
      markDefs[] {
        ...,
        _type == "link" => {
          href,
          openInNewTab
        }
      }
    },
    icon {
      asset->{ _id, url, metadata { dimensions { width, height } } }
    },
    "guides": guides[defined(title) && defined(href)]{
      _key,
      eyebrow,
      title,
      excerpt,
      href,
      image {
        asset->{ _id, url, metadata { dimensions { width, height } } },
        crop,
        hotspot
      }
    }
  }
`
