import {defineArrayMember, defineField, defineType} from 'sanity'
import {CalendarIcon} from '@sanity/icons/Calendar'
import {
  EVENT_AGENDA_DESIGNS,
  EVENT_LIMITS,
  toSanityList,
} from '../../../../astro-app/src/components/event/options'
import {anchorIdField, blockLinkField} from './blockFields'

const isCards = (parent: unknown) => (parent as {design?: string} | undefined)?.design === 'cards'

/** Event Agenda: the programme of an event, day by day. Event pages only. */
export default defineType({
  name: 'eventAgendaBlock',
  title: 'Event Agenda',
  type: 'object',
  icon: CalendarIcon,
  description: 'What happens on each day of the event.',
  fields: [
    defineField({
      name: 'design',
      title: 'Design',
      type: 'string',
      options: {list: toSanityList(EVENT_AGENDA_DESIGNS), layout: 'radio'},
      initialValue: 'accordion',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      description: 'Shown in capitals, e.g. "Agenda".',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Shown as an H2.',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({name: 'intro', title: 'Text', type: 'text', rows: 3}),
    defineField({
      name: 'note',
      title: 'Small print',
      type: 'string',
      description: 'e.g. "*Times subject to change".',
      hidden: ({parent}) => !isCards(parent),
    }),
    defineField({
      name: 'days',
      title: 'Days',
      type: 'array',
      validation: (Rule) => Rule.required().min(1).max(EVENT_LIMITS.daysMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'eventAgendaDay',
          title: 'Day',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              description: 'e.g. "Day 1".',
            }),
            defineField({
              name: 'weekday',
              title: 'Weekday',
              type: 'string',
              description: 'e.g. "Tuesday".',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'date',
              title: 'Date',
              type: 'string',
              description: 'e.g. "November 17". In the accordion a theme may follow: "September 23 - Dive deeper".',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'items',
              title: 'Programme',
              type: 'array',
              validation: (Rule) => Rule.max(EVENT_LIMITS.itemsMax),
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'eventAgendaItem',
                  title: 'Item',
                  fields: [
                    defineField({
                      name: 'time',
                      title: 'Time',
                      type: 'string',
                      description: 'Optional, e.g. "10am-6pm".',
                    }),
                    defineField({
                      name: 'text',
                      title: 'What happens',
                      type: 'text',
                      rows: 2,
                      validation: (Rule) => Rule.required(),
                    }),
                  ],
                  preview: {select: {title: 'text', subtitle: 'time'}},
                }),
              ],
            }),
          ],
          preview: {
            select: {label: 'label', weekday: 'weekday', date: 'date'},
            prepare: ({label, weekday, date}) => ({
              title: [weekday, date].filter(Boolean).join(', ') || 'Day',
              subtitle: label,
            }),
          },
        }),
      ],
    }),
    blockLinkField({
      name: 'button',
      title: 'Button',
      hidden: ({parent}) => isCards(parent),
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Background image',
      type: 'image',
      description: 'Decorative picture on the right, shown on wide screens, e.g. the world map.',
      hidden: ({parent}) => isCards(parent),
    }),
    anchorIdField(),
  ],
  preview: {
    select: {title: 'heading', days: 'days'},
    prepare: ({title, days}: {title?: string; days?: unknown[]}) => ({
      title: title || 'Event Agenda',
      subtitle: `Event agenda, ${days?.length ?? 0} days`,
      media: CalendarIcon,
    }),
  },
})
