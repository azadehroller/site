import {defineField, defineType} from 'sanity'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {seoFields, seoGroup} from '../objects/seoFields'
import {headerThemeField} from '../objects/headerThemeField'

/**
 * General page. The slug is the full address: one part (/pricing) or two
 * (/products/rfid). Guide pages have three (/blog/industries/trampoline-parks).
 */

const SLUG_PATTERN = /^[a-z0-9]+(?:[-_][a-z0-9]+)*(?:\/[a-z0-9]+(?:[-_][a-z0-9]+)*)?$/

/** Guide pages, served by astro-app/src/pages/blog/industries/[slug].astro. */
const GUIDE_SLUG_PATTERN = /^blog\/industries\/[a-z0-9]+(?:-[a-z0-9]+)*$/

/** Folders in astro-app/src/pages: their routes win over a general page. Keep in step. */
const RESERVED_SECTIONS = [
  'api',
  'blog',
  'competitor',
  'competitors',
  'customer-stories',
  'customers',
  'debug',
  'features',
  'industries',
  'partners',
  'product-launch',
  'solutions',
]

export default defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  orderings: [orderRankOrdering],
  groups: [
    { name: 'content', title: 'Content' },
    { name: 'navigation', title: 'Navigation' },
    { name: 'settings', title: 'Settings' },
    seoGroup,
  ],
  fields: [
    // --------------------
    // Content
    // --------------------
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
        Rule.required().custom((slug: {current?: string} | undefined) => {
          const value = slug?.current
          if (!value) return true
          if (GUIDE_SLUG_PATTERN.test(value)) return true
          if (!SLUG_PATTERN.test(value)) {
            return 'Use lowercase letters, numbers, hyphens and underscores, in one part or two parts split by one slash. No slash at the start or end.'
          }
          const [section, page] = value.split('/')
          return page && RESERVED_SECTIONS.includes(section)
            ? `/${section} has its own pages, so a general page cannot use an address under it.`
            : true
        }),
      description: 'The full address without the first slash: "my-page" for /my-page, or two parts, "products/rfid" for /products/rfid. The first part cannot be a section with its own pages, such as blog, features or partners. Two exceptions: "blog/industries/..." for a guide page, and "fr/..." for a French page.',
      options: {
        source: 'title',
        maxLength: 96,
      },
      hidden: ({document}) => document?.isHome === true,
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
      of: [
        { type: 'standaloneTwoColumnBlock' },
        { type: 'standaloneOneColumnBlock' },
        { type: 'faqBlock' },
        { type: 'ctaBandBlock' },
        { type: 'cardGridBlock' },
        { type: 'benefitListBlock' },
        { type: 'featureIndustrySelectorBlock' },
        { type: 'reviewBadges' },
        { type: 'embedBlock' },
        { type: 'pricingPlansBlock' },
        { type: 'logoCarousel' },
        { type: 'statsRowBlock' },
        { type: 'testimonialCarouselReference' },
        { type: 'globalStatsBlock' },
        { type: 'itemListBlock' },
        { type: 'serviceTableBlock' },
        { type: 'guideGroupsBlock' },
        { type: 'pictureCardsBlock' },
        { type: 'formSectionBlock' },
        { type: 'partnerDirectoryBlock' },
        { type: 'photoStripBlock' },
        { type: 'letterBlock' },
        { type: 'contentTabsBlock' },
        { type: 'locationsBlock' },
        { type: 'openPositionsBlock' },
        { type: 'trustedByBlock' },
        // Only general pages can use these (objects/landingBlocks.ts).
        { type: 'rollupHeroBlock' },
        { type: 'monthlyFeaturesBlock' },
        { type: 'imageCardsBlock' },
        { type: 'storyStatsBlock' },
        { type: 'rollupBandBlock' },
        { type: 'bookingCalendarBlock' },
        { type: 'divider' },
        {
          type: 'reference',
          title: 'Post Reference',
          to: [{ type: 'post' }],
        },
      ],
    }),

    // --------------------
    // Navigation
    // --------------------
    defineField({
      name: 'parent',
      title: 'Parent page',
      type: 'reference',
      group: 'navigation',
      to: [{ type: 'page' }],
      description: 'Used to build page hierarchy and menus',
    }),

    defineField({
      name: 'showInMenu',
      title: 'Show in menus',
      type: 'boolean',
      group: 'navigation',
      initialValue: true,
    }),

    defineField({
      name: 'menuLabel',
      title: 'Menu label',
      type: 'string',
      group: 'navigation',
      description: 'Overrides the page title in menus (optional)',
    }),

    defineField({
      name: 'menuOrder',
      title: 'Menu order',
      type: 'number',
      group: 'navigation',
      description: 'Lower numbers appear first',
    }),

    // Order rank for drag-and-drop ordering
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    orderRankField({type: 'page', newItemPosition: 'before'}) as any,

    // --------------------
    // Settings
    // --------------------

    defineField({
      name: 'template',
      title: 'Page template',
      type: 'string',
      group: 'settings',
      options: {
        list: [
          { title: 'Default', value: 'default' },
          { title: 'Landing', value: 'landing' },
          { title: 'Marketing', value: 'marketing' },
        ],
      },
      initialValue: 'default',
    }),

    headerThemeField(),
    defineField({
      name: 'hideHeaderMenu',
      title: 'Hide the header menu',
      type: 'boolean',
      group: 'settings',
      description: 'Shows only the logo in the header, for campaign pages.',
      initialValue: false,
    }),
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
      isHome: 'isHome',
      parentTitle: 'parent.title',
    },
    prepare({title, slug, isHome, parentTitle}) {
      return {
        title: title || 'Untitled Page',
        subtitle: isHome
          ? '🏠 Homepage'
          : parentTitle
            ? `${parentTitle} → /${slug}`
            : `/${slug}`,
      }
    },
  },
})
