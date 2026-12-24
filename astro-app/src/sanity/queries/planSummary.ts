import groq from 'groq'

/**
 * Fields rendered by PlanSummaryBlock. Plans without a name are dropped here;
 * the component also needs a heading and at least one plan.
 */
export const planSummaryFields = groq`
  _type,
  _key,
  eyebrow,
  heading,
  text,
  "plans": plans[defined(name)]{
    _key,
    name,
    description,
    itemsLabel,
    items
  },
  button {
    label,
    href,
    openInNewTab
  },
  background,
  paddingTop,
  paddingBottom
`
