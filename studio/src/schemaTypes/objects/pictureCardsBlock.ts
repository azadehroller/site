import {defineArrayMember, defineField, defineType, type PreviewValue} from 'sanity'
import {ImagesIcon} from '@sanity/icons/Images'
import {
  PICTURE_CARDS_DEFAULTS,
  PICTURE_CARDS_HEADING_LEVELS,
  PICTURE_CARDS_HEADING_SIZES,
  PICTURE_CARDS_LIMITS,
  PICTURE_CARDS_STYLES,
  toSanityList,
} from '../../../../astro-app/src/components/pictureCards/options'
import {anchorIdField, blockImageField, blockLinkField, sectionSpaceFields} from './blockFields'

/**
 * Picture Cards: large cards, two per row, with a wide picture on top. Live:
 * /partner-program (offer) and /partners/qubicaamf "How the solution works"
 * (feature). For three small cards per row use Card Grid, style "Image card".
 */
export default defineType({
  name: 'pictureCardsBlock',
  title: 'Picture Cards',
  type: 'object',
  icon: ImagesIcon,
  fields: [
    defineField({
      name: 'style',
      title: 'Style',
      type: 'string',
      description: 'Offer: bold title, a red button and a text link. Feature: product pictures under a centred heading.',
      options: {list: toSanityList(PICTURE_CARDS_STYLES), layout: 'radio'},
      initialValue: PICTURE_CARDS_DEFAULTS.style,
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Optional, shown as an H2.',
      validation: (Rule) => Rule.max(PICTURE_CARDS_LIMITS.headingMax),
    }),
    defineField({
      name: 'headingSize',
      title: 'Heading size',
      type: 'string',
      description: 'Large is for the first section of a page.',
      options: {list: toSanityList(PICTURE_CARDS_HEADING_SIZES), layout: 'radio', direction: 'horizontal'},
      initialValue: PICTURE_CARDS_DEFAULTS.headingSize,
      hidden: ({parent}) => !parent?.heading,
    }),
    defineField({
      name: 'headingLevel',
      title: 'Heading level',
      type: 'string',
      description: 'Choose H1 only when this is the first section and the page has no other H1. It does not change the look.',
      options: {list: toSanityList(PICTURE_CARDS_HEADING_LEVELS), layout: 'radio', direction: 'horizontal'},
      initialValue: PICTURE_CARDS_DEFAULTS.headingLevel,
      hidden: ({parent}) => !parent?.heading,
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 2,
      description: 'Optional, under the heading. Needs a heading.',
      hidden: ({parent}) => !parent?.heading,
      validation: (Rule) =>
        Rule.max(PICTURE_CARDS_LIMITS.textRecommendedMax).warning(
          `Keep it under ${PICTURE_CARDS_LIMITS.textRecommendedMax} characters.`,
        ),
    }),
    blockLinkField({name: 'button', title: 'Button', description: 'Optional blue button above the cards.'}),
    defineField({
      name: 'cards',
      title: 'Cards',
      type: 'array',
      description: 'Two per row, one on phones.',
      validation: (Rule) =>
        Rule.required().min(PICTURE_CARDS_LIMITS.cardsMin).max(PICTURE_CARDS_LIMITS.cardsMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'pictureCardsCard',
          title: 'Card',
          fields: [
            blockImageField({
              name: 'image',
              title: 'Picture',
              description: '1280px wide or more. Offer cards show it at 16:9, feature cards at its own shape.',
              altHelp: 'What the picture shows. Leave empty when it only decorates the card.',
            }),
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required().max(PICTURE_CARDS_LIMITS.titleMax),
            }),
            defineField({
              name: 'text',
              title: 'Text',
              type: 'text',
              rows: 3,
              validation: (Rule) =>
                Rule.max(PICTURE_CARDS_LIMITS.cardTextRecommendedMax).warning(
                  `Keep it under ${PICTURE_CARDS_LIMITS.cardTextRecommendedMax} characters.`,
                ),
            }),
            blockLinkField({name: 'button', title: 'Button', description: 'Offer style only: red button.'}),
            blockLinkField({name: 'link', title: 'Text link', description: 'Offer style only: beside the button.'}),
          ],
          preview: {select: {title: 'title', subtitle: 'text', media: 'image'}},
        }),
      ],
    }),
    anchorIdField(),
    ...sectionSpaceFields(),
  ],
  preview: {
    select: {heading: 'heading', first: 'cards.0.title', second: 'cards.1.title', media: 'cards.0.image'},
    prepare({
      heading,
      first,
      second,
      media,
    }: {
      heading?: string
      first?: string
      second?: string
      media?: PreviewValue['media']
    }) {
      return {
        title: heading || [first, second].filter(Boolean).join(', ') || 'Picture Cards',
        subtitle: 'Picture cards',
        media: media || ImagesIcon,
      }
    },
  },
})
