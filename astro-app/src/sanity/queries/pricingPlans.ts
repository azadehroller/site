import groq from 'groq'

/** Fields rendered by PricingPlansBlock. */
export const pricingPlansFields = groq`
  _type,
  _key,
  paddingTop,
  paddingBottom,
  // Unnamed plans stay in: the table reads its columns by plan position.
  "plans": plans[]{
    _key,
    name,
    description,
    itemsLabel,
    items,
    badge,
    button{ label, href, openInNewTab }
  },
  "groups": groups[]{
    _key,
    title,
    "rows": rows[defined(name)]{
      _key,
      name,
      href,
      help,
      values{ plan1, plan2, plan3, plan4 },
      valueHelp,
      valueHelpColumns
    }
  }
`
