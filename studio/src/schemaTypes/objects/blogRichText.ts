import {defineArrayMember} from 'sanity'

interface RichTextOptions {
  /** Heading styles offered on top of normal text. */
  headings?: ('h2' | 'h3' | 'h4' | 'h5' | 'h6')[]
  /** Offer the simple indented quote style. */
  quote?: boolean
}

/** The one rich text setup every blog block uses: bold, italic, underline, strike, lists and links. */
export const blogRichText = ({headings = [], quote = false}: RichTextOptions = {}) =>
  defineArrayMember({
    type: 'block',
    styles: [
      {title: 'Normal', value: 'normal'},
      ...headings.map((value) => ({title: value.toUpperCase(), value})),
      ...(quote ? [{title: 'Quote', value: 'blockquote'}] : []),
    ],
    lists: [
      {title: 'Bullet', value: 'bullet'},
      {title: 'Numbered', value: 'number'},
    ],
    marks: {
      decorators: [
        {title: 'Bold', value: 'strong'},
        {title: 'Italic', value: 'em'},
        {title: 'Underline', value: 'underline'},
        {title: 'Strike', value: 'strike-through'},
      ],
      annotations: [
        {
          name: 'link',
          type: 'object',
          title: 'Link',
          fields: [
            {
              name: 'href',
              type: 'url',
              title: 'URL',
              validation: (rule) =>
                rule.uri({scheme: ['http', 'https', 'mailto', 'tel'], allowRelative: true}),
            },
            {
              name: 'openInNewTab',
              type: 'boolean',
              title: 'Open in new tab',
              initialValue: false,
            },
          ],
        },
      ],
    },
  })

/** Plain text of a rich text value, for Studio previews. */
export const richTextPreview = (value: unknown): string => {
  if (typeof value === 'string') return value
  if (!Array.isArray(value)) return ''
  return value
    .flatMap((block) => (Array.isArray(block?.children) ? block.children : []))
    .map((child) => child?.text ?? '')
    .join('')
}
