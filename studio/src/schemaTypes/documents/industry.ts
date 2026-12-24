import {defineField, defineType} from 'sanity'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {seoFieldsWithRequiredTitle, seoGroup} from '../objects/seoFields'
import {headerThemeField} from '../objects/headerThemeField'

/**
 * Industry document type - For industry-specific pages
 */

export default defineType({
  name: 'industry',
  title: 'Industry',
  type: 'document',
  icon: () => '🏢', // Building/office icon - better for industry pages
  initialValue: {
    isTemplate: false,
    // New pages start empty: editors add the sections they need from the
    // allowed list below (the old seeded legacy Columns hero is not used).
    sections: [],
  },
  orderings: [
    orderRankOrdering,
    {
      title: 'Templates First',
      name: 'templatesFirst',
      by: [
        // Sort by isTemplate descending: true values first (templates at top)
        // This should work regardless of draft/published status
        {field: 'isTemplate', direction: 'desc'},
        // Then by _id to ensure consistent ordering (published vs drafts)
        {field: '_id', direction: 'asc'},
        {field: 'title', direction: 'asc'},
      ],
    },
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
      description: 'One segment ("go-karting"), or industry/product for sub-pages ("family-entertainment-center-software/pos-system"). Lowercase, no leading or trailing slash.',
      validation: (Rule) =>
        Rule.required().custom((slug) =>
          !slug?.current ||
          /^[a-z0-9-]+(\/[a-z0-9-]+)?$/.test(slug.current) ||
          'Use "industry" or "industry/product": lowercase, no leading or trailing slash'),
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
    orderRankField({type: 'industry', newItemPosition: 'before'}) as any,
    defineField({
      name: 'isTemplate',
      title: 'Is Template',
      type: 'boolean',
      description: 'Mark this industry page as a template. Templates will appear at the top of the industries list.',
      initialValue: false,
      group: 'settings',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      group: 'content',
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
          type: 'logoCarousel',
        },
        {
          type: 'reviewBadges',
        },
        {
          type: 'benefitListBlock',
        },
        {
          type: 'guideGroupsBlock',
        },
        {
          type: 'comparisonListBlock',
        },
        {
          type: 'featureIndustrySelectorBlock',
        },
        {
          type: 'featureSliderBlock',
        },
        {
          type: 'testimonialCarouselReference',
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
    // SEO. The title is required before publishing (D3): the H1 is the sales
    // headline, so the title tag carries the keyword.
    ...seoFieldsWithRequiredTitle,
  ],
  preview: {
    select: {
      title: 'title',
      slug: 'slug.current',
      isTemplate: 'isTemplate',
    },
    prepare({title, slug, isTemplate}) {
      return {
        title: isTemplate ? `📋 ${title || 'Untitled Industry'} (Template)` : title || 'Untitled Industry',
        subtitle: `/industries/${slug}`,
      }
    },
  },
})
