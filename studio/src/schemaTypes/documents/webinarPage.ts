import {defineField, defineType} from 'sanity'
import {seoFields, seoGroup} from '../objects/seoFields'
import {headerThemeField} from '../objects/headerThemeField'

/**
 * Webinar Page document type - For webinar sign-up and on-demand pages (listed under Webinars)
 * Slugs are stored as live today, with no prefix added (e.g., /page-slug), same as landingPage.
 */

export default defineType({
  name: 'webinarPage',
  title: 'Webinar Page',
  type: 'document',
  icon: () => '🎥',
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
      description: 'Add and arrange sections for this webinar page',
      of: [
        {type: 'webinarHeroBlock'},
        {type: 'peopleBlock'},
        {type: 'formSectionBlock'},
        {type: 'standaloneOneColumnBlock'},
        {type: 'standaloneTwoColumnBlock'},
        {type: 'divider'},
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
        title: title || 'Untitled Webinar Page',
        subtitle: slug ? `/${slug}` : 'No slug yet',
      }
    },
  },
})
