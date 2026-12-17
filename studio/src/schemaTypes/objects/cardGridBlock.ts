import {defineArrayMember, defineField, defineType, type PreviewValue} from 'sanity'
import {ThLargeIcon} from '@sanity/icons/ThLarge'
import {
  CARD_GRID_BACKGROUNDS,
  CARD_GRID_CARD_STYLES,
  CARD_GRID_COLUMNS,
  CARD_GRID_DEFAULTS,
  CARD_GRID_HEADING_ALIGNS,
  CARD_GRID_LIMITS,
  CARD_GRID_LINK_STYLES,
  CARD_GRID_PADDINGS,
  CARD_GRID_TITLE_PLACEMENTS,
  toSanityList,
} from '../../../../astro-app/src/components/cardGrid/options'

const STYLE_LABELS: Record<string, string> = Object.fromEntries(
  CARD_GRID_CARD_STYLES.map(({title, value}) => [value, title]),
)

/**
 * Accepts #anchor, /path, http(s)://, mailto: and tel:. A path may not start
 * with // or /\ (browsers read both as another host). Same rule as the CTA
 * Band button.
 */
const LINK_PATTERN = /^(#[A-Za-z][\w-]*|\/(?![/\\])\S*|https?:\/\/\S+|mailto:\S+|tel:\S+)$/

/** Plain text of a Portable Text value, for the length warning. */
function blocksText(value: unknown): string {
  if (!Array.isArray(value)) return ''
  return value
    .map((block) => {
      const children = (block as {children?: unknown})?.children
      return Array.isArray(children)
        ? children.map((child) => (child as {text?: unknown})?.text ?? '').join('')
        : ''
    })
    .join(' ')
    .trim()
}

/**
 * Card Grid: a general section with an optional eyebrow, an H2 and text,
 * then up to 4 cards per row. Each card: optional icon or logo, small label,
 * title, text and one link. Usable on any page. Live examples: the API plan
 * cards on /features/api-integrations ("White card, centred") and the OTA
 * partner list on /features/channel-management ("Plain, left aligned").
 */
export default defineType({
  name: 'cardGridBlock',
  title: 'Card Grid',
  type: 'object',
  icon: ThLargeIcon,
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
      description: 'Optional short line above the heading, e.g. "PRICING". Never a heading.',
      validation: (Rule) => Rule.max(CARD_GRID_LIMITS.eyebrowMax),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      description: 'Shown as an H2.',
      validation: (Rule) => Rule.required().max(CARD_GRID_LIMITS.headingMax),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'array',
      group: 'content',
      description: 'Optional. A sentence or two under the heading; bold, italic and links.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{title: 'Normal', value: 'normal'}],
          lists: [],
          marks: {
            decorators: [
              {title: 'Bold', value: 'strong'},
              {title: 'Italic', value: 'em'},
            ],
            annotations: [
              {
                title: 'Link',
                name: 'link',
                type: 'object',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'URL',
                    type: 'url',
                    description: 'A full URL, a site path such as /integrations, or mailto: / tel:.',
                    validation: (Rule) =>
                      Rule.required().uri({
                        allowRelative: true,
                        scheme: ['http', 'https', 'mailto', 'tel'],
                      }),
                  }),
                  defineField({
                    name: 'openInNewTab',
                    title: 'Open in new tab',
                    type: 'boolean',
                    initialValue: false,
                  }),
                ],
              },
            ],
          },
        }),
      ],
      validation: (Rule) =>
        Rule.custom((value) =>
          blocksText(value).length > CARD_GRID_LIMITS.textRecommendedMax
            ? `Keep it under ${CARD_GRID_LIMITS.textRecommendedMax} characters.`
            : true,
        ).warning(),
    }),
    defineField({
      name: 'cards',
      title: 'Cards',
      type: 'array',
      group: 'content',
      description: `${CARD_GRID_LIMITS.cardsMin} to ${CARD_GRID_LIMITS.cardsMax} cards, shown in this order. Up to 4 per row on wide screens, 2 on tablets, 1 on phones.`,
      validation: (Rule) => Rule.required().min(CARD_GRID_LIMITS.cardsMin).max(CARD_GRID_LIMITS.cardsMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'cardGridCard',
          title: 'Card',
          icon: ThLargeIcon,
          fields: [
            defineField({
              name: 'image',
              title: 'Icon or logo',
              type: 'image',
              description:
                'Optional. Shown in a 64 x 64 box; square SVG or PNG works best. Use the same kind of image on every card.',
              options: {hotspot: true},
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Alt text',
                  type: 'string',
                  description:
                    'Leave empty when the title already names it (e.g. a partner logo above the partner name). Fill it in only when the image adds information.',
                }),
              ],
            }),
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              description: 'Optional small line above the title, e.g. "Most popular".',
              validation: (Rule) => Rule.max(CARD_GRID_LIMITS.labelMax),
            }),
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              description: 'Shown as an H3, e.g. "API Lite" or "Viator".',
              validation: (Rule) => Rule.required().max(CARD_GRID_LIMITS.titleMax),
            }),
            defineField({
              name: 'text',
              title: 'Text',
              type: 'text',
              rows: 3,
              description: 'Optional, e.g. "5,000 API calls per month".',
              validation: (Rule) =>
                Rule.max(CARD_GRID_LIMITS.cardTextRecommendedMax).warning(
                  `Keep it under ${CARD_GRID_LIMITS.cardTextRecommendedMax} characters.`,
                ),
            }),
            defineField({
              name: 'link',
              title: 'Link',
              type: 'object',
              description:
                'Optional. Shown as a red button or a navy arrow link (set for the whole grid under Layout).',
              options: {collapsible: true, collapsed: false},
              fields: [
                defineField({
                  name: 'label',
                  title: 'Label',
                  type: 'string',
                  description: 'e.g. "Get started" or "Learn more". Needs a link too.',
                  validation: (Rule) =>
                    Rule.max(CARD_GRID_LIMITS.linkLabelMax).custom((value, context) => {
                      const parent = context.parent as {href?: string} | undefined
                      return parent?.href && !value ? 'Add a label, or remove the link.' : true
                    }),
                }),
                defineField({
                  name: 'href',
                  title: 'Link',
                  type: 'string',
                  description:
                    'A section on this page (#pricing), a path (/get-started, no trailing slash) or a full URL.',
                  validation: (Rule) => [
                    Rule.custom((value: string | undefined, context) => {
                      const parent = context.parent as {label?: string} | undefined
                      if (!value) return parent?.label ? 'Add a link, or remove the label.' : true
                      return LINK_PATTERN.test(value)
                        ? true
                        : 'Use #section-id, a path starting with /, https://…, mailto: or tel:.'
                    }),
                    Rule.custom((value: string | undefined) =>
                      value && value.length > 1 && /^\/[^?#]*\/([?#]|$)/.test(value)
                        ? 'Our pages have no trailing slash: remove the last /.'
                        : true,
                    ).warning(),
                  ],
                }),
                defineField({
                  name: 'openInNewTab',
                  title: 'Open in new tab',
                  type: 'boolean',
                  initialValue: false,
                }),
              ],
            }),
          ],
          preview: {
            select: {title: 'title', text: 'text', label: 'link.label', media: 'image'},
            prepare({
              title,
              text,
              label,
              media,
            }: {
              title?: string
              text?: string
              label?: string
              media?: PreviewValue['media']
            }) {
              return {
                title: title || 'Card',
                subtitle: [text, label].filter(Boolean).join(' · '),
                media: media || ThLargeIcon,
              }
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'cardStyle',
      title: 'Card style',
      type: 'string',
      group: 'layout',
      description:
        'White card: rounded white cards, everything centred (API plans). Plain: no card, left aligned, image in a light blue tile (OTA partners).',
      options: {
        list: toSanityList(CARD_GRID_CARD_STYLES),
        layout: 'radio',
      },
      initialValue: CARD_GRID_DEFAULTS.cardStyle,
    }),
    defineField({
      name: 'titlePlacement',
      title: 'Title placement',
      type: 'string',
      group: 'layout',
      description: 'At the start of the text reads "Viator: A Tripadvisor company…", with the title in bold.',
      hidden: ({parent}) => (parent as {cardStyle?: string} | undefined)?.cardStyle !== 'plain',
      options: {
        list: toSanityList(CARD_GRID_TITLE_PLACEMENTS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: CARD_GRID_DEFAULTS.titlePlacement,
    }),
    defineField({
      name: 'linkStyle',
      title: 'Link style',
      type: 'string',
      group: 'layout',
      description: 'How every card link looks.',
      options: {
        list: toSanityList(CARD_GRID_LINK_STYLES),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: CARD_GRID_DEFAULTS.linkStyle,
    }),
    defineField({
      name: 'columns',
      title: 'Cards per row',
      type: 'string',
      group: 'layout',
      description: 'On wide screens. Tablets show 2 and phones 1. A short last row is centred for white cards.',
      options: {
        list: toSanityList(CARD_GRID_COLUMNS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: CARD_GRID_DEFAULTS.columns,
    }),
    defineField({
      name: 'headingAlign',
      title: 'Heading alignment',
      type: 'string',
      group: 'layout',
      description: 'Eyebrow, heading and text.',
      options: {
        list: toSanityList(CARD_GRID_HEADING_ALIGNS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: CARD_GRID_DEFAULTS.headingAlign,
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(CARD_GRID_BACKGROUNDS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: CARD_GRID_DEFAULTS.background,
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(CARD_GRID_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: CARD_GRID_DEFAULTS.paddingTop,
    }),
    defineField({
      name: 'paddingBottom',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(CARD_GRID_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: CARD_GRID_DEFAULTS.paddingBottom,
    }),
  ],
  preview: {
    select: {heading: 'heading', cards: 'cards', cardStyle: 'cardStyle', media: 'cards.0.image'},
    prepare({
      heading,
      cards,
      cardStyle,
      media,
    }: {
      heading?: string
      cards?: unknown[]
      cardStyle?: string
      media?: PreviewValue['media']
    }) {
      const count = Array.isArray(cards) ? cards.length : 0
      return {
        title: heading || 'Card Grid',
        subtitle: [
          'Card grid',
          (STYLE_LABELS[cardStyle ?? ''] || STYLE_LABELS[CARD_GRID_DEFAULTS.cardStyle]).split(',')[0],
          count ? `${count} card${count === 1 ? '' : 's'}` : undefined,
        ]
          .filter(Boolean)
          .join(' · '),
        media: media || ThLargeIcon,
      }
    },
  },
})
