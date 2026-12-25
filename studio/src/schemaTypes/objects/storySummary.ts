import {defineType, defineField} from 'sanity'
import {STORY_SUMMARY_FACT_ICONS} from '../../../../astro-app/src/components/storySummary/variants'

/**
 * Story Summary - the at-a-glance summary of a customer story (ADD-07, BLK-23)
 * Live module: interactive-summary (customer stories; also /partners/qubicaamf)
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
      description: 'For example "Venues". With an icon you can leave it empty and write the whole fact in Value.',
      validation: (Rule) =>
        Rule.custom((label, context) => {
          const parent = context.parent as {icon?: string} | undefined
          return label || parent?.icon ? true : 'Add a label, or choose an icon'
        }),
    }),
    defineField({
      name: 'value',
      title: 'Value',
      type: 'string',
      description: 'For example "3". Text, not a number.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      description: 'Optional. With an icon the fact reads "120+ countries"; without one, "Venues: 3".',
      options: {
        list: STORY_SUMMARY_FACT_ICONS.map(({title, value}) => ({title, value})),
        layout: 'radio',
        direction: 'horizontal',
      },
    }),
  ],
  preview: {
    select: {
      label: 'label',
      value: 'value',
    },
    prepare({label, value}: {label?: string; value?: string}) {
      return {
        title: label || value || 'Untitled fact',
        subtitle: label ? value || '' : '',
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
      description: 'The overview paragraph. Leave an empty line to start a second paragraph.',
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
    defineField({
      name: 'customerHeading',
      title: 'Customer Heading',
      type: 'string',
      description: 'Optional small heading above the description, for example "About QubicaAMF".',
    }),
    defineField({
      name: 'customerDescription',
      title: 'About the Customer',
      type: 'text',
      rows: 3,
      description: 'Short description of the customer, shown beside the logo.',
    }),
    defineField({
      name: 'customerLinkText',
      title: 'Linked Words',
      type: 'string',
      description: 'Optional. Words in the description that link to the customer website, exactly as written there.',
      hidden: ({parent}) => !parent?.customerDescription,
      validation: (Rule) =>
        Rule.custom((value: string | undefined, context) => {
          const parent = context.parent as {customerDescription?: string; customerUrl?: string}
          if (!value) return true
          if (!parent?.customerDescription?.includes(value)) return 'These words are not in the description'
          return parent?.customerUrl ? true : 'Add the customer website too'
        }),
    }),
    defineField({
      name: 'customerUrl',
      title: 'Customer Website',
      type: 'url',
      hidden: ({parent}) => !parent?.customerLinkText,
    }),
    defineField({
      name: 'jumpLinks',
      title: 'Jump Links',
      type: 'array',
      description:
        'Links to sections on this page. Each anchor must match the Anchor ID of a section.',
      of: [
        {
          type: 'object',
          name: 'storySummaryJumpLink',
          title: 'Jump Link',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              description: 'For example "The Challenge for Area 51".',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'anchorId',
              title: 'Anchor ID',
              type: 'string',
              description: 'The Anchor ID of the Story Section to jump to, for example "problem".',
              validation: (Rule) =>
                Rule.required().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
                  name: 'lowercase letters, numbers and hyphens',
                }),
            }),
          ],
          preview: {
            select: {
              label: 'label',
              anchorId: 'anchorId',
            },
            prepare({label, anchorId}: {label?: string; anchorId?: string}) {
              return {
                title: label || 'Untitled link',
                subtitle: anchorId ? `#${anchorId}` : 'No anchor yet',
              }
            },
          },
        },
      ],
      validation: (Rule) => Rule.max(6),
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
