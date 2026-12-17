import {defineField, defineType} from 'sanity'
import {seoFields, seoGroup} from '../objects/seoFields'
import {rendersBookingFormH1} from '../objects/bookingFormBlock'
import {rendersStandaloneTwoColumnH1} from '../objects/standaloneTwoColumnBlock'
import {rendersStandaloneOneColumnH1} from '../objects/standaloneOneColumnBlock'

const LEGACY_COLUMNS = ['column1', 'column2', 'column3', 'column4'] as const

/**
 * Count of H1 headings inside an old Columns section (Heading Composition or
 * Rotating Text set to H1, with a title). Old sections stay on this page until
 * the rebuild replaces them, so the H1 check has to see them.
 */
function legacyColumnsH1Count(item: unknown): number {
  if (!item || typeof item !== 'object') return 0
  const block = item as Record<string, unknown>
  if (block._type !== 'columnsBlock') return 0
  return LEGACY_COLUMNS.reduce((count, column) => {
    const content = block[column]
    if (!Array.isArray(content)) return count
    return (
      count +
      content.filter((entry) => {
        if (!entry || typeof entry !== 'object') return false
        const e = entry as {_type?: string; headingType?: string; title?: unknown}
        return (
          (e._type === 'headingComposition' || e._type === 'rotatingTextBlock') &&
          e.headingType === 'h1' &&
          typeof e.title === 'string' &&
          e.title.trim().length > 0
        )
      }).length
    )
  }, 0)
}

/**
 * Get Started Page schema - Singleton document for the Get Started page
 * Part of the Singles collection
 */

export default defineType({
  name: 'getStartedPage',
  title: 'Get Started Page',
  type: 'document',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'settings', title: 'Settings'},
    seoGroup,
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required(),
      initialValue: 'Get Started',
    }),
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      group: 'content',
      description:
        'Add and arrange sections for the Get Started page. The hero is a Booking Form block, first in the list (its heading is the page H1).',
      validation: (Rule) =>
        Rule.custom((sections) => {
          if (!Array.isArray(sections) || sections.length === 0) return true
          const bookingForms = sections.filter(
            (section) => (section as {_type?: string})?._type === 'bookingFormBlock',
          ).length
          if (bookingForms > 1) {
            return `There are ${bookingForms} Booking Form blocks. Keep one: each shows an H1 and they share the same anchor (#book-a-demo).`
          }
          if (bookingForms === 1 && (sections[0] as {_type?: string})?._type !== 'bookingFormBlock') {
            return 'Put the Booking Form block first: it is the hero and holds the page H1.'
          }
          // Booking Form headings are always H1; Standalone Two Column Blocks
          // and old Columns sections count when set to H1.
          const h1Count = sections.reduce<number>(
            (count, section) =>
              count +
              (rendersBookingFormH1(section) ||
              rendersStandaloneTwoColumnH1(section) ||
              rendersStandaloneOneColumnH1(section)
                ? 1
                : 0) +
              legacyColumnsH1Count(section),
            0,
          )
          if (h1Count === 0) {
            return 'No section shows an H1 heading. Add a Booking Form block with a heading as the first section.'
          }
          if (h1Count > 1) {
            return `There are ${h1Count} H1 headings. Keep one (the Booking Form heading) and set the others to H2.`
          }
          return true
        }).warning(),
      of: [
        {
          type: 'columnsBlock',
        },
        {
          type: 'standaloneTwoColumnBlock',
        },
        {
          type: 'standaloneOneColumnBlock',
        },
        {
          type: 'faqBlock',
        },
        {
          type: 'ctaBandBlock',
        },
        {
          type: 'cardGridBlock',
        },
        {
          type: 'globalStatsBlock',
        },
        {
          type: 'divider',
        },
        {
          type: 'bookingFormBlock',
        },
        {
          type: 'trustedByBlock',
        },
        {
          type: 'statsRowBlock',
        },
        // The shared global carousel, placed as its own section (live S4).
        {
          type: 'testimonialCarouselReference',
        },
      ],
    }),
    // Settings
    defineField({
      name: 'headerTheme',
      title: 'Header Theme',
      type: 'string',
      group: 'settings',
      description: 'Set the header theme for this page. This affects the header appearance.',
      options: {
        list: [
          {title: 'Dark', value: 'dark'},
          {title: 'Light', value: 'light'},
          {title: 'Industry Report', value: 'industry_report'},
        ],
        layout: 'radio',
      },
      initialValue: 'light',
    }),
    defineField({
      name: 'announcementBar',
      title: 'Announcement Bar',
      type: 'announcementBarSettings',
      group: 'settings',
    }),
    // SEO
    ...seoFields,
  ],
  preview: {
    prepare() {
      return {
        title: '🚀 Get Started',
      }
    },
  },
})
