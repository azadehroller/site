import {defineArrayMember, defineField, defineType} from 'sanity'
import {ImagesIcon} from '@sanity/icons/Images'
import {
  HEADING_LEVELS,
  IMAGE_CARD_COLUMNS,
  LANDING_BLOCK_LIMITS as LIMITS,
  MONTHLY_FEATURES_LOOKS,
  ROLLUP_BAND_BACKGROUNDS,
  ROLLUP_BAND_BUTTON_COLOURS,
  STORY_STATS_BACKGROUNDS,
} from '../../../../astro-app/src/components/landing/options'
import {
  BOOKING_SCHEDULER_REGION_OPTIONS,
  isCalendlyBookingUrl,
} from '../../../../astro-app/src/components/bookingForm/options'
import {toSanityList} from '../../../../astro-app/src/components/standaloneTwoColumn/options'
import {LINK_PATTERN, blockImageField, blockLinkField, sectionSpaceFields} from './blockFields'
import {standaloneTwoColumnBodyMember} from './standaloneTwoColumnBlock'

/**
 * Blocks only general pages can use: the yearly roll-ups (/2023-rollup,
 * /2024-rollup, /2025-roll-up-year-in-review) and /loyalty-matters. Do not add
 * them to other document types.
 */

const eyebrowField = defineField({
  name: 'eyebrow',
  title: 'Eyebrow',
  type: 'string',
  description: 'Optional small label above the heading. Type it in capitals if it should show in capitals.',
  validation: (Rule) => Rule.max(LIMITS.eyebrowMax),
})

const headingField = defineField({
  name: 'heading',
  title: 'Heading',
  type: 'string',
  validation: (Rule) => Rule.required().max(LIMITS.headingMax),
})

const bodyField = defineField({
  name: 'body',
  title: 'Text',
  type: 'array',
  of: [standaloneTwoColumnBodyMember({headings: false})],
})

const radio = (options: readonly {title: string; value: string}[]) => ({
  list: toSanityList(options),
  layout: 'radio' as const,
})

const preview = (subtitle: string, titleField = 'heading') => ({
  select: {title: titleField},
  prepare: ({title}: {title?: string}) => ({title: title || subtitle, subtitle}),
})

export const rollupHeroBlock = defineType({
  name: 'rollupHeroBlock',
  title: 'Roll-up Hero',
  type: 'object',
  icon: ImagesIcon,
  description: 'The picture at the top of a year-in-review page.',
  fields: [
    defineField({
      name: 'strip',
      title: 'Blue to red strip above the picture',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'cropped',
      title: 'Fixed height',
      type: 'boolean',
      description:
        'Crops the sides of the picture instead of scaling it, and leaves white space below. For pictures with the text in the middle.',
      initialValue: false,
    }),
    blockImageField({
      name: 'image',
      title: 'Picture',
      description: 'Edge to edge, or in the page width when there is a background picture.',
      altHelp: 'Say what the picture reads, e.g. "ROLLER 2024 year in review".',
      altRequired: true,
    }),
    blockImageField({
      name: 'mobileImage',
      title: 'Picture on phones',
      description: 'Optional. Replaces the picture on small screens.',
      altHelp: 'Not needed: the alt text of the main picture is used.',
    }),
    blockImageField({
      name: 'backgroundImage',
      title: 'Background picture',
      description: 'Optional. Fills the section behind the picture.',
      altHelp: 'Not needed: decoration.',
    }),
  ],
  preview: {
    select: {title: 'image.alt', media: 'image'},
    prepare: ({title, media}) => ({title: title || 'Roll-up hero', subtitle: 'Roll-up Hero', media}),
  },
})

export const monthlyFeaturesBlock = defineType({
  name: 'monthlyFeaturesBlock',
  title: 'Monthly Features',
  type: 'object',
  description: 'A row of cards with the features released each month.',
  fields: [
    headingField,
    defineField({
      name: 'headingLevel',
      title: 'Heading level',
      type: 'string',
      description: 'Use H1 when this is the first heading on the page.',
      options: radio(HEADING_LEVELS),
      initialValue: 'h1',
    }),
    bodyField,
    defineField({
      name: 'look',
      title: 'Look',
      type: 'string',
      options: radio(MONTHLY_FEATURES_LOOKS),
      initialValue: 'gradient',
    }),
    defineField({
      name: 'items',
      title: 'Features',
      type: 'array',
      validation: (Rule) => Rule.required().min(LIMITS.features.min).max(LIMITS.features.max),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'monthlyFeature',
          fields: [
            defineField({name: 'month', title: 'Month', type: 'string', validation: (Rule) => Rule.required().max(20)}),
            defineField({name: 'title', title: 'Feature', type: 'string', validation: (Rule) => Rule.required().max(60)}),
            blockImageField({
              name: 'icon',
              title: 'Icon',
              description: 'Square, shown at 32 pixels.',
              altHelp: 'Not needed: decoration.',
            }),
            defineField({
              name: 'href',
              title: 'Link',
              type: 'string',
              description: 'The help centre article. Opens in a new tab.',
              validation: (Rule) =>
                Rule.custom((value: string | undefined) =>
                  !value || LINK_PATTERN.test(value) ? true : 'Use a path starting with / or a full URL.',
                ),
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'month', media: 'icon'}},
        }),
      ],
    }),
  ],
  preview: preview('Monthly Features'),
})

export const imageCardsBlock = defineType({
  name: 'imageCardsBlock',
  title: 'Image Cards',
  type: 'object',
  description: 'Finished picture cards in two columns, such as the year in numbers.',
  fields: [
    eyebrowField,
    headingField,
    bodyField,
    defineField({
      name: 'cards',
      title: 'Cards',
      type: 'array',
      description: 'On phones the cards stack in this order.',
      validation: (Rule) => Rule.required().min(LIMITS.imageCards.min).max(LIMITS.imageCards.max),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'imageCard',
          fields: [
            defineField({
              name: 'column',
              title: 'Column',
              type: 'string',
              options: {...radio(IMAGE_CARD_COLUMNS), direction: 'horizontal'},
              initialValue: 'left',
            }),
            blockImageField({
              name: 'image',
              title: 'Picture',
              altHelp: 'Write out the words and figures in the picture.',
              altRequired: true,
            }),
            blockImageField({
              name: 'mobileImage',
              title: 'Picture on phones',
              description: 'Optional.',
              altHelp: 'Not needed: the alt text of the main picture is used.',
            }),
          ],
          preview: {select: {title: 'image.alt', subtitle: 'column', media: 'image'}},
        }),
      ],
    }),
    defineField({
      name: 'confetti',
      title: 'Confetti',
      type: 'boolean',
      description: 'A short burst when the heading comes into view. Not shown to visitors who ask for less motion.',
      initialValue: false,
    }),
    ...sectionSpaceFields(),
  ],
  preview: preview('Image Cards'),
})

export const storyStatsBlock = defineType({
  name: 'storyStatsBlock',
  title: 'Story Stats',
  type: 'object',
  description: 'One figure for each customer story, with a link to the story.',
  fields: [
    eyebrowField,
    headingField,
    bodyField,
    defineField({
      name: 'items',
      title: 'Stats',
      type: 'array',
      validation: (Rule) => Rule.required().min(LIMITS.storyStats.min).max(LIMITS.storyStats.max),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'storyStat',
          fields: [
            defineField({name: 'brand', title: 'Venue', type: 'string', validation: (Rule) => Rule.max(50)}),
            defineField({
              name: 'number',
              title: 'Figure',
              type: 'string',
              description: 'As it should read, e.g. "92%" or "$2M".',
              validation: (Rule) => Rule.required().max(10),
            }),
            defineField({
              name: 'link',
              title: 'Label and link',
              type: 'object',
              fields: [
                defineField({
                  name: 'label',
                  title: 'Label',
                  type: 'text',
                  rows: 2,
                  description: 'What the figure measures. Line breaks are kept.',
                  validation: (Rule) => Rule.required().max(100),
                }),
                defineField({
                  name: 'href',
                  title: 'Link',
                  type: 'string',
                  description: 'The story, e.g. /blog/thrillz.',
                  validation: (Rule) =>
                    Rule.required().custom((value: string | undefined) =>
                      !value || LINK_PATTERN.test(value) ? true : 'Use a path starting with / or a full URL.',
                    ),
                }),
                defineField({name: 'openInNewTab', title: 'Open in new tab', type: 'boolean', initialValue: false}),
              ],
            }),
          ],
          preview: {select: {title: 'number', subtitle: 'brand'}},
        }),
      ],
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      options: radio(STORY_STATS_BACKGROUNDS),
      initialValue: 'lightBlue',
    }),
    ...sectionSpaceFields(),
  ],
  preview: preview('Story Stats'),
})

export const rollupBandBlock = defineType({
  name: 'rollupBandBlock',
  title: 'Roll-up Band',
  type: 'object',
  description: 'Heading and text on a colour or a picture, with award badges or a button beside them.',
  fields: [
    eyebrowField,
    headingField,
    bodyField,
    defineField({
      name: 'badges',
      title: 'Award badges',
      type: 'array',
      validation: (Rule) => Rule.max(LIMITS.badges),
      of: [
        defineArrayMember({
          type: 'image',
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt text',
              type: 'string',
              description: 'The name of the award.',
              validation: (Rule) => Rule.required(),
            }),
          ],
        }),
      ],
    }),
    blockLinkField({name: 'button', title: 'Button'}),
    defineField({
      name: 'buttonColour',
      title: 'Button colour',
      type: 'string',
      options: radio(ROLLUP_BAND_BUTTON_COLOURS),
      initialValue: 'red',
    }),
    defineField({
      name: 'centred',
      title: 'Centred',
      type: 'boolean',
      description: 'Centres the text from tablet up, with the badges under it at logo size. Phones stay left aligned.',
      initialValue: false,
    }),
    defineField({
      name: 'buttonBelow',
      title: 'Button under the text',
      type: 'boolean',
      description: 'Off: beside the text. The text then takes half the width, for a picture with art on the right.',
      initialValue: false,
    }),
    defineField({
      name: 'background',
      title: 'Background colour',
      type: 'string',
      options: radio(ROLLUP_BAND_BACKGROUNDS),
      initialValue: 'lightBlue',
    }),
    blockImageField({
      name: 'backgroundImage',
      title: 'Background picture',
      description: 'Optional. Covers the background colour.',
      altHelp: 'Not needed: decoration.',
    }),
    defineField({
      name: 'hideBackgroundImageOnPhones',
      title: 'No background picture on phones',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'phoneHeading',
      title: 'Heading on phones',
      type: 'string',
      description: 'Only if it differs from the heading above.',
      validation: (Rule) => Rule.max(LIMITS.headingMax),
    }),
    blockLinkField({
      name: 'phoneButton',
      title: 'Button on phones',
      description: 'Only if it differs from the button above.',
    }),
  ],
  preview: preview('Roll-up Band'),
})

export const bookingCalendarBlock = defineType({
  name: 'bookingCalendarBlock',
  title: 'Booking Calendar',
  type: 'object',
  description: 'Page title and text beside an open Calendly calendar, without a form first.',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Shown as the H1 of the page.',
      validation: (Rule) => Rule.required().max(LIMITS.headingMax),
    }),
    bodyField,
    defineField({
      name: 'calendarHeading',
      title: 'Heading above the calendar',
      type: 'string',
      validation: (Rule) => Rule.max(LIMITS.headingMax),
    }),
    defineField({
      name: 'calendar',
      title: 'Calendars',
      type: 'object',
      description: "The visitor's country picks the calendar.",
      fields: [
        defineField({
          name: 'regions',
          title: 'Calendar for each region',
          type: 'array',
          validation: (Rule) =>
            Rule.required()
              .min(1)
              .custom((items: {region?: string}[] | undefined) => {
                const regions = (items ?? []).map((item) => item.region).filter(Boolean)
                return new Set(regions).size === regions.length ? true : 'Use each region once.'
              }),
          of: [
            defineArrayMember({
              type: 'object',
              name: 'calendarRegion',
              fields: [
                defineField({
                  name: 'region',
                  title: 'Region',
                  type: 'string',
                  options: {list: [...BOOKING_SCHEDULER_REGION_OPTIONS], layout: 'dropdown'},
                  validation: (Rule) => Rule.required(),
                }),
                defineField({
                  name: 'bookingUrl',
                  title: 'Calendly link',
                  type: 'url',
                  validation: (Rule) =>
                    Rule.required()
                      .uri({scheme: ['https']})
                      .custom((value) =>
                        value === undefined || isCalendlyBookingUrl(value)
                          ? true
                          : 'Use a full https://calendly.com/… booking link.',
                      ),
                }),
              ],
              preview: {select: {title: 'region', subtitle: 'bookingUrl'}},
            }),
          ],
        }),
        defineField({
          name: 'defaultRegion',
          title: 'Region when the country is not known',
          type: 'string',
          options: {list: [...BOOKING_SCHEDULER_REGION_OPTIONS], layout: 'dropdown'},
          initialValue: 'AMER',
        }),
      ],
    }),
  ],
  preview: preview('Booking Calendar'),
})
