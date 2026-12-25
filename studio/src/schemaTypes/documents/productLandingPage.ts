import {defineField, defineType} from 'sanity'
import {RocketIcon} from '@sanity/icons/Rocket'
import {seoFields, seoGroup} from '../objects/seoFields'
import {headerThemeField} from '../objects/headerThemeField'

/**
 * Product launch index: singleton at /product-launch, one card per launch.
 */

export default defineType({
  name: 'productLandingPage',
  title: 'Product Launch Landing',
  type: 'document',
  icon: RocketIcon,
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
      initialValue: 'Product Launch',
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
      description: 'Blocks of /product-launch, in order. Add a new launch to the Launch Releases block.',
      group: 'content',
      of: [
        // Only offered on the product launch pages
        {type: 'launchHeroBlock'},
        {type: 'launchReleasesBlock'},
        {type: 'launchUpdatesBlock'},
        {type: 'launchReportsBlock'},
        // Shared blocks
        {type: 'ctaBandBlock'},
        {type: 'standaloneTwoColumnBlock'},
        {type: 'standaloneOneColumnBlock'},
        {type: 'cardGridBlock'},
        {type: 'faqBlock'},
        {type: 'globalStatsBlock'},
      ],
    }),
    headerThemeField(),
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
        title: 'Product Launch Landing',
      }
    },
  },
})
