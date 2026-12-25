import {defineField, defineType} from 'sanity'
import {seoFields, seoGroup} from '../objects/seoFields'
import {headerThemeField} from '../objects/headerThemeField'

/**
 * Customer Story document type - For customer story pages. Blog posts about
 * customers are not customer stories: they stay in the blog.
 * The story blocks are only offered here (storySummary also on partner pages).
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
      validation: (Rule) =>
        Rule.custom((sections) => {
          const heroes = (Array.isArray(sections) ? sections : []).filter(
            (section) => (section as {_type?: string})._type === 'storyHeroBlock',
          ).length
          return heroes === 1 ? true : 'Use one Story Hero: it holds the main heading (H1) of the page'
        }).warning(),
      of: [
        {type: 'storyHeroBlock'},
        {type: 'storySummary'},
        {type: 'storyGalleryBlock'},
        {type: 'storyArticleBlock'},
        {type: 'storySupportBlock'},
        {type: 'storyClosingBlock'},
      ],
    }),
    // Settings
    headerThemeField({initialValue: 'industry_report'}),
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
