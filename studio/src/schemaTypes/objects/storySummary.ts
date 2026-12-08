import {defineType, defineField} from 'sanity'

/**
 * Story Summary - the at-a-glance summary of a customer story (ADD-07, BLK-23)
 * Live module: interactive-summary
 *
 * Fields:
 * - Small label, summary paragraph
 * - Headline results (figure + text, both text, not numbers)
 * - Customer facts (label + value)
 * - Optional customer logo with required alt text
 */

const highlightItem = {
  type: 'object',
  name: 'storySummaryHighlight',
  title: 'Highlight',
  fields: [
    defineField({
      name: 'figure',
      title: 'Figure',
      type: 'string',
      description: 'The headline figure as shown, for example "15,000". Text, not a number.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'string',
      description: 'What the figure means, for example "guests in two weeks".',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      figure: 'figure',
      text: 'text',
    },
    prepare({figure, text}: {figure?: string; text?: string}) {
      return {
        title: figure || 'Untitled highlight',
        subtitle: text || '',
      }
    },
  },
}

const factItem = {
  type: 'object',
  name: 'storySummaryFact',
  title: 'Fact',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'For example "Venues".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'value',
      title: 'Value',
      type: 'string',
      description: 'For example "3". Text, not a number.',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      label: 'label',
      value: 'value',
    },
    prepare({label, value}: {label?: string; value?: string}) {
      return {
        title: label || 'Untitled fact',
        subtitle: value || '',
      }
    },
  },
}

export default defineType({
  name: 'storySummary',
  title: 'Story Summary',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'Small label above the summary.',
      initialValue: 'Summary',
    }),
    defineField({
      name: 'summary',
      title: 'Summary',
      type: 'text',
      rows: 4,
      description: 'The overview paragraph.',
      validation: (Rule) => Rule.required().max(600),
    }),
    defineField({
      name: 'highlights',
      title: 'Highlights',
      type: 'array',
      description: 'Headline results. Text, not numbers.',
      of: [highlightItem],
      validation: (Rule) => Rule.max(6),
    }),
    defineField({
      name: 'facts',
      title: 'Customer Facts',
      type: 'array',
      description: 'Customer facts, for example number of venues.',
      of: [factItem],
      validation: (Rule) => Rule.max(8),
    }),
    defineField({
      name: 'logo',
      title: 'Customer Logo',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'decorative',
      title: 'Decorative Logo',
      type: 'boolean',
      description: 'Tick only if the logo adds no information. Alt text is then hidden and not needed.',
      initialValue: false,
      hidden: ({parent}) => !parent?.logo,
    }),
    defineField({
      name: 'logoAlt',
      title: 'Logo Alt Text',
      type: 'string',
      description: 'Describe the logo, usually the customer name.',
      hidden: ({parent}) => !parent?.logo || parent?.decorative === true,
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const parent = context.parent as {logo?: unknown; decorative?: boolean}
          if (parent?.logo && parent?.decorative !== true && !value) {
            return 'Alt text is required when a logo is set'
          }
          return true
        }),
    }),
  ],
  preview: {
    select: {
      label: 'label',
      summary: 'summary',
      highlights: 'highlights',
    },
    prepare({label, summary, highlights}) {
      const count = highlights?.length || 0
      const excerpt = summary?.length > 60 ? summary.substring(0, 60) + '…' : summary
      return {
        title: excerpt || label || 'Story Summary',
        subtitle: `Story Summary • ${count} highlight${count !== 1 ? 's' : ''}`,
      }
    },
  },
})
