import {defineArrayMember, defineField} from 'sanity'

/**
 * Constrained portable text for new section blocks (storyArticleBlock, featureIntroduction, launchCard).
 * Paragraphs and H3 only, bullet and numbered lists, strong/emphasis and links. No styling options.
 * Not a registered schema type: spread into a field's `of`, like `seoFields`.
 */
export const sectionBodyText = [
  defineArrayMember({
    type: 'block',
    styles: [
      {title: 'Normal', value: 'normal'},
      {title: 'H3', value: 'h3'},
    ],
    lists: [
      {title: 'Bullet', value: 'bullet'},
      {title: 'Numbered', value: 'number'},
    ],
    marks: {
      decorators: [
        {title: 'Strong', value: 'strong'},
        {title: 'Emphasis', value: 'em'},
      ],
      annotations: [
        {
          title: 'Link',
          name: 'link',
          type: 'object',
          fields: [
            defineField({
              name: 'href',
              title: 'URL',
              type: 'url',
              validation: (Rule) =>
                Rule.required().uri({
                  allowRelative: true,
                  scheme: ['http', 'https', 'mailto', 'tel'],
                }),
            }),
            defineField({
              name: 'openInNewTab',
              title: 'Open in new tab',
              type: 'boolean',
              initialValue: false,
            }),
          ],
        },
      ],
    },
  }),
]
