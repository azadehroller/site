import {defineField, defineType} from 'sanity'
import {seoFields, seoGroup} from '../objects/seoFields'
import {rendersStandaloneTwoColumnH1} from '../objects/standaloneTwoColumnBlock'
import {rendersStandaloneOneColumnH1} from '../objects/standaloneOneColumnBlock'

/**
 * Homepage schema - Singleton document for the homepage
 */

export default defineType({
  name: 'homepage',
  title: 'Homepage',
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
      initialValue: 'Home',
      group: 'content',
    }),
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      description:
        'Add and arrange sections for the homepage. The hero is the first Standalone Two Column Block, with its heading level set to H1.',
      group: 'content',
      validation: (Rule) =>
        Rule.custom((sections) => {
          if (!Array.isArray(sections) || sections.length === 0) return true
          // Only blocks that really render an <h1> count (no column-loop layouts, no empty headings).
          const h1Count = sections.filter(
            (section) => rendersStandaloneTwoColumnH1(section) || rendersStandaloneOneColumnH1(section),
          ).length
          if (h1Count === 0) {
            return 'No Standalone Two Column or One Column Block shows an H1 heading. If the hero uses one of these blocks, give it heading text and set its heading level to H1 (one H1 per page). Column loop layouts never show the main heading.'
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
          type: 'globalStatsBlock',
        },
        {
          type: 'cardsCarousel',
        },
        {
          type: 'logoCarousel',
        },
        {
          type: 'ctaBanner',
        },
        {
          type: 'reviewBadges',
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
    defineField({
      name: 'newTitle',
      title: 'New Title (Experiment)',
      type: 'experimentString',
      description: 'A/B test variant for the homepage title',
      group: 'content',
    }),
    // SEO
    ...seoFields,
  ],
  preview: {
    prepare() {
      return {
        title: '🏠 Homepage',
      }
    },
  },
})
