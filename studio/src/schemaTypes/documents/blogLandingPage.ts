import {defineField, defineType} from 'sanity'
import {seoFields, seoGroup} from '../objects/seoFields'
import {headerThemeField} from '../objects/headerThemeField'

/**
 * Blog Landing Page schema - Singleton document for the blog index
 */

export default defineType({
  name: 'blogLandingPage',
  title: 'Blog Landing',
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
      initialValue: 'Blog',
      group: 'content',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'A short description for the blog landing page',
      group: 'content',
    }),
    headerThemeField(),
    defineField({
      name: 'popularPosts',
      title: 'Most popular posts',
      type: 'array',
      description: 'Shown under "Most popular" at the end of every blog post.',
      group: 'content',
      of: [{type: 'reference', to: [{type: 'post'}]}],
      validation: (Rule) => Rule.max(3).unique(),
    }),
    // SEO
    ...seoFields,
  ],
  preview: {
    prepare() {
      return {
        title: '📰 Blog Landing',
      }
    },
  },
})

