import {defineArrayMember, defineField, defineType, type PreviewValue} from 'sanity'
import {DashboardIcon} from '@sanity/icons/Dashboard'
import {ThLargeIcon} from '@sanity/icons/ThLarge'
import {
  FEATURE_CATEGORIES_ANCHOR_PATTERN,
  FEATURE_CATEGORIES_BACKGROUNDS,
  FEATURE_CATEGORIES_DEFAULTS,
  FEATURE_CATEGORIES_GROUP_LAYOUTS,
  FEATURE_CATEGORIES_LIMITS,
  FEATURE_CATEGORIES_PADDINGS,
  toSanityList,
} from '../../../../astro-app/src/components/featureCategories/options'

/**
 * Accepts /path, http(s)://, mailto: and tel:. A path may not start with //
 * or /\ (browsers read both as another host). Same rule as the Card Grid.
 */
const LINK_PATTERN = /^(#[A-Za-z][\w-]*|\/(?![/\\])\S*|https?:\/\/\S+|mailto:\S+|tel:\S+)$/

/**
 * Feature Categories: the Features index section "Explore all ROLLER
 * features". An optional eyebrow and an H2, then groups shown as white cards
 * (eyebrow, H3, sentence, feature cards with icon, title, text and a
 * "Read more about …" link). On phones a group can hide its cards behind a
 * "Show more" button. Live: roller.software/features.
 */
export default defineType({
  name: 'featureCategoriesBlock',
  title: 'Feature Categories',
  type: 'object',
  icon: DashboardIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      group: 'content',
      description: 'Optional short line above the heading, e.g. "DESIGNED TO SCALE WITH YOUR BUSINESS". Never a heading.',
      validation: (Rule) => Rule.max(FEATURE_CATEGORIES_LIMITS.eyebrowMax),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      description: 'Shown as an H2, centred, e.g. "Explore all ROLLER features".',
      validation: (Rule) => Rule.required().max(FEATURE_CATEGORIES_LIMITS.headingMax),
    }),
    defineField({
      name: 'groups',
      title: 'Groups',
      type: 'array',
      group: 'content',
      description: `${FEATURE_CATEGORIES_LIMITS.groupsMin} to ${FEATURE_CATEGORIES_LIMITS.groupsMax} groups, shown in this order, each as a white card.`,
      validation: (Rule) =>
        Rule.required()
          .min(FEATURE_CATEGORIES_LIMITS.groupsMin)
          .max(FEATURE_CATEGORIES_LIMITS.groupsMax)
          .custom((groups) => {
            if (!Array.isArray(groups)) return true
            const ids = groups
              .map((group) => (group as {anchorId?: string})?.anchorId?.trim())
              .filter((id): id is string => Boolean(id))
            return new Set(ids).size === ids.length ? true : 'Two groups have the same anchor ID.'
          }),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'featureCategoriesGroup',
          title: 'Group',
          icon: DashboardIcon,
          fields: [
            defineField({
              name: 'eyebrow',
              title: 'Eyebrow',
              type: 'string',
              description: 'Short line above the group heading, e.g. "INCREASE REVENUE". Shown in capitals.',
              validation: (Rule) => Rule.max(FEATURE_CATEGORIES_LIMITS.groupEyebrowMax),
            }),
            defineField({
              name: 'heading',
              title: 'Heading',
              type: 'string',
              description: 'Shown as an H3, e.g. "Sell online and in-venue".',
              validation: (Rule) => Rule.required().max(FEATURE_CATEGORIES_LIMITS.groupHeadingMax),
            }),
            defineField({
              name: 'text',
              title: 'Text',
              type: 'text',
              rows: 2,
              description: 'Optional sentence under the heading.',
              validation: (Rule) =>
                Rule.max(FEATURE_CATEGORIES_LIMITS.groupTextRecommendedMax).warning(
                  `Keep it under ${FEATURE_CATEGORIES_LIMITS.groupTextRecommendedMax} characters.`,
                ),
            }),
            defineField({
              name: 'cards',
              title: 'Feature cards',
              type: 'array',
              description: `${FEATURE_CATEGORIES_LIMITS.cardsMin} to ${FEATURE_CATEGORIES_LIMITS.cardsMax} cards, shown in this order.`,
              validation: (Rule) =>
                Rule.required().min(FEATURE_CATEGORIES_LIMITS.cardsMin).max(FEATURE_CATEGORIES_LIMITS.cardsMax),
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'featureCategoriesCard',
                  title: 'Feature card',
                  icon: ThLargeIcon,
                  fields: [
                    defineField({
                      name: 'icon',
                      title: 'Icon',
                      type: 'image',
                      description: 'Shown at 64 x 64. Square SVG works best.',
                      fields: [
                        defineField({
                          name: 'alt',
                          title: 'Alt text',
                          type: 'string',
                          description:
                            'Leave empty: the card title already names the feature, so the icon is decorative. Fill it in only when the icon adds information.',
                        }),
                      ],
                    }),
                    defineField({
                      name: 'title',
                      title: 'Title',
                      type: 'string',
                      description: 'Shown as an H4, e.g. "Cashless wallets".',
                      validation: (Rule) => Rule.required().max(FEATURE_CATEGORIES_LIMITS.cardTitleMax),
                    }),
                    defineField({
                      name: 'text',
                      title: 'Text',
                      type: 'text',
                      rows: 3,
                      validation: (Rule) =>
                        Rule.max(FEATURE_CATEGORIES_LIMITS.cardTextRecommendedMax).warning(
                          `Keep it under ${FEATURE_CATEGORIES_LIMITS.cardTextRecommendedMax} characters.`,
                        ),
                    }),
                    defineField({
                      name: 'linkLabel',
                      title: 'Link label',
                      type: 'string',
                      description:
                        'Say where it goes, e.g. "Read more about cashless wallets", not just "Read more". Needs a link too.',
                      validation: (Rule) =>
                        Rule.max(FEATURE_CATEGORIES_LIMITS.linkLabelMax).custom((value, context) => {
                          const parent = context.parent as {linkHref?: string} | undefined
                          return parent?.linkHref && !value ? 'Add a label, or remove the link.' : true
                        }),
                    }),
                    defineField({
                      name: 'linkHref',
                      title: 'Link',
                      type: 'string',
                      description: 'A path (/features/pos, no trailing slash) or a full URL.',
                      validation: (Rule) => [
                        Rule.custom((value: string | undefined, context) => {
                          const parent = context.parent as {linkLabel?: string} | undefined
                          if (!value) return parent?.linkLabel ? 'Add a link, or remove the label.' : true
                          return LINK_PATTERN.test(value)
                            ? true
                            : 'Use a path starting with /, https://…, mailto: or tel:.'
                        }),
                        Rule.custom((value: string | undefined) =>
                          value && value.length > 1 && /^\/[^?#]*\/([?#]|$)/.test(value)
                            ? 'Our pages have no trailing slash: remove the last /.'
                            : true,
                        ).warning(),
                      ],
                    }),
                  ],
                  preview: {
                    select: {title: 'title', subtitle: 'linkHref', media: 'icon'},
                    prepare({
                      title,
                      subtitle,
                      media,
                    }: {
                      title?: string
                      subtitle?: string
                      media?: PreviewValue['media']
                    }) {
                      return {title: title || 'Feature card', subtitle, media: media || ThLargeIcon}
                    },
                  },
                }),
              ],
            }),
            defineField({
              name: 'layout',
              title: 'Layout',
              type: 'string',
              description:
                'Above: heading on top, then up to 4 cards per row. Beside: heading on the left, cards on the right on wide screens (live "AI for attractions").',
              options: {
                list: toSanityList(FEATURE_CATEGORIES_GROUP_LAYOUTS),
                layout: 'radio',
              },
              initialValue: FEATURE_CATEGORIES_DEFAULTS.groupLayout,
            }),
            defineField({
              name: 'collapseOnPhones',
              title: 'Collapse on phones',
              type: 'boolean',
              description:
                'On phones, show only the heading and a "Show more" button that opens the cards. Off: the cards always show. Tablets and desktops always show the cards.',
              initialValue: FEATURE_CATEGORIES_DEFAULTS.collapseOnPhones,
            }),
            defineField({
              name: 'anchorId',
              title: 'Anchor ID',
              type: 'string',
              description:
                'Optional. Lets menus link straight to this group, e.g. "serve-your-guests" for /features#serve-your-guests. Lowercase letters, numbers and hyphens only.',
              validation: (Rule) =>
                Rule.max(FEATURE_CATEGORIES_LIMITS.anchorIdMax).custom((value: string | undefined) => {
                  if (value === undefined || value === '') return true
                  return FEATURE_CATEGORIES_ANCHOR_PATTERN.test(value)
                    ? true
                    : 'Use lowercase letters, numbers and single hyphens, starting with a letter (e.g. serve-your-guests).'
                }),
            }),
          ],
          preview: {
            select: {eyebrow: 'eyebrow', heading: 'heading', cards: 'cards', media: 'cards.0.icon'},
            prepare({
              eyebrow,
              heading,
              cards,
              media,
            }: {
              eyebrow?: string
              heading?: string
              cards?: unknown[]
              media?: PreviewValue['media']
            }) {
              const count = Array.isArray(cards) ? cards.length : 0
              return {
                title: heading || 'Group',
                subtitle: [eyebrow, count ? `${count} card${count === 1 ? '' : 's'}` : undefined]
                  .filter(Boolean)
                  .join(' · '),
                media: media || DashboardIcon,
              }
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(FEATURE_CATEGORIES_BACKGROUNDS),
        layout: 'radio',
      },
      initialValue: FEATURE_CATEGORIES_DEFAULTS.background,
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(FEATURE_CATEGORIES_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: FEATURE_CATEGORIES_DEFAULTS.paddingTop,
    }),
    defineField({
      name: 'paddingBottom',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(FEATURE_CATEGORIES_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: FEATURE_CATEGORIES_DEFAULTS.paddingBottom,
    }),
  ],
  preview: {
    select: {heading: 'heading', groups: 'groups'},
    prepare({heading, groups}: {heading?: string; groups?: {cards?: unknown[]}[]}) {
      const list = Array.isArray(groups) ? groups : []
      const cards = list.reduce((total, group) => total + (Array.isArray(group?.cards) ? group.cards.length : 0), 0)
      return {
        title: heading || 'Feature Categories',
        subtitle: [
          'Feature categories',
          list.length ? `${list.length} group${list.length === 1 ? '' : 's'}` : undefined,
          cards ? `${cards} card${cards === 1 ? '' : 's'}` : undefined,
        ]
          .filter(Boolean)
          .join(' · '),
        media: DashboardIcon,
      }
    },
  },
})
