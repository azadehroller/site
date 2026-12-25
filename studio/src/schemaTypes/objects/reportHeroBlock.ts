import {defineArrayMember, defineField, defineType} from 'sanity'
import {PresentationIcon} from '@sanity/icons/Presentation'
import {
  REPORT_HERO_BACKGROUNDS,
  REPORT_HERO_DEFAULTS,
  REPORT_HERO_HEADING_SIZES,
  REPORT_HERO_IMAGE_POSITIONS,
  REPORT_HERO_LIMITS,
  toSanityList,
} from '../../../../astro-app/src/components/reportHero/options'
import {FORM_BUTTON_ALL_STYLES} from '../../../../astro-app/src/components/webinar/options'
import {afterSubmitField, reportEyebrowColorField, reportH1Field} from './reportFields'
import {standaloneTwoColumnBodyMember} from './standaloneTwoColumnBlock'
import {formButtonField, imageWithAltField} from './webinarFields'

/** Only this background has the card row. */
const showsCards = (parent: unknown) =>
  (parent as {background?: string} | undefined)?.background === 'cardsGlow'

/** Report Hero: the centred intro at the top of the long report pages. */
export default defineType({
  name: 'reportHeroBlock',
  title: 'Report Hero',
  type: 'object',
  icon: PresentationIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      group: 'content',
      description: 'Optional short line above the heading, shown in capitals.',
      validation: (Rule) => Rule.max(REPORT_HERO_LIMITS.eyebrowMax),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Text',
      type: 'array',
      group: 'content',
      of: [standaloneTwoColumnBodyMember({headings: false})],
    }),
    formButtonField({
      group: 'content',
      styles: FORM_BUTTON_ALL_STYLES,
      afterSubmit: afterSubmitField({hidden: ({parent}) => parent?.action === 'link'}),
    }),
    imageWithAltField({
      name: 'image',
      title: 'Picture under the button',
      group: 'content',
    }),
    defineField({
      name: 'cards',
      title: 'Moving picture cards',
      type: 'array',
      group: 'content',
      description: `Optional row of portrait pictures (304 × 340) that slides by itself, ${REPORT_HERO_LIMITS.cardsMin} to ${REPORT_HERO_LIMITS.cardsMax} pictures. It stands still for visitors who ask for less motion.`,
      of: [
        defineArrayMember({
          type: 'image',
          name: 'card',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt text',
              type: 'string',
              description: 'Describe the picture for people who cannot see it.',
            }),
          ],
        }),
      ],
      hidden: ({parent}) => !showsCards(parent),
      // Everything is checked here, so hidden cards never block publishing.
      validation: (Rule) =>
        Rule.custom((value, context) => {
          if (!showsCards(context.parent) || !Array.isArray(value) || value.length === 0) return true
          const {cardsMin, cardsMax} = REPORT_HERO_LIMITS
          if (value.length < cardsMin) return `Add at least ${cardsMin} pictures, or none`
          if (value.length > cardsMax) return `Use ${cardsMax} pictures or fewer`
          const errors = (value as {_key: string; alt?: string}[])
            .filter((card) => !card.alt?.trim())
            .map((card) => ({message: 'Add the alt text', path: [{_key: card._key}, 'alt']}))
          return errors.length > 0 ? errors : true
        }),
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      description: 'White has dark text, the others white text.',
      options: {list: toSanityList(REPORT_HERO_BACKGROUNDS), layout: 'radio'},
      initialValue: REPORT_HERO_DEFAULTS.background,
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Background picture',
      type: 'image',
      group: 'layout',
      description:
        'Optional and decorative. Shown with White (whole picture) and Dark blue (fills the hero).',
      options: {hotspot: true},
      hidden: ({parent}) => !['white', 'darkBlue'].includes(parent?.background),
    }),
    defineField({
      name: 'headingSize',
      title: 'Heading size',
      type: 'string',
      group: 'layout',
      options: {list: toSanityList(REPORT_HERO_HEADING_SIZES), layout: 'radio'},
      initialValue: REPORT_HERO_DEFAULTS.headingSize,
    }),
    reportEyebrowColorField(),
    reportH1Field({initialValue: REPORT_HERO_DEFAULTS.h1}),
    defineField({
      name: 'imagePosition',
      title: 'Bottom of the picture',
      type: 'string',
      group: 'layout',
      options: {list: toSanityList(REPORT_HERO_IMAGE_POSITIONS), layout: 'radio'},
      initialValue: REPORT_HERO_DEFAULTS.imagePosition,
      hidden: ({parent}) => !parent?.image?.asset,
    }),
  ],
  preview: {
    select: {title: 'heading', eyebrow: 'eyebrow', media: 'image'},
    prepare: ({title, eyebrow, media}) => ({
      title: title || 'Report Hero',
      subtitle: ['Report hero', eyebrow].filter(Boolean).join(' · '),
      media: media || PresentationIcon,
    }),
  },
})
