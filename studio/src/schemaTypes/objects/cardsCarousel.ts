import {defineType, defineField, defineArrayMember} from 'sanity'
import {ImagesIcon} from '@sanity/icons/Images'
import {
  CARDS_CAROUSEL_BACKGROUNDS,
  CARDS_CAROUSEL_DEFAULTS,
  CARDS_CAROUSEL_EYEBROW_COLORS,
  CARDS_CAROUSEL_HEADING_LEVELS,
  CARDS_CAROUSEL_LIMITS,
  CARDS_CAROUSEL_PADDINGS,
  CARDS_CAROUSEL_TEXT_COLORS,
  CARDS_CAROUSEL_THEMES,
  toSanityList,
} from '../../../../astro-app/src/components/cardsCarousel/options'
import {
  ThemeAwareBackgroundInput,
  ThemeAwareEyebrowColorInput,
  ThemeAwareTextColorInput,
} from '../../components/ThemeAwareOptionsInput'

/**
 * Cards Carousel: image cards with a title, short text and a link.
 * Three-column grid on desktop; swipeable carousel with dots at 992px and below.
 * Colours and spacing use the same constrained lists as the Standalone Two Column Block.
 */
export default defineType({
  name: 'cardsCarousel',
  title: 'Cards Carousel',
  type: 'object',
  icon: ImagesIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    defineField({
      name: 'theme',
      title: 'Theme',
      type: 'string',
      group: 'layout',
      description:
        'Colours the section heading and the carousel dots. Cards are always white with dark text, on any theme.',
      options: {
        list: toSanityList(CARDS_CAROUSEL_THEMES),
        layout: 'radio',
      },
      initialValue: CARDS_CAROUSEL_DEFAULTS.theme,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(CARDS_CAROUSEL_BACKGROUNDS),
        layout: 'radio',
      },
      initialValue: CARDS_CAROUSEL_DEFAULTS.background,
      validation: (Rule) => Rule.required(),
      components: {input: ThemeAwareBackgroundInput},
    }),
    defineField({
      name: 'textColor',
      title: 'Heading colour',
      type: 'string',
      group: 'layout',
      description: 'Options follow the theme.',
      options: {
        list: toSanityList(CARDS_CAROUSEL_TEXT_COLORS),
        layout: 'radio',
      },
      initialValue: CARDS_CAROUSEL_DEFAULTS.textColor,
      components: {input: ThemeAwareTextColorInput},
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      description: 'Small or None lets the section sit close to the one above on the same background.',
      options: {
        list: toSanityList(CARDS_CAROUSEL_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: CARDS_CAROUSEL_DEFAULTS.padding,
    }),
    defineField({
      name: 'paddingBottom',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(CARDS_CAROUSEL_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: CARDS_CAROUSEL_DEFAULTS.padding,
    }),
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'object',
      group: 'content',
      description: 'Optional short label above the heading.',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({
          name: 'text',
          title: 'Text',
          type: 'string',
          validation: (Rule) => Rule.max(60),
        }),
        defineField({
          name: 'color',
          title: 'Colour',
          type: 'string',
          options: {
            list: toSanityList(CARDS_CAROUSEL_EYEBROW_COLORS),
            layout: 'dropdown',
          },
          initialValue: CARDS_CAROUSEL_DEFAULTS.eyebrowColor,
          components: {input: ThemeAwareEyebrowColorInput},
        }),
      ],
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'object',
      group: 'content',
      options: {collapsible: true, collapsed: false},
      fields: [
        defineField({
          name: 'text',
          title: 'Text',
          type: 'string',
          description: 'Recommended. Names the section for screen readers and labels the carousel dots.',
          validation: (Rule) => Rule.max(90),
        }),
        defineField({
          name: 'level',
          title: 'Heading level',
          type: 'string',
          description:
            'Sets the page outline, not the look. Keep H2 unless this section sits inside another H2 section. Card titles are one level below.',
          options: {
            list: toSanityList(CARDS_CAROUSEL_HEADING_LEVELS),
            layout: 'radio',
            direction: 'horizontal',
          },
          initialValue: CARDS_CAROUSEL_DEFAULTS.headingLevel,
        }),
      ],
    }),
    defineField({
      name: 'cards',
      title: 'Cards',
      type: 'array',
      group: 'content',
      description: `Three cards fill one desktop row. ${CARDS_CAROUSEL_LIMITS.minCards}–${CARDS_CAROUSEL_LIMITS.maxCards} cards; more than three wrap onto a second row on desktop.`,
      validation: (Rule) =>
        Rule.required().min(CARDS_CAROUSEL_LIMITS.minCards).max(CARDS_CAROUSEL_LIMITS.maxCards),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'cardsCarouselCard',
          title: 'Card',
          fields: [
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              description:
                'Square images work best (at least 832 × 832 px). The image fills the card, so set the hotspot to keep the subject in view.',
              options: {hotspot: true},
              validation: (Rule) => Rule.required(),
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Alt text',
                  type: 'string',
                  description: 'Describe what the photo shows, e.g. "Staff member serving a family at the front desk". Not the file name.',
                  validation: (Rule) => Rule.required(),
                }),
              ],
            }),
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required().max(CARDS_CAROUSEL_LIMITS.titleMax),
            }),
            defineField({
              name: 'text',
              title: 'Text',
              type: 'text',
              rows: 3,
              description: 'On desktop the text replaces the title on hover, so keep it to two or three short lines.',
              validation: (Rule) =>
                Rule.max(CARDS_CAROUSEL_LIMITS.textRecommendedMax).warning(
                  `Keep it under ${CARDS_CAROUSEL_LIMITS.textRecommendedMax} characters so the card stays balanced.`,
                ),
            }),
            defineField({
              name: 'linkLabel',
              title: 'Link label',
              type: 'string',
              description: 'Screen readers also announce the card title with this label.',
              initialValue: CARDS_CAROUSEL_DEFAULTS.linkLabel,
              validation: (Rule) =>
                Rule.max(CARDS_CAROUSEL_LIMITS.linkLabelMax).custom((value, context) => {
                  const href = (context.parent as {link?: {href?: string}})?.link?.href
                  if (href && !value) return 'Add a label for the link'
                  return true
                }),
            }),
            defineField({
              name: 'link',
              title: 'Link',
              type: 'object',
              description: 'The whole card links here. Leave empty to show the card without a link.',
              options: {collapsible: true, collapsed: false},
              fields: [
                defineField({
                  name: 'href',
                  title: 'URL',
                  type: 'url',
                  description: 'Full URL (https://www.roller.software/features) or a site path (/features).',
                  validation: (Rule) =>
                    Rule.uri({allowRelative: true, scheme: ['http', 'https', 'mailto']}),
                }),
                defineField({
                  name: 'openInNewTab',
                  title: 'Open in new tab',
                  type: 'boolean',
                  initialValue: false,
                }),
                defineField({
                  name: 'noFollow',
                  title: 'No follow',
                  type: 'boolean',
                  initialValue: false,
                }),
              ],
            }),
          ],
          preview: {
            select: {
              title: 'title',
              href: 'link.href',
              media: 'image',
            },
            prepare({title, href, media}) {
              return {
                title: title || 'Card',
                subtitle: href || 'No link',
                media,
              }
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      heading: 'heading.text',
      eyebrow: 'eyebrow.text',
      cards: 'cards',
      theme: 'theme',
      background: 'background',
      media: 'cards.0.image',
    },
    prepare({heading, eyebrow, cards, theme, background, media}) {
      const count = Array.isArray(cards) ? cards.length : 0
      return {
        title: heading || eyebrow || 'Cards Carousel',
        subtitle: `Cards carousel · ${count} card${count === 1 ? '' : 's'} · ${theme || 'dark'} · ${background || 'navy'}`,
        media: media || ImagesIcon,
      }
    },
  },
})
