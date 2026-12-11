import {defineType, defineField} from 'sanity'
import {sectionBodyText} from './sectionBodyText'

/**
 * Story Section - one chapter of a customer story narrative (ADD-08, BLK-23)
 * Live module: case-study
 *
 * Editors add several Story Sections in order (for example the problem, the solution, the result).
 * The pull quote reuses the field names of the existing `quote` object.
 */

export default defineType({
  name: 'storySection',
  title: 'Story Section',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'For example "The problem", "The solution", "The result".',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'anchorId',
      title: 'Anchor ID',
      type: 'string',
      description:
        'Optional. Lets the Story Summary jump links point here, for example "problem". Lowercase letters, numbers and hyphens; unique on the page.',
      validation: (Rule) =>
        Rule.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
          name: 'lowercase letters, numbers and hyphens',
        }),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      description: 'The narrative. Paragraphs, H3 headings, lists and links.',
      of: sectionBodyText,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'quote',
      title: 'Pull Quote',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({
          name: 'quoteText',
          title: 'Quote',
          type: 'text',
          rows: 4,
          validation: (Rule) =>
            Rule.custom((value, context) => {
              const parent = context.parent as {quoterName?: string; quoterPosition?: string}
              if (!value && (parent?.quoterName || parent?.quoterPosition)) {
                return 'Add the quote text, or clear the name and position'
              }
              return true
            }),
        }),
        defineField({
          name: 'quoterName',
          title: 'Name',
          type: 'string',
        }),
        defineField({
          name: 'quoterPosition',
          title: 'Position / Title',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'decorative',
      title: 'Decorative Image',
      type: 'boolean',
      description: 'Tick only if the image adds no information. Alt text is then hidden and not needed.',
      initialValue: false,
      hidden: ({parent}) => !parent?.image,
    }),
    defineField({
      name: 'alt',
      title: 'Image Alt Text',
      type: 'string',
      description: 'Describe the image.',
      hidden: ({parent}) => !parent?.image || parent?.decorative === true,
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const parent = context.parent as {image?: unknown; decorative?: boolean}
          if (parent?.image && parent?.decorative !== true && !value) {
            return 'Alt text is required when an image is set'
          }
          return true
        }),
    }),
  ],
  preview: {
    select: {
      heading: 'heading',
      label: 'label',
      media: 'image',
    },
    prepare({heading, label, media}) {
      return {
        title: heading || 'Story Section',
        subtitle: label ? `Story Section • ${label}` : 'Story Section',
        media,
      }
    },
  },
})
