import {defineArrayMember, defineField, defineType} from 'sanity'
import {StarIcon} from '@sanity/icons/Star'
import {REVIEW_BADGES_DEFAULTS, REVIEW_BADGES_LIMITS} from '../../../../astro-app/src/components/reviewBadges/options'

/**
 * Review Badges (global)
 * The third-party review awards shown by the Review Badges block on any page.
 * Badges are uploaded images with a link to the review site: no embed
 * scripts and no images loaded from the review sites. Edit once here and
 * every page that uses the block updates.
 */
export const reviewBadgesGlobal = defineType({
  name: 'reviewBadgesGlobal',
  title: 'Review Badges',
  type: 'document',
  icon: StarIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Name',
      type: 'string',
      description: 'Internal name, shown in Studio only (the block has its own heading).',
      initialValue: 'Review badges',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'badges',
      title: 'Badges',
      type: 'array',
      description: `In display order. ${REVIEW_BADGES_LIMITS.minBadges} to ${REVIEW_BADGES_LIMITS.maxBadges} badges; six fill one row on desktop.`,
      validation: (Rule) => Rule.required().min(REVIEW_BADGES_LIMITS.minBadges).max(REVIEW_BADGES_LIMITS.maxBadges),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'reviewBadge',
          title: 'Badge',
          fields: [
            defineField({
              name: 'image',
              title: 'Badge image',
              type: 'image',
              description:
                'Download the badge from the review site and upload it here (SVG or PNG). Do not paste the site’s embed code.',
              options: {accept: 'image/svg+xml,image/png,image/webp'},
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'alt',
              title: 'Description',
              type: 'string',
              description:
                'What the award is, as a screen reader should say it, e.g. "Users love ROLLER Software on G2". Also names the link.',
              validation: (Rule) => Rule.required().max(REVIEW_BADGES_LIMITS.altMax),
            }),
            defineField({
              name: 'href',
              title: 'Link',
              type: 'url',
              description: 'The review site page for this award. Leave empty to show the badge without a link.',
              validation: (Rule) => Rule.uri({scheme: ['http', 'https']}),
            }),
            defineField({
              name: 'openInNewTab',
              title: 'Open in new tab',
              type: 'boolean',
              description: 'On by default, so visitors keep their place on our site.',
              initialValue: REVIEW_BADGES_DEFAULTS.openInNewTab,
            }),
          ],
          preview: {
            select: {title: 'alt', subtitle: 'href', media: 'image'},
            prepare({title, subtitle, media}) {
              return {title: title || 'Badge', subtitle: subtitle || 'No link', media}
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'title', badges: 'badges', media: 'badges.0.image'},
    prepare({title, badges, media}) {
      const count = Array.isArray(badges) ? badges.length : 0
      return {
        title: title || 'Review badges',
        subtitle: `${count} badge${count === 1 ? '' : 's'}`,
        media: media || StarIcon,
      }
    },
  },
})
