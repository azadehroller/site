import {defineType, defineField, defineArrayMember} from 'sanity'
import {CalendarIcon} from '@sanity/icons/Calendar'
import {
  BOOKING_FORM_ANCHOR_PATTERN,
  BOOKING_FORM_DEFAULTS,
  BOOKING_FORM_LAYOUTS,
  BOOKING_FORM_LIMITS,
  BOOKING_SCHEDULER_COUNTRY_CODES,
  BOOKING_SCHEDULER_DEFAULTS,
  BOOKING_SCHEDULER_LIMITS,
  BOOKING_SCHEDULER_REGION_OPTIONS,
  HUBSPOT_FORM_GUID_PATTERN,
  isCalendlyBookingUrl,
  toSanityList,
} from '../../../../astro-app/src/components/bookingForm/options'

/** "France (FR)" style titles for the country dropdown, from the browser's Intl data. */
const COUNTRY_OPTIONS = (() => {
  let names: Intl.DisplayNames | null = null
  try {
    names = new Intl.DisplayNames(['en'], {type: 'region'})
  } catch {
    names = null
  }
  return BOOKING_SCHEDULER_COUNTRY_CODES.map((code) => ({
    title: `${names?.of(code) ?? code} (${code})`,
    value: code,
  })).sort((a, b) => a.title.localeCompare(b.title))
})()

const regionTitle = (value: unknown) =>
  BOOKING_SCHEDULER_REGION_OPTIONS.find((option) => option.value === value)?.title

const countryTitle = (value: unknown) =>
  COUNTRY_OPTIONS.find((option) => option.value === value)?.title

const CALENDLY_URL_MESSAGE =
  'Use a full https://calendly.com/… booking link (copy it from Calendly: Share → Copy link).'

/** Calendly booking link: required, https, calendly.com only. */
const bookingUrlField = defineField({
  name: 'bookingUrl',
  title: 'Calendly link',
  type: 'url',
  description: 'The Calendly event link, e.g. https://calendly.com/reachouttoroller/roller-meeting',
  validation: (Rule) =>
    Rule.required()
      .uri({scheme: ['https']})
      .custom((value) =>
        value === undefined || isCalendlyBookingUrl(value) ? true : CALENDLY_URL_MESSAGE,
      ),
})

/** Duplicate values of `key` across array items (for "one row each" checks). */
function duplicates(items: unknown, key: string): string[] {
  if (!Array.isArray(items)) return []
  const seen = new Set<string>()
  const dupes = new Set<string>()
  for (const item of items) {
    const value =
      item && typeof item === 'object' ? (item as Record<string, unknown>)[key] : undefined
    if (typeof value !== 'string') continue
    if (seen.has(value)) dupes.add(value)
    seen.add(value)
  }
  return [...dupes]
}

function schedulerEnabled(context: {parent?: unknown}): boolean {
  const parent = context.parent as {enabled?: unknown} | undefined
  return parent?.enabled === true
}

/** The Section layout: a section with an H2 further down a page, not the hero. */
export function isBookingFormSection(block: unknown): boolean {
  return (block as {layout?: unknown} | null | undefined)?.layout === 'section'
}

/**
 * True when this array item is a Booking Form Block that renders its <h1>
 * (the heading is an H1 when it has text, except in the Section layout, where
 * it is an H2). Used by page-level H1 checks.
 */
export function rendersBookingFormH1(item: unknown): boolean {
  if (!item || typeof item !== 'object') return false
  const block = item as {_type?: string; heading?: unknown}
  return (
    block._type === 'bookingFormBlock' &&
    !isBookingFormSection(block) &&
    typeof block.heading === 'string' &&
    block.heading.trim().length > 0
  )
}

/**
 * Booking Form Block: copy on the left, a HubSpot form (from the global forms
 * library) on the right. Two fixed looks, copied from live, so there are no
 * styling fields: Hero (Get Started, H1; the default) and Section (solution
 * pages "Ready to get started?": eyebrow, H2, no scheduler).
 *
 * The optional scheduler shows a Calendly calendar, picked by the visitor's
 * region, after the form is submitted (live /get-started behaviour).
 */
export default defineType({
  name: 'bookingFormBlock',
  title: 'Booking Form',
  type: 'object',
  icon: CalendarIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'form', title: 'Form'},
    {name: 'scheduler', title: 'Scheduler'},
    {name: 'settings', title: 'Settings'},
  ],
  fields: [
    // No initial value: unset is the hero, as every block before this option.
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      group: 'content',
      description:
        'Leave empty for the hero: first on the page, its heading is the page H1. Choose Section further down a page that already has a hero: the heading is an H2 and there is no scheduler.',
      options: {list: toSanityList(BOOKING_FORM_LAYOUTS), layout: 'dropdown'},
    }),
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      group: 'content',
      description:
        'Optional short line above the heading, e.g. "Power up your venue". Shown in capitals. Never a heading.',
      validation: (Rule) => Rule.max(BOOKING_FORM_LIMITS.eyebrowMax),
      hidden: ({parent}) => !isBookingFormSection(parent),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      description:
        'The page H1 in the Hero layout, an H2 in the Section layout. Use this block once per page.',
      validation: (Rule) => Rule.required().max(BOOKING_FORM_LIMITS.headingMax),
    }),
    defineField({
      name: 'body',
      title: 'Text',
      type: 'array',
      group: 'content',
      description:
        'Paragraphs next to the form. Use Bold for the short lead-ins and Shift+Enter for a line break inside a paragraph (e.g. the sales phone numbers). A bullet list suits a few short benefits.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{title: 'Normal', value: 'normal'}],
          lists: [{title: 'Bullet list', value: 'bullet'}],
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
      name: 'scheduler',
      title: 'Scheduler after submit',
      type: 'object',
      group: 'scheduler',
      description:
        'After the form is sent, show a Calendly calendar in its place so the visitor can book a demo straight away. The calendar is picked from the visitor’s country (Americas, Asia Pacific, or Europe, Middle East, Africa and UK). Booked meetings are real: test with care.',
      options: {collapsible: false},
      hidden: ({parent}) => isBookingFormSection(parent),
      fields: [
        defineField({
          name: 'enabled',
          title: 'Show the scheduler',
          type: 'boolean',
          description: 'Off: visitors see the HubSpot thank-you message only.',
          initialValue: false,
        }),
        defineField({
          name: 'regions',
          title: 'Region calendars',
          type: 'array',
          description:
            'One Calendly link per region. The UK uses the EMEA calendar. Countries not covered by a region use the default region.',
          of: [
            defineArrayMember({
              type: 'object',
              name: 'schedulerRegionLink',
              title: 'Region calendar',
              fields: [
                defineField({
                  name: 'region',
                  title: 'Region',
                  type: 'string',
                  options: {list: [...BOOKING_SCHEDULER_REGION_OPTIONS], layout: 'dropdown'},
                  validation: (Rule) => Rule.required(),
                }),
                bookingUrlField,
              ],
              preview: {
                select: {region: 'region', url: 'bookingUrl'},
                prepare({region, url}) {
                  return {
                    title: regionTitle(region) ?? 'Choose a region',
                    subtitle: url || 'No link',
                  }
                },
              },
            }),
          ],
          validation: (Rule) =>
            Rule.max(BOOKING_SCHEDULER_LIMITS.regionsMax).custom((items, context) => {
              const dupes = duplicates(items, 'region')
              if (dupes.length > 0) return `Each region can only appear once (${dupes.join(', ')}).`
              if (schedulerEnabled(context) && (!Array.isArray(items) || items.length === 0)) {
                return 'Add at least one region calendar, or turn the scheduler off.'
              }
              return true
            }),
        }),
        defineField({
          name: 'countryOverrides',
          title: 'Country calendars',
          type: 'array',
          description:
            'Optional. A country listed here gets its own calendar instead of its region’s (live: France and Germany).',
          of: [
            defineArrayMember({
              type: 'object',
              name: 'schedulerCountryLink',
              title: 'Country calendar',
              fields: [
                defineField({
                  name: 'country',
                  title: 'Country',
                  type: 'string',
                  options: {list: COUNTRY_OPTIONS, layout: 'dropdown'},
                  validation: (Rule) => Rule.required(),
                }),
                bookingUrlField,
              ],
              preview: {
                select: {country: 'country', url: 'bookingUrl'},
                prepare({country, url}) {
                  return {
                    title: countryTitle(country) ?? 'Choose a country',
                    subtitle: url || 'No link',
                  }
                },
              },
            }),
          ],
          validation: (Rule) =>
            Rule.max(BOOKING_SCHEDULER_LIMITS.countryOverridesMax).custom((items) => {
              const dupes = duplicates(items, 'country')
              return dupes.length > 0
                ? `Each country can only appear once (${dupes.join(', ')}).`
                : true
            }),
        }),
        defineField({
          name: 'defaultRegion',
          title: 'Default region',
          type: 'string',
          description:
            'Used when the visitor’s country is unknown or not in any region. Live uses Americas.',
          options: {list: [...BOOKING_SCHEDULER_REGION_OPTIONS], layout: 'radio'},
          initialValue: BOOKING_SCHEDULER_DEFAULTS.defaultRegion,
          validation: (Rule) =>
            Rule.custom((value, context) => {
              if (!schedulerEnabled(context)) return true
              if (!value) return 'Choose the default region.'
              const parent = context.parent as {regions?: Array<{region?: string}>} | undefined
              const hasLink = parent?.regions?.some((item) => item?.region === value)
              return hasLink
                ? true
                : 'Add a region calendar for the default region, so every visitor gets a calendar.'
            }),
        }),
        defineField({
          name: 'bookedTagFormId',
          title: '“Calendly booked” HubSpot form ID',
          type: 'string',
          description:
            'When a visitor books, their email is sent to this HubSpot form (same portal as the form above) to tag the contact as Calendly booked. Leave empty to skip tagging. Live: 48a28f64-ceaf-4249-90c7-fbfd7a10aec3.',
          validation: (Rule) =>
            Rule.custom((value) => {
              if (value === undefined || value === '') return true
              return HUBSPOT_FORM_GUID_PATTERN.test(value.trim())
                ? true
                : 'Use the HubSpot form ID, e.g. 48a28f64-ceaf-4249-90c7-fbfd7a10aec3.'
            }),
        }),
      ],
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
    select: {
      heading: 'heading',
      layout: 'layout',
      formName: 'form.name',
      schedulerOn: 'scheduler.enabled',
    },
    prepare({heading, layout, formName, schedulerOn}) {
      const isSection = layout === 'section'
      return {
        title: heading || 'Booking Form',
        subtitle: `Booking form${isSection ? ' section' : ''} · ${formName || 'No form selected'}${schedulerOn && !isSection ? ' · Scheduler on' : ''}`,
        media: CalendarIcon,
      }
    },
  },
})

/**
 * Document rule for a page's sections: at most one Booking Form block, because
 * they all share the #book-a-demo anchor. Use it as an error.
 */
export function validateSingleBookingForm(sections: unknown): true | string {
  if (!Array.isArray(sections)) return true
  const count = sections.filter(
    (section) => (section as {_type?: string})?._type === 'bookingFormBlock',
  ).length
  return count > 1
    ? `There are ${count} Booking Form blocks. Keep one: they share the same anchor (#book-a-demo).`
    : true
}
