import {defineField, defineType} from 'sanity'
import {seoFields, seoGroup} from '../objects/seoFields'
import {headerThemeField} from '../objects/headerThemeField'

/**
 * Customer Story document type - For customer story pages
 * Served at /customers/stories/<slug>. The slug stores only the last segment;
 * the /customers/stories prefix is added by the route (same as `solution`).
 */

export default defineType({
  name: 'customerStory',
  title: 'Customer Story',
  type: 'document',
  icon: () => '💬',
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
      validation: (Rule) =>
        Rule.required().custom((slug) => {
          const current = slug?.current
          if (current && current.includes('/')) {
            return 'The slug is only the last part of the URL; remove any "/"'
          }
          return true
        }),
      description:
        'The last part of the URL (e.g., "my-story" will be accessible at /customers/stories/my-story)',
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
      description: 'Add and arrange sections for this customer story',
      of: [
        {
          type: 'columnsBlock',
        },
        {
          type: 'standaloneTwoColumnBlock',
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
        title: title || 'Untitled Customer Story',
        subtitle: slug ? `/customers/stories/${slug}` : 'No slug yet',
      }
    },
  },
})
