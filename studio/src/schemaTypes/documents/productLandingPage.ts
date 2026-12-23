import {defineField, defineType} from 'sanity'
import {seoFields, seoGroup} from '../objects/seoFields'
import {headerThemeField} from '../objects/headerThemeField'

/**
 * Product Landing Page — singleton for the Product landing index (/product).
 */

export default defineType({
  name: 'productLandingPage',
  title: 'Product Landing',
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
      initialValue: 'Product',
      group: 'content',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'Short summary for editors (optional)',
      group: 'content',
    }),
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      description: 'Sections for the Product landing page',
      group: 'content',
      of: [{type: 'columnsBlock'}, {type: 'standaloneTwoColumnBlock'}, {type: 'standaloneOneColumnBlock'}, {type: 'faqBlock'}, {type: 'ctaBandBlock'}, {type: 'cardGridBlock'}, {type: 'globalStatsBlock'}, {type: 'divider'}],
    }),
    headerThemeField({initialValue: 'dark'}),
    defineField({
      name: 'announcementBar',
      title: 'Announcement Bar',
      type: 'announcementBarSettings',
      group: 'settings',
    }),
    ...seoFields,
  ],
  preview: {
    prepare() {
      return {
        title: '📦 Product Landing',
      }
    },
  },
})
