import {defineField} from 'sanity'

/** The same rule as `astro-app/src/utils/blogStyle.ts`: plain values only, no web addresses or scripts. */
const DECLARATION = /^\s*[a-z-]+\s*:\s*(?:[\w\s.,'"%#+-]|rgba?\([\d\s.,%/]+\)|hsla?\([\d\s.,%/a-z]+\))+$/i

/** The properties the site shows. Keep in step with `blogStyle.ts`. */
const PROPERTIES = new Set([
  'background-color', 'border', 'border-style', 'border-width', 'color', 'float', 'font-family', 'font-size',
  'font-style', 'font-weight', 'height', 'letter-spacing', 'line-height', 'margin', 'margin-bottom', 'margin-left',
  'margin-right', 'margin-top', 'max-width', 'padding', 'padding-left', 'text-align', 'vertical-align',
  'white-space-collapse', 'width',
])

export const isPlainCss = (css?: string): true | string => {
  const parts = (css ?? '').split(';').filter((part) => part.trim())
  if (!parts.every((part) => DECLARATION.test(part)))
    return 'Write styles as "property: value", separated by ";". For example: font-size: 18px; color: #1155cc'

  const unknown = parts.map((part) => part.split(':')[0].trim().toLowerCase()).find((name) => !PROPERTIES.has(name))
  return unknown ? `The site does not support "${unknown}" here.` : true
}

/** A style kept from HubSpot. Shown only on content that has one. */
export const blogStyleField = (name = 'css', title = 'Kept style') =>
  defineField({
    name,
    title,
    type: 'string',
    description: 'CSS kept from the HubSpot version of this post. Clear it to use the normal blog style.',
    hidden: ({value}) => !value,
    validation: (rule) => rule.custom(isPlainCss),
  })
