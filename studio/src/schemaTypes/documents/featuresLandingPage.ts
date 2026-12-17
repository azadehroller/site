import {defineField, defineType} from 'sanity'
import {seoFields, seoGroup} from '../objects/seoFields'
import {rendersStandaloneTwoColumnH1} from '../objects/standaloneTwoColumnBlock'
import {rendersStandaloneOneColumnH1} from '../objects/standaloneOneColumnBlock'

/**
 * Features Landing Page schema - Singleton document for the features index
 */

export default defineType({
  name: 'featuresLandingPage',
  title: 'Features Landing',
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
      validation: (Rule) => Rule.required(),
      initialValue: 'Features',
      group: 'content',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'A short description for the features landing page',
      group: 'content',
    }),
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      description: 'Add and arrange sections for the features landing page',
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
        }).error(),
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
          type: 'featureCategoriesBlock',
        },
        {
          type: 'globalStatsBlock',
        },
        {
          type: 'reviewBadges',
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
        title: '✨ Features Landing',
      }
    },
  },
})
