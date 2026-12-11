import {defineType, defineField} from 'sanity'

/**
 * Event Programme - days and timed items for an event (ADD-11, BLK-25)
 * Live module: events-booth-programming
 *
 * Dates and times are text, as displayed.
 */

const programmeItem = {
  type: 'object',
  name: 'eventProgrammeItem',
  title: 'Programme Item',
  fields: [
    defineField({
      name: 'time',
      title: 'Time',
      type: 'string',
      description: 'Text, as displayed, for example "5:00 PM".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: {
    select: {
      time: 'time',
      title: 'title',
    },
    prepare({time, title}: {time?: string; title?: string}) {
      return {
        title: title || 'Untitled item',
        subtitle: time || '',
      }
    },
  },
}

const programmeDay = {
  type: 'object',
  name: 'eventProgrammeDay',
  title: 'Day',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'For example "Day 1".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'string',
      description: 'Text, as displayed, for example "Monday November 18".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [programmeItem],
      validation: (Rule) => Rule.required().min(1).error('At least one programme item is required'),
    }),
  ],
  preview: {
    select: {
      label: 'label',
      date: 'date',
      items: 'items',
    },
    prepare({label, date, items}: {label?: string; date?: string; items?: unknown[]}) {
      const count = items?.length || 0
      return {
        title: [label, date].filter(Boolean).join(' • ') || 'Untitled day',
        subtitle: `${count} item${count !== 1 ? 's' : ''}`,
      }
    },
  },
}

export default defineType({
  name: 'eventProgramme',
  title: 'Event Programme',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading Section',
      type: 'headingComposition',
      description: 'Optional header with eyebrow, title, and description.',
    }),
    defineField({
      name: 'days',
      title: 'Days',
      type: 'array',
      of: [programmeDay],
      validation: (Rule) => Rule.required().min(1).error('At least one day is required'),
    }),
  ],
  preview: {
    select: {
      headingTitle: 'heading.title',
      days: 'days',
    },
    prepare({headingTitle, days}) {
      const count = days?.length || 0
      return {
        title: headingTitle || 'Event Programme',
        subtitle: `Event Programme • ${count} day${count !== 1 ? 's' : ''}`,
      }
    },
  },
})
