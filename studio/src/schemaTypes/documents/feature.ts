import {defineField, defineType} from 'sanity'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {seoFields, seoGroup} from '../objects/seoFields'
import {rendersStandaloneTwoColumnH1} from '../objects/standaloneTwoColumnBlock'
import {rendersStandaloneOneColumnH1} from '../objects/standaloneOneColumnBlock'
import {headerThemeField} from '../objects/headerThemeField'

/**
 * Feature document type - For product features pages
 */

export default defineType({
  name: 'feature',
  title: 'Feature',
  type: 'document',
  icon: () => '✨',
  orderings: [
    {
      title: 'Templates First',
      name: 'templatesFirst',
      by: [
        // Sort by isTemplate descending: true values first (templates at top)
        // This works within each group (published vs drafts)
        {field: 'isTemplate', direction: 'desc'},
        // Then by orderRank for drag-and-drop ordering
        {field: 'orderRank', direction: 'asc'},
        // Finally by title for consistent ordering
        {field: 'title', direction: 'asc'},
      ],
    },
    orderRankOrdering,
  ],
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
    // Order rank for drag-and-drop ordering
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    orderRankField({type: 'feature', newItemPosition: 'before'}) as any,
    defineField({
      name: 'isTemplate',
      title: 'Is Template',
      type: 'boolean',
      description: 'Mark this feature page as a template. Templates will appear at the top of the features list.',
      initialValue: false,
      group: 'settings',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      group: 'content',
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
          type: 'comparisonListBlock',
        },
        {
          type: 'legalNoticeBlock',
        },
        {
          type: 'globalStatsBlock',
        },
        {
          type: 'logoCarousel',
        },
        {
          type: 'featureIndustrySelectorBlock',
        },
        {
          type: 'featureSliderBlock',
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
      isTemplate: 'isTemplate',
    },
    prepare({title, slug, isTemplate}) {
      return {
        title: isTemplate ? `📋 ${title || 'Untitled Feature'} (Template)` : title || 'Untitled Feature',
        subtitle: `/features/${slug}`,
      }
    },
  },
})
