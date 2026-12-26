import {defineField, defineType} from 'sanity'
import {seoFields, seoGroup} from '../objects/seoFields'
import {headerThemeField} from '../objects/headerThemeField'

/**
 * Event Page document type - For trade-show pages (listed under Resources)
 * Slugs are stored as live today, with no prefix added (e.g., /page-slug), same as landingPage.
 */

export default defineType({
  name: 'eventPage',
  title: 'Event Page',
  type: 'document',
  icon: () => '📅',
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
      description: 'The URL path for this page (e.g., "my-page" will be accessible at /my-page). It may have two parts: "events/iaapaexpo2024".',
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
      description: 'Add and arrange sections for this event page',
      of: [
        {
          type: 'eventAgendaBlock',
        },
        {
          type: 'eventPartnerCardsBlock',
        },
        {
          type: 'eventSignupBlock',
        },
        {
          type: 'photoStripBlock',
        },
        {
          type: 'standaloneOneColumnBlock',
        },
        {
          type: 'standaloneTwoColumnBlock',
        },
        {
          type: 'logoCarousel',
        },
        {
          type: 'testimonialCarouselReference',
        },
        {
          type: 'formSectionBlock',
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
        title: title || 'Untitled Event Page',
        subtitle: slug ? `/${slug}` : 'No slug yet',
      }
    },
  },
})
