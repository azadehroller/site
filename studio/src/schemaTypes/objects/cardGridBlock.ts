import {defineArrayMember, defineField, defineType, type PreviewValue} from 'sanity'
import {ThLargeIcon} from '@sanity/icons/ThLarge'
import {
  CARD_GRID_BACKGROUNDS,
  CARD_GRID_CARD_STYLES,
  CARD_GRID_COLUMNS,
  CARD_GRID_DEFAULTS,
  CARD_GRID_HEADING_ALIGNS,
  CARD_GRID_HEADING_SIZES,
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

type PathSegment = string | number | {_key: string}

/**
 * The Card Grid block a card field belongs to: the document walked along
 * the field's path up to the block (the path ends …, block, 'cards', card,
 * field). Undefined when the path cannot be followed.
 */
function cardGridBlockOf(document: unknown, path: readonly PathSegment[] | undefined): {cardStyle?: string} | undefined {
  if (!path || path.length < 3) return undefined
  let node: unknown = document
  for (const segment of path.slice(0, -3)) {
    if (node === null || typeof node !== 'object') return undefined
    if (typeof segment === 'object' && '_key' in segment) {
      node = Array.isArray(node) ? node.find((item) => (item as {_key?: string})?._key === segment._key) : undefined
    } else {
      node = (node as Record<string | number, unknown>)[segment as string | number]
    }
  }
  return node && typeof node === 'object' ? (node as {cardStyle?: string}) : undefined
}

const isImageStyle = (parent: unknown) => (parent as {cardStyle?: string} | undefined)?.cardStyle === 'image'

const isTitleBarStyle = (parent: unknown) => (parent as {cardStyle?: string} | undefined)?.cardStyle === 'titleBar'

const isResourceStyle = (parent: unknown) => (parent as {cardStyle?: string} | undefined)?.cardStyle === 'resource'

const isStoryStyle = (parent: unknown) => (parent as {cardStyle?: string} | undefined)?.cardStyle === 'story'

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
 * cards on /features/api-integrations ("White card, centred"), the OTA
 * partner list on /features/channel-management ("Plain, left aligned") and
 * the two customer stories on the industry pages ("Story"), and on the
 * solution pages the value cards ("Image card") and customer quotes ("Story"
 * with a quoter name).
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
      description: 'Shown as an H2. Optional only for cards with a navy title bar that continue the section above.',
      validation: (Rule) =>
        Rule.max(CARD_GRID_LIMITS.headingMax).custom((value, context) =>
          !value?.trim() && !isTitleBarStyle(context.parent) ? 'Add a heading: the section is not shown without one.' : true,
        ),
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
              title: 'Icon, logo or picture',
              type: 'image',
              description:
                'Optional. Shown in a 64 x 64 box; square SVG or PNG works best. Story style: the customer logo, in a 148 x 80 box. Image card: a wide picture across the top of the card, 832 x 440 or larger (shown at 416 x 220). Use the same kind of image on every card.',
              options: {hotspot: true},
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Alt text',
                  type: 'string',
                  description:
                    'Leave empty when the title already names it (e.g. a partner logo above the partner name). Story style: the customer name (e.g. "Treeclimb"), unless the headline already names the customer.',
                }),
              ],
            }),
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              description: 'Optional small line above the title, e.g. "Most popular". Card with a navy title bar: the text in the bar, e.g. "New to ROLLER?".',
              validation: (Rule) => Rule.max(CARD_GRID_LIMITS.labelMax),
            }),
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              description: `Shown as an H3, e.g. "API Lite" or "Viator" (up to ${CARD_GRID_LIMITS.titleMax} characters). Story style: the headline, e.g. "TreeClimb automates 90% of transactions…" or a customer quote (up to ${CARD_GRID_LIMITS.storyTitleMax}). With a quoter name it is shown as a quotation, not a heading.`,
              validation: (Rule) =>
                Rule.required().custom((value: string | undefined, context) => {
                  const block = cardGridBlockOf(context.document, context.path as PathSegment[] | undefined)
                  // If the block cannot be found, use the larger limit rather than block a save.
                  const max =
                    !block || block.cardStyle === 'story' ? CARD_GRID_LIMITS.storyTitleMax : CARD_GRID_LIMITS.titleMax
                  return value && value.length > max ? `Keep it to ${max} characters or fewer.` : true
                }),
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
              name: 'quoterName',
              title: 'Quoter name',
              type: 'string',
              description: 'Optional. Who said it, e.g. "Elyss Larkham". The title is then a customer quote.',
              hidden: ({document, path}) =>
                !isStoryStyle(cardGridBlockOf(document, path as PathSegment[])),
              validation: (Rule) =>
                Rule.max(CARD_GRID_LIMITS.quoterNameMax).custom((value, context) => {
                  const parent = context.parent as {quoterPosition?: string} | undefined
                  // Both fields are hidden outside the Story style, so don't block publishing there.
                  const block = cardGridBlockOf(context.document, (context.path ?? []) as PathSegment[])
                  return isStoryStyle(block) && parent?.quoterPosition && !value
                    ? 'Add a name: the position is only shown under a name.'
                    : true
                }),
            }),
            defineField({
              name: 'quoterPosition',
              title: 'Quoter position',
              type: 'string',
              description: 'Optional. Role and company, e.g. "General Manager, THE LUME". Shown under the name.',
              hidden: ({document, path}) =>
                !isStoryStyle(cardGridBlockOf(document, path as PathSegment[])),
              validation: (Rule) => Rule.max(CARD_GRID_LIMITS.quoterPositionMax),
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
        'White card: rounded white cards, everything centred (API plans). Plain: no card, left aligned, image in a light blue tile (OTA partners). Story: red rule on the left, customer logo, bold headline and a link with a red arrow (industry pages; use 2 per row and left heading alignment); add a quoter name for a customer quote. Image card: a wide picture on top, title, text and a text link, on a white card or a navy one on dark blue (solution pages; use 3 per row and left heading alignment). Navy title bar: the label in a bar across the top, then icon, title, text and link. Resource card: centred, with a large title and a red arrow link (professional services page; use 2 per row for both).',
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
      description: 'How every card link looks. Story and resource cards always use a link with a red arrow circle, image cards a text link with a small arrow.',
      hidden: ({parent}) => isStoryStyle(parent) || isImageStyle(parent) || isResourceStyle(parent),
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
      description: 'On wide screens. Tablets show 2 and phones 1. A short last row is centred for white cards. Story cards: 2. Image cards: 3.',
      options: {
        list: toSanityList(CARD_GRID_COLUMNS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: CARD_GRID_DEFAULTS.columns,
      validation: (Rule) =>
        Rule.custom((value: string | undefined, context) =>
          isStoryStyle(context.parent) && (value ?? CARD_GRID_DEFAULTS.columns) !== '2'
            ? 'Story cards are designed two per row (live industry pages).'
            : isImageStyle(context.parent) && (value ?? CARD_GRID_DEFAULTS.columns) === '4'
              ? 'Image cards are designed three per row (live solution pages); four leaves little room for text.'
              : true,
        ).warning(),
    }),
    defineField({
      name: 'headingAlign',
      title: 'Heading alignment',
      type: 'string',
      group: 'layout',
      description: 'Eyebrow, heading and text. Story cards: left.',
      options: {
        list: toSanityList(CARD_GRID_HEADING_ALIGNS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: CARD_GRID_DEFAULTS.headingAlign,
      validation: (Rule) =>
        Rule.custom((value: string | undefined, context) =>
          isStoryStyle(context.parent) && (value ?? CARD_GRID_DEFAULTS.headingAlign) !== 'left'
            ? 'Story cards are designed with the heading on the left (live industry pages).'
            : true,
        ).warning(),
    }),
    defineField({
      name: 'headingSize',
      title: 'Heading size',
      type: 'string',
      group: 'layout',
      description: 'Heading and eyebrow. Medium is the size above the image cards on the live Enterprise and Multi-venue pages.',
      options: {
        list: toSanityList(CARD_GRID_HEADING_SIZES),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: CARD_GRID_DEFAULTS.headingSize,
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
