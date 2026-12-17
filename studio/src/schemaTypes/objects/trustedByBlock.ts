import {defineType, defineField} from 'sanity'
import {UsersIcon} from '@sanity/icons/Users'
import {
  TRUSTED_BY_BACKGROUNDS,
  TRUSTED_BY_DEFAULTS,
  TRUSTED_BY_LIMITS,
  TRUSTED_BY_PADDINGS,
  TRUSTED_BY_THEMES,
  toSanityList,
} from '../../../../astro-app/src/components/trustedBy/options'
import {ThemeAwareBackgroundInput} from '../../components/ThemeAwareOptionsInput'

const BACKGROUND_LABELS: Record<string, string> = Object.fromEntries(
  TRUSTED_BY_BACKGROUNDS.map(({title, value}) => [value, title]),
)

/**
 * Trusted By: H2 on the left, one customer quote on the right, and a static
 * customer logo wall image full width below (live roller.software/get-started
 * "Trusted by over 3,500 venues worldwide"). The quote reuses the shared
 * `quote` object. Colours and spacing use the same constrained lists as the
 * other new blocks.
 */
export default defineType({
  name: 'trustedByBlock',
  title: 'Trusted By',
  type: 'object',
  icon: UsersIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'media', title: 'Image'},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      description: 'Shown as an H2 on the left (the page H1 is in the hero).',
      validation: (Rule) => Rule.required().max(TRUSTED_BY_LIMITS.headingMax),
    }),
    defineField({
      name: 'quote',
      title: 'Quote',
      type: 'quote',
      group: 'content',
      description:
        'One customer quote on the right. Type the quotation marks into the quote text if you want them shown. The logo shows at 148 x 80.',
      validation: (Rule) =>
        Rule.custom((value) => {
          const quote = value as
            | {quoteText?: string; quoterLogo?: {asset?: unknown; alt?: string}}
            | undefined
          if (!quote) return true
          if (quote.quoterLogo?.asset && !quote.quoterLogo.alt?.trim()) {
            return 'Add alt text to the logo, e.g. "Urban Planet Jump logo".'
          }
          if ((quote.quoteText?.length ?? 0) > TRUSTED_BY_LIMITS.quoteRecommendedMax) {
            return {
              message: `Keep the quote under ${TRUSTED_BY_LIMITS.quoteRecommendedMax} characters so it stays readable next to the heading.`,
              level: 'warning',
            }
          }
          return true
        }),
    }),
    defineField({
      name: 'image',
      title: 'Logo wall image',
      type: 'image',
      group: 'media',
      description:
        'One wide static image under the heading and quote, e.g. the customer logo wall. Not a link. Shown at up to 1312px wide.',
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
          description:
            'Describe the image for people who cannot see it, e.g. "Logos of ROLLER customers".',
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'hideImageOnPhones',
      title: 'Hide image on phones',
      type: 'boolean',
      group: 'media',
      description: 'Hides the image below 768px wide, as on the live page (the logos get too small to read).',
      initialValue: TRUSTED_BY_DEFAULTS.hideImageOnPhones,
      hidden: ({parent}) => !parent?.image?.asset,
    }),
    defineField({
      name: 'theme',
      title: 'Theme',
      type: 'string',
      group: 'layout',
      description:
        'Light theme uses navy text on a light background, dark theme white text on a dark one. The background list follows the theme.',
      options: {
        list: toSanityList(TRUSTED_BY_THEMES),
        layout: 'radio',
      },
      initialValue: TRUSTED_BY_DEFAULTS.theme,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(TRUSTED_BY_BACKGROUNDS),
        layout: 'radio',
      },
      initialValue: TRUSTED_BY_DEFAULTS.background,
      validation: (Rule) => Rule.required(),
      components: {input: ThemeAwareBackgroundInput},
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(TRUSTED_BY_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: TRUSTED_BY_DEFAULTS.paddingTop,
    }),
    defineField({
      name: 'paddingBottom',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      description: 'None lets the logo wall sit on the bottom edge of the section (live page).',
      options: {
        list: toSanityList(TRUSTED_BY_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: TRUSTED_BY_DEFAULTS.paddingBottom,
    }),
  ],
  preview: {
    select: {
      heading: 'heading',
      name: 'quote.quoterName',
      background: 'background',
      media: 'image',
    },
    prepare({heading, name, background, media}) {
      return {
        title: heading || 'Trusted By',
        subtitle: [
          'Trusted by',
          name,
          BACKGROUND_LABELS[background] || BACKGROUND_LABELS[TRUSTED_BY_DEFAULTS.background],
        ]
          .filter(Boolean)
          .join(' · '),
        media: media || UsersIcon,
      }
    },
  },
})
