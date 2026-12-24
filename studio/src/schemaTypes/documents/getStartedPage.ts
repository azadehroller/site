import {defineField, defineType} from 'sanity'
import {seoFields, seoGroup} from '../objects/seoFields'
import {
  isBookingFormSection,
  rendersBookingFormH1,
  validateSingleBookingForm,
} from '../objects/bookingFormBlock'
import {rendersStandaloneTwoColumnH1} from '../objects/standaloneTwoColumnBlock'
import {rendersStandaloneOneColumnH1} from '../objects/standaloneOneColumnBlock'
import {headerThemeField} from '../objects/headerThemeField'
import {legacyColumnsH1Count} from '../objects/legacyColumnsH1'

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
      validation: (Rule) => [
        Rule.custom(validateSingleBookingForm).error(),
        Rule.custom((sections) => {
          if (!Array.isArray(sections) || sections.length === 0) return true
          // The Section layout (H2) is not the hero, so it may sit anywhere.
          const hasHeroForm = sections.some(
            (section) =>
              (section as {_type?: string})?._type === 'bookingFormBlock' &&
              !isBookingFormSection(section),
          )
          if (hasHeroForm && (sections[0] as {_type?: string})?._type !== 'bookingFormBlock') {
            return 'Put the Booking Form block first: it is the hero and holds the page H1.'
          }
          // Booking Form headings are H1 in the Hero layout; Standalone Two Column Blocks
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
      ],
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
    headerThemeField(),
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
