import {defineField, defineType} from 'sanity'
import {seoFields, seoGroup} from '../objects/seoFields'
import {headerThemeField} from '../objects/headerThemeField'

/**
 * Legal Page document type - For terms, policies and other legal pages (listed under Legals)
 * Slugs are stored as live today, with no prefix added (e.g., /page-slug), same as landingPage.
 */

export default defineType({
  name: 'legalPage',
  title: 'Legal Page',
  type: 'document',
  icon: () => '⚖️',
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
          if (current && (current.startsWith('/') || current.endsWith('/'))) {
            return 'Remove the leading or trailing "/"'
          }
          return true
        }),
      description: 'The URL path for this page (e.g., "my-page" will be accessible at /my-page)',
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
      description: 'Add and arrange sections for this legal page',
      // Legal texts: the page title (one column block, H1), then the legal text.
      // The other blocks are for /security, which is laid out like a marketing page.
      of: [
        {type: 'standaloneOneColumnBlock'},
        {type: 'legalTextBlock'},
        {type: 'standaloneTwoColumnBlock'},
        {type: 'cardGridBlock'},
        {type: 'ctaBandBlock'},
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
        title: title || 'Untitled Legal Page',
        subtitle: slug ? `/${slug}` : 'No slug yet',
      }
    },
  },
})
