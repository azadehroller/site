import {defineArrayMember, defineField, defineType} from 'sanity'
import {UsersIcon} from '@sanity/icons/Users'
import {EVENT_LIMITS} from '../../../../astro-app/src/components/event/options'
import {blockImageField} from './blockFields'

/** Event Partner Cards: moving row of partner logos with a line of text. Event pages only. */
export default defineType({
  name: 'eventPartnerCardsBlock',
  title: 'Event Partner Cards',
  type: 'object',
  icon: UsersIcon,
  description: 'Partners at the event: logo, one line of text and a link. For logos alone, use the Logo Carousel.',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Small, in capitals, e.g. "Come meet our partners". Shown as an H2.',
      validation: (Rule) => Rule.required().max(80),
    }),
    defineField({
      name: 'partners',
      title: 'Partners',
      type: 'array',
      validation: (Rule) => Rule.required().min(EVENT_LIMITS.partnersMin).max(EVENT_LIMITS.partnersMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'eventPartner',
          title: 'Partner',
          fields: [
            blockImageField({
              name: 'logo',
              title: 'Logo',
              description: 'A light version, for the dark background.',
              altHelp: 'The name of the partner.',
              altRequired: true,
            }),
            defineField({
              name: 'text',
              title: 'Text',
              type: 'text',
              rows: 2,
              validation: (Rule) => Rule.required().max(160),
            }),
            defineField({
              name: 'href',
              title: 'Website',
              type: 'url',
              description: 'Opens in a new tab.',
              validation: (Rule) => Rule.uri({scheme: ['https', 'http']}),
            }),
          ],
          preview: {select: {title: 'logo.alt', subtitle: 'text', media: 'logo'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'heading', partners: 'partners'},
    prepare: ({title, partners}: {title?: string; partners?: unknown[]}) => ({
      title: title || 'Event Partner Cards',
      subtitle: `Event partner cards, ${partners?.length ?? 0} partners`,
      media: UsersIcon,
    }),
  },
})
