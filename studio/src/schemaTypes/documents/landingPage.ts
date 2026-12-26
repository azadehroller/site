import {defineField, defineType} from 'sanity'
import {seoFields, seoGroup} from '../objects/seoFields'
import {headerThemeField} from '../objects/headerThemeField'

/**
 * Landing Page document type - For one-off pages outside the other sections.
 * The slug is the full address: one part (/page-slug) or two (/products/rfid).
 */

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?$/

/** Folders in astro-app/src/pages: their routes win over a landing page. Keep in step. */
const RESERVED_SECTIONS = [
  'api',
  'blog',
  'competitor',
  'competitors',
  'customers',
  'debug',
  'features',
  'industries',
  'partners',
  'product-launch',
  'solutions',
]

export default defineType({
  name: 'landingPage',
  title: 'Landing Page',
  type: 'document',
  icon: () => '🎯',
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
        Rule.required().custom((slug: {current?: string} | undefined) => {
          const value = slug?.current
          if (!value) return true
          if (!SLUG_PATTERN.test(value)) {
            return 'Use lowercase letters, numbers and hyphens, in one part or two parts split by one slash. No slash at the start or end.'
          }
          const [section, page] = value.split('/')
          return page && RESERVED_SECTIONS.includes(section)
            ? `/${section} has its own pages, so a landing page cannot use an address under it.`
            : true
        }),
      description: 'The full address without the first slash: "my-page" for /my-page, or two parts, "products/rfid" for /products/rfid. The first part cannot be a section with its own pages, such as blog, features or partners.',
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
      description: 'Add and arrange sections for this landing page',
      of: [
        {
          type: 'standaloneTwoColumnBlock',
        },
        {
          type: 'standaloneOneColumnBlock',
        },
        {
          type: 'logoCarousel',
        },
        {
          type: 'itemListBlock',
        },
        {
          type: 'serviceTableBlock',
        },
        {
          type: 'guideGroupsBlock',
        },
        {
          type: 'testimonialCarouselReference',
        },
        {
          type: 'faqBlock',
        },
        {
          type: 'ctaBandBlock',
        },
        {
          type: 'cardGridBlock',
        },
        {
          type: 'statsRowBlock',
        },
        {
          type: 'benefitListBlock',
        },
        {
          type: 'partnerDirectoryBlock',
        },
        {
          type: 'photoStripBlock',
        },
        {
          type: 'letterBlock',
        },
        {
          type: 'contentTabsBlock',
        },
        {
          type: 'locationsBlock',
        },
        {
          type: 'openPositionsBlock',
        },
        {
          type: 'globalStatsBlock',
        },
        {
          type: 'trustedByBlock',
        },
        // Only landing pages can use these (objects/landingBlocks.ts).
        {
          type: 'rollupHeroBlock',
        },
        {
          type: 'monthlyFeaturesBlock',
        },
        {
          type: 'imageCardsBlock',
        },
        {
          type: 'storyStatsBlock',
        },
        {
          type: 'rollupBandBlock',
        },
        {
          type: 'bookingCalendarBlock',
        },
      ],
    }),
    // Settings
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
    },
    prepare({title, slug}) {
      return {
        title: title || 'Untitled Landing Page',
        subtitle: `/${slug}`,
      }
    },
  },
})
