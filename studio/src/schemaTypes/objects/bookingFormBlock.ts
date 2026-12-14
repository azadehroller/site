import {defineType, defineField, defineArrayMember} from 'sanity'
import {CalendarIcon} from '@sanity/icons/Calendar'
import {
  BOOKING_FORM_ANCHOR_PATTERN,
  BOOKING_FORM_DEFAULTS,
  BOOKING_FORM_LIMITS,
} from '../../../../astro-app/src/components/bookingForm/options'

/**
 * True when this array item is a Booking Form Block that renders its <h1>
 * (the heading is always an H1 when it has text). Used by page-level H1 checks.
 */
export function rendersBookingFormH1(item: unknown): boolean {
  if (!item || typeof item !== 'object') return false
  const block = item as {_type?: string; heading?: unknown}
  return (
    block._type === 'bookingFormBlock' &&
    typeof block.heading === 'string' &&
    block.heading.trim().length > 0
  )
}

/**
 * Booking Form Block: the Get Started hero. H1 and rich copy on the left, a
 * HubSpot form (from the global forms library) on the right. One fixed look,
 * copied from the live page, so there are no styling fields.
 *
 * The region-based scheduler shown after a submission is added in a later
 * batch; until then the form's own HubSpot success message shows.
 */
export default defineType({
  name: 'bookingFormBlock',
  title: 'Booking Form',
  type: 'object',
  icon: CalendarIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'form', title: 'Form'},
    {name: 'settings', title: 'Settings'},
  ],
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      description: 'The page H1. Use this block once per page, as the first section.',
      validation: (Rule) => Rule.required().max(BOOKING_FORM_LIMITS.headingMax),
    }),
    defineField({
      name: 'body',
      title: 'Text',
      type: 'array',
      group: 'content',
      description:
        'Paragraphs next to the form. Use Bold for the short lead-ins and Shift+Enter for a line break inside a paragraph (e.g. the sales phone numbers).',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{title: 'Normal', value: 'normal'}],
          lists: [],
          marks: {
            decorators: [{title: 'Bold', value: 'strong'}],
            annotations: [],
          },
        }),
      ],
    }),
    defineField({
      name: 'form',
      title: 'HubSpot form',
      type: 'reference',
      group: 'form',
      to: [{type: 'hubspotForm'}],
      description:
        'Pick the form from the HubSpot forms library. Its fields, button text and thank-you message are set in HubSpot. It only shows on the live site (and local development); staging and previews show a placeholder.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'anchorId',
      title: 'Anchor ID',
      type: 'string',
      group: 'settings',
      description: `Lets buttons jump to this section with "#${BOOKING_FORM_DEFAULTS.anchorId}". Lowercase letters, numbers and hyphens only.`,
      initialValue: BOOKING_FORM_DEFAULTS.anchorId,
      validation: (Rule) =>
        Rule.max(BOOKING_FORM_LIMITS.anchorIdMax).custom((value) => {
          if (value === undefined || value === '') return true
          return BOOKING_FORM_ANCHOR_PATTERN.test(value)
            ? true
            : 'Use lowercase letters, numbers and single hyphens, starting with a letter (e.g. book-a-demo).'
        }),
    }),
  ],
  preview: {
    select: {heading: 'heading', formName: 'form.name'},
    prepare({heading, formName}) {
      return {
        title: heading || 'Booking Form',
        subtitle: `Booking form · ${formName || 'No form selected'}`,
        media: CalendarIcon,
      }
    },
  },
})
