import {defineArrayMember, defineField, defineType} from 'sanity'
import {ChartUpwardIcon} from '@sanity/icons/ChartUpward'
import {METRIC_CARDS_LIMITS} from '../../../../astro-app/src/components/metricCards/options'
import {anchorIdField, blockImageField, blockLinkField, sectionSpaceFields} from './blockFields'

/**
 * Metric Cards: two or three photo cards, each with a customer logo, a
 * headline figure and a link to the story. Live: /partners/qubicaamf.
 */
export default defineType({
  name: 'metricCardsBlock',
  title: 'Metric Cards',
  type: 'object',
  icon: ChartUpwardIcon,
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Shown as an H2.',
      validation: (Rule) => Rule.required().max(METRIC_CARDS_LIMITS.headingMax),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 2,
      validation: (Rule) =>
        Rule.max(METRIC_CARDS_LIMITS.textRecommendedMax).warning(
          `Keep it under ${METRIC_CARDS_LIMITS.textRecommendedMax} characters.`,
        ),
    }),
    defineField({
      name: 'cards',
      title: 'Cards',
      type: 'array',
      validation: (Rule) => Rule.required().min(METRIC_CARDS_LIMITS.cardsMin).max(METRIC_CARDS_LIMITS.cardsMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'metricCardsCard',
          title: 'Card',
          fields: [
            defineField({
              name: 'image',
              title: 'Photo',
              type: 'image',
              description: 'Fills the card behind the text (decorative). 832 x 960 or larger, portrait.',
              options: {hotspot: true},
            }),
            blockImageField({
              name: 'logo',
              title: 'Customer logo',
              description: 'White logo on a transparent background (SVG or PNG), shown 32px high.',
              altHelp: 'The customer name, e.g. "Lumos".',
              altRequired: true,
            }),
            defineField({
              name: 'figure',
              title: 'Figure',
              type: 'string',
              description: 'As shown, e.g. "+64%".',
              validation: (Rule) => Rule.required().max(METRIC_CARDS_LIMITS.figureMax),
            }),
            defineField({
              name: 'result',
              title: 'Result',
              type: 'string',
              description: 'What the figure means, in bold.',
              validation: (Rule) => Rule.required().max(METRIC_CARDS_LIMITS.resultMax),
            }),
            defineField({
              name: 'detail',
              title: 'Detail',
              type: 'string',
              validation: (Rule) => Rule.max(METRIC_CARDS_LIMITS.detailMax),
            }),
            blockLinkField({name: 'link', title: 'Button'}),
          ],
          preview: {select: {title: 'figure', subtitle: 'result', media: 'image'}},
        }),
      ],
    }),
    anchorIdField(),
    ...sectionSpaceFields(),
  ],
  preview: {
    select: {heading: 'heading'},
    prepare: ({heading}: {heading?: string}) => ({
      title: heading || 'Metric Cards',
      subtitle: 'Metric cards',
      media: ChartUpwardIcon,
    }),
  },
})
