import {defineField, defineType} from 'sanity'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {RocketIcon} from '@sanity/icons/Rocket'
import {seoFields, seoGroup} from '../objects/seoFields'
import {headerThemeField} from '../objects/headerThemeField'

/**
 * Product launch: one launch at /product-launch/<slug>, e.g. november-2026.
 */

export default defineType({
  name: 'productPage',
  title: 'Product Launch',
  type: 'document',
  icon: RocketIcon,
  orderings: [orderRankOrdering],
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
      description: 'Name in the Studio, e.g. "November 2026". The heading on the page is in the Launch Hero.',
      validation: (Rule) => Rule.required(),
      group: 'content',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'The month and year of the launch, e.g. "november-2026" for /product-launch/november-2026.',
      validation: (Rule) =>
        Rule.required().custom((slug) =>
          !slug?.current || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug.current)
            ? true
            : 'Use lowercase letters, numbers and single hyphens, without "product-launch/".',
        ),
      options: {
        source: 'title',
        maxLength: 96,
      },
      group: 'content',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'Short summary for editors. Not shown on the page.',
      group: 'content',
    }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    orderRankField({type: 'productPage', newItemPosition: 'before'}) as any,
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      group: 'content',
      of: [
        // Only offered on the product launch pages
        {type: 'launchHeroBlock'},
        {type: 'launchFeatureBlock'},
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
    select: {
      title: 'title',
      slug: 'slug.current',
    },
    prepare({title, slug}) {
      return {
        title: title || 'Untitled product launch',
        subtitle: slug ? `/product-launch/${slug}` : 'Set a slug',
      }
    },
  },
})
