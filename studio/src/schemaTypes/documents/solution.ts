import {defineField, defineType} from 'sanity'
import {seoFields, seoGroup} from '../objects/seoFields'
import {headerThemeField} from '../objects/headerThemeField'
import {rendersBookingFormH1, validateSingleBookingForm} from '../objects/bookingFormBlock'
import {legacyColumnsH1Count} from '../objects/legacyColumnsH1'
import {rendersStandaloneOneColumnH1} from '../objects/standaloneOneColumnBlock'
import {rendersStandaloneTwoColumnH1} from '../objects/standaloneTwoColumnBlock'

/**
 * Solution document type - For solution pages
 */

export default defineType({
  name: 'solution',
  title: 'Solution',
  type: 'document',
  icon: () => '💡',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'settings', title: 'Settings'},
    seoGroup,
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
      group: 'content',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      validation: (Rule) => Rule.required(),
      options: {
        source: 'title',
        maxLength: 96,
      },
      group: 'content',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      group: 'content',
    }),
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      group: 'content',
      validation: (Rule) => [
        Rule.custom(validateSingleBookingForm).error(),
        Rule.custom((sections) => {
          if (!Array.isArray(sections) || sections.length === 0) return true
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
            return 'No section shows an H1 heading. Give the hero heading text and set its heading level to H1.'
          }
          if (h1Count > 1) {
            return `There are ${h1Count} H1 headings. Keep H1 for the hero only: set the others to H2, and the Booking Form layout to Section.`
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
          type: 'statsRowBlock',
        },
        {
          type: 'logoCarousel',
        },
        {
          type: 'reviewBadges',
        },
        {
          type: 'featureSliderBlock',
        },
        {
          type: 'benefitListBlock',
        },
        {
          type: 'bookingFormBlock',
        },
        {
          type: 'planSummaryBlock',
        },
        {
          type: 'featureIndustrySelectorBlock',
        },
        {
          type: 'divider',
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
    select: {
      title: 'title',
      slug: 'slug.current',
    },
    prepare({title, slug}) {
      return {
        title: title || 'Untitled Solution',
        subtitle: `/solutions/${slug}`,
      }
    },
  },
})
