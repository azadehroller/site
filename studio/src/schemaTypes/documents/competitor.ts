import {defineField, defineType} from 'sanity'
import {seoFields, seoGroup} from '../objects/seoFields'
import {rendersStandaloneTwoColumnH1} from '../objects/standaloneTwoColumnBlock'
import {rendersStandaloneOneColumnH1} from '../objects/standaloneOneColumnBlock'
import {headerThemeField} from '../objects/headerThemeField'

/**
 * Competitor document type - For competitor comparison pages
 */

export default defineType({
  name: 'competitor',
  title: 'Competitor',
  type: 'document',
  icon: () => '⚔️',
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
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      validation: (Rule) => Rule.required(),
      options: {
        source: 'title',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      group: 'content',
      rows: 3,
    }),
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      group: 'content',
      description: 'Add and arrange sections for this competitor comparison',
      validation: (Rule) =>
        Rule.custom((sections) => {
          if (!Array.isArray(sections) || sections.length === 0) return true
          // Only blocks that really render an <h1> count (no column-loop layouts, no empty headings).
          const h1Count = sections.filter(
            (section) => rendersStandaloneTwoColumnH1(section) || rendersStandaloneOneColumnH1(section),
          ).length
          if (h1Count === 0) {
            return 'No Standalone Two Column or One Column Block shows an H1 heading. Give the hero heading text and set its heading level to H1 (one H1 per page). Column loop layouts never show the main heading.'
          }
          if (h1Count > 1) {
            return `There are ${h1Count} H1 headings. Keep H1 for the hero only and set the others to H2.`
          }
          return true
        }).warning(),
      of: [
        {
          type: 'standaloneTwoColumnBlock',
        },
        {
          type: 'standaloneOneColumnBlock',
        },
        {
          type: 'logoCarousel',
        },
        {
          type: 'benefitListBlock',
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
        title: title || 'Untitled Competitor',
        subtitle: slug ? `/competitor/${slug}` : 'No slug yet',
      }
    },
  },
})
