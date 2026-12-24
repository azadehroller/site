import {defineArrayMember, defineField, defineType} from 'sanity'
import {CalendarIcon} from '@sanity/icons/Calendar'
import {
  EVENTS_LIST_DEFAULTS,
  EVENTS_LIST_LIMITS,
  EVENTS_LIST_REGIONS,
  toSanityList,
} from '../../../../astro-app/src/components/eventsList/options'
import {anchorIdField, blockImageField, blockLinkField, sectionSpaceFields} from './blockFields'

/**
 * Events List: dark blue section with a region filter and a list of events.
 * Live: /partners/qubicaamf. Events do not expire by themselves: remove past
 * ones here.
 */
export default defineType({
  name: 'eventsListBlock',
  title: 'Events List',
  type: 'object',
  icon: CalendarIcon,
  fields: [
    blockImageField({
      name: 'image',
      title: 'Logo',
      description: 'Optional, above the heading. White logo on a transparent background.',
      altHelp: 'What the logo shows, e.g. "QubicaAMF and ROLLER".',
      altRequired: true,
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Shown as an H2.',
      validation: (Rule) => Rule.required().max(EVENTS_LIST_LIMITS.headingMax),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 2,
      validation: (Rule) =>
        Rule.max(EVENTS_LIST_LIMITS.textRecommendedMax).warning(
          `Keep it under ${EVENTS_LIST_LIMITS.textRecommendedMax} characters.`,
        ),
    }),
    defineField({
      name: 'events',
      title: 'Events',
      type: 'array',
      description: 'Shown in this order. Past events stay until you remove them.',
      validation: (Rule) => Rule.required().min(EVENTS_LIST_LIMITS.eventsMin).max(EVENTS_LIST_LIMITS.eventsMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'eventsListEvent',
          title: 'Event',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required().max(EVENTS_LIST_LIMITS.titleMax),
            }),
            defineField({
              name: 'date',
              title: 'Date and time',
              type: 'string',
              description: 'As shown, e.g. "Nov 16, 9:00 AM EST". Leave empty for recordings.',
              validation: (Rule) => Rule.max(EVENTS_LIST_LIMITS.dateMax),
            }),
            defineField({
              name: 'region',
              title: 'Region',
              type: 'string',
              description: 'Shown as a tag and used by the filter. Online events show under every region.',
              options: {list: toSanityList(EVENTS_LIST_REGIONS), layout: 'radio', direction: 'horizontal'},
              validation: (Rule) => Rule.required(),
            }),
            blockLinkField({name: 'link', title: 'Link'}),
          ],
          preview: {select: {title: 'title', subtitle: 'date'}},
        }),
      ],
    }),
    defineField({
      name: 'showFilter',
      title: 'Show region filter',
      type: 'boolean',
      initialValue: EVENTS_LIST_DEFAULTS.showFilter,
    }),
    anchorIdField(),
    ...sectionSpaceFields(),
  ],
  preview: {
    select: {heading: 'heading', events: 'events'},
    prepare: ({heading, events}: {heading?: string; events?: unknown[]}) => ({
      title: heading || 'Events List',
      subtitle: `Events list · ${events?.length ?? 0} event${events?.length === 1 ? '' : 's'}`,
      media: CalendarIcon,
    }),
  },
})
