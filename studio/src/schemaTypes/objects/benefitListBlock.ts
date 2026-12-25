import {defineArrayMember, defineField, defineType, type PreviewValue} from 'sanity'
import {imageWithAltField} from './webinarFields'
import {CheckmarkCircleIcon} from '@sanity/icons/CheckmarkCircle'
import {ThListIcon} from '@sanity/icons/ThList'
import {
  BENEFIT_LIST_BACKGROUNDS,
  BENEFIT_LIST_DEFAULTS,
  BENEFIT_LIST_DESIGNS,
  BENEFIT_LIST_HEADING_LEVELS,
  BENEFIT_LIST_IMAGE_HEIGHTS,
  BENEFIT_LIST_IMAGE_RATIO,
  BENEFIT_LIST_IMAGE_SIDES,
  BENEFIT_LIST_LIMITS,
  BENEFIT_LIST_PADDINGS,
  toSanityList,
} from '../../../../astro-app/src/components/benefitList/options'

/**
 * Accepts /path, http(s)://, mailto: and tel:. A path may not start with //
 * or /\ (browsers read both as another host). Same rule as the Card Grid.
 */
const LINK_PATTERN = /^(#[A-Za-z][\w-]*|\/(?![/\\])\S*|https?:\/\/\S+|mailto:\S+|tel:\S+)$/

type ImageValue = {
  asset?: {_ref?: string}
  crop?: {top?: number; bottom?: number; left?: number; right?: number}
}

/**
 * Width / height of the image after the editor's crop, read from the asset
 * id ("image-<hash>-1600x1067-jpg"), or undefined when it cannot be read.
 */
function croppedAspect(value: unknown): number | undefined {
  const image = value as ImageValue | undefined
  const match = image?.asset?._ref?.match(/-(\d+)x(\d+)-[a-z0-9]+$/)
  if (!match) return undefined
  const crop = image?.crop
  const width = Number(match[1]) * (1 - (crop?.left ?? 0) - (crop?.right ?? 0))
  const height = Number(match[2]) * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0))
  return width > 0 && height > 0 ? width / height : undefined
}

/** The block has a photo beside the benefits; without one they run across. */
function hasImage(parent: unknown): boolean {
  return Boolean((parent as {image?: ImageValue} | undefined)?.image?.asset)
}

function isCentered(parent: unknown): boolean {
  return (parent as {design?: string} | undefined)?.design === 'centered'
}

type BenefitItemValue = {icon?: {asset?: {_ref?: string}} | null}

/** The component shows the icon tile only when the icon has an asset. */
function hasIcon(item: BenefitItemValue | undefined): boolean {
  return Boolean(item?.icon?.asset?._ref)
}

/** [2] → "2", [2, 4] → "2 and 4", [1, 2, 4] → "1, 2 and 4". */
function listPositions(positions: number[]): string {
  return positions.length < 2
    ? positions.join('')
    : `${positions.slice(0, -1).join(', ')} and ${positions[positions.length - 1]}`
}

const PORTRAIT_ASPECT = BENEFIT_LIST_IMAGE_RATIO.width / BENEFIT_LIST_IMAGE_RATIO.height

/**
 * Benefit List: an optional eyebrow, a heading and an optional intro, then 2 to 4 benefits
 * (icon, title, text, link) in a 2 x 2 grid beside one image, or up to 4
 * across without an image. Live: the "Discover the benefits of …" section on
 * the industry pages and "We're invested in your success" on the solution
 * pages (results-list module). Replaces the old Results List
 * for new pages; the old block is unchanged.
 */
export default defineType({
  name: 'benefitListBlock',
  title: 'Benefit List',
  type: 'object',
  icon: ThListIcon,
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
      description: 'Optional short line above the heading. Never a heading. Live industry pages have none.',
      validation: (Rule) => Rule.max(BENEFIT_LIST_LIMITS.eyebrowMax),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      description: 'e.g. "Discover the benefits of modern, all-in-one adventure park management software".',
      validation: (Rule) => Rule.required().max(BENEFIT_LIST_LIMITS.headingMax),
    }),
    defineField({
      name: 'headingLevel',
      title: 'Heading level',
      type: 'string',
      group: 'content',
      description:
        'H2 for a page section (almost always). H3 only when this block sits under another section heading. The look stays the same; benefit titles are one level below.',
      options: {
        list: toSanityList(BENEFIT_LIST_HEADING_LEVELS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: BENEFIT_LIST_DEFAULTS.headingLevel,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'intro',
      title: 'Intro text',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Optional. One or two short sentences under the heading. Most industry pages have none.',
      validation: (Rule) =>
        Rule.max(BENEFIT_LIST_LIMITS.introRecommendedMax).warning(
          `Keep the intro under ${BENEFIT_LIST_LIMITS.introRecommendedMax} characters: the benefits below carry the detail.`,
        ),
    }),
    defineField({
      name: 'items',
      title: 'Benefits',
      type: 'array',
      group: 'content',
      description: `${BENEFIT_LIST_LIMITS.itemsMin} to ${BENEFIT_LIST_LIMITS.itemsMax} benefits (live always has ${BENEFIT_LIST_LIMITS.itemsMax}), shown in this order: two per row beside the image on wide screens, or all in one row without an image; one under the other on phones. Give every benefit an icon, or none.`,
      validation: (Rule) => [
        Rule.required().min(BENEFIT_LIST_LIMITS.itemsMin).max(BENEFIT_LIST_LIMITS.itemsMax),
        // An error, not a warning: a mix sets titles at different heights in
        // the 2 x 2 grid. Errors only block Publish, never typing or the
        // draft, so adding icons one by one is not interrupted.
        Rule.custom((items: BenefitItemValue[] | undefined) => {
          if (!Array.isArray(items)) return true
          const missing = items.flatMap((item, index) => (hasIcon(item) ? [] : [index + 1]))
          if (missing.length === 0 || missing.length === items.length) return true
          const which = missing.length === 1 ? `Benefit ${missing[0]} has` : `Benefits ${listPositions(missing)} have`
          return `${which} no icon. Give every benefit an icon, or remove them all: a mix puts the titles at different heights.`
        }),
        Rule.custom((items: unknown[] | undefined, context) =>
          hasImage(context.parent) &&
          Array.isArray(items) &&
          items.length >= BENEFIT_LIST_LIMITS.itemsMin &&
          items.length < BENEFIT_LIST_LIMITS.itemsMax
            ? `Live always shows ${BENEFIT_LIST_LIMITS.itemsMax}; with fewer, the image gets short.`
            : true,
        ).warning(),
      ],
      of: [
        defineArrayMember({
          type: 'object',
          name: 'benefitListItem',
          title: 'Benefit',
          icon: CheckmarkCircleIcon,
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'image',
              description:
                'Square SVG, shown at 48 x 48 in a light blue tile (use a navy icon), or a bright blue tile on the navy gradient (use a white or pale blue icon). Decorative: the title names the benefit, so it has no alt text. All benefits in the block have one, or none do.',
              options: {accept: 'image/svg+xml,image/png,image/webp'},
            }),
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              description: 'e.g. "Easy-to-use for both guests and staff".',
              validation: (Rule) => Rule.required().max(BENEFIT_LIST_LIMITS.itemTitleMax),
            }),
            defineField({
              name: 'text',
              title: 'Text',
              type: 'text',
              rows: 4,
              validation: (Rule) =>
                Rule.max(BENEFIT_LIST_LIMITS.itemTextRecommendedMax).warning(
                  `Keep it under ${BENEFIT_LIST_LIMITS.itemTextRecommendedMax} characters.`,
                ),
            }),
            defineField({
              name: 'linkLabel',
              title: 'Link label',
              type: 'string',
              description: 'e.g. "See for yourself". Shown with a red arrow. Needs a link too.',
              validation: (Rule) =>
                Rule.max(BENEFIT_LIST_LIMITS.linkLabelMax).custom((value, context) => {
                  const parent = context.parent as {linkHref?: string} | undefined
                  return parent?.linkHref && !value ? 'Add a label, or remove the link.' : true
                }),
            }),
            defineField({
              name: 'linkHref',
              title: 'Link',
              type: 'string',
              description: 'A path (/get-started, no trailing slash) or a full URL.',
              validation: (Rule) => [
                Rule.custom((value: string | undefined, context) => {
                  const parent = context.parent as {linkLabel?: string} | undefined
                  if (!value) return parent?.linkLabel ? 'Add a link, or remove the label.' : true
                  return LINK_PATTERN.test(value) ? true : 'Use a path starting with /, https://…, mailto: or tel:.'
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
            select: {title: 'title', subtitle: 'linkLabel', media: 'icon'},
            prepare({
              title,
              subtitle,
              media,
            }: {
              title?: string
              subtitle?: string
              media?: PreviewValue['media']
            }) {
              return {title: title || 'Benefit', subtitle, media: media || CheckmarkCircleIcon}
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      group: 'content',
      description:
        'Optional. One photo beside the benefits on tablets and desktops (hidden on phones, as live). Without it the benefits run across the full width. Use a portrait photo (3:4 or taller): it is cut to a 3:4 crop around the hotspot, then to the height of the benefits, with rounded corners.',
      hidden: ({parent}) => isCentered(parent),
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
          description: 'Describe the photo, e.g. "Child on a zipline". Required with an image.',
        }),
      ],
      // The centred layout hides the photo: nothing to check then.
      validation: (Rule) => [
        Rule.custom((value, context) => {
          const image = value as (ImageValue & {alt?: string}) | undefined
          if (!image?.asset || isCentered(context.parent) || image.alt?.trim()) return true
          return {message: 'Add alt text: without it the photo does not show.', path: ['alt']}
        }),
        Rule.custom((value, context) => {
          if (isCentered(context.parent)) return true
          const aspect = croppedAspect(value)
          return aspect !== undefined && aspect > PORTRAIT_ASPECT + 0.01
            ? 'This image (or its crop) is wider than 3:4. Only a narrow portrait slice around the hotspot will show; a portrait photo works better.'
            : true
        }).warning(),
      ],
    }),
    // No initial value: unset is the usual list.
    defineField({
      name: 'design',
      title: 'Layout',
      type: 'string',
      group: 'layout',
      description:
        'Leave empty for the usual list. Centred shows plain 40px icons and centred text in one row with lines between, as on the 2027 benchmark report. It has no image column and no links per benefit.',
      options: {list: toSanityList(BENEFIT_LIST_DESIGNS), layout: 'dropdown'},
    }),
    defineField({
      name: 'button',
      title: 'Button',
      type: 'object',
      group: 'content',
      description: 'Optional blue button under the benefits (centred layout only).',
      options: {collapsible: true, collapsed: true},
      hidden: ({parent}) => !isCentered(parent),
      // On the object, so a button kept from the centred layout does not block publishing once hidden.
      validation: (Rule) =>
        Rule.custom((value, context) => {
          if (!isCentered(context.parent)) return true
          const {label, href} = (value ?? {}) as {label?: string; href?: string}
          const max = BENEFIT_LIST_LIMITS.linkLabelMax
          if (href && !label) return {message: 'Add a label, or remove the link.', path: ['label']}
          if (label && label.length > max) return {message: `Use ${max} characters or fewer.`, path: ['label']}
          if (label && !href) return {message: 'Add a link, or remove the label.', path: ['href']}
          if (href && !LINK_PATTERN.test(href)) {
            return {message: 'Use #section-id, a path starting with /, https://…, mailto: or tel:.', path: ['href']}
          }
          return true
        }),
      fields: [
        defineField({
          name: 'label',
          title: 'Label',
          type: 'string',
        }),
        defineField({
          name: 'href',
          title: 'Link',
          type: 'string',
          description: 'A section on this page (#form), a path (/get-started, no trailing slash) or a full URL.',
        }),
      ],
    }),
    imageWithAltField({
      name: 'bandImage',
      title: 'Picture along the bottom',
      description:
        'Optional, centred layout only. Runs from edge to edge at the bottom of the section; the sides are cut on small screens.',
      group: 'content',
      hidden: ({parent}) => !isCentered(parent),
    }),
    defineField({
      name: 'imageSide',
      title: 'Image side',
      type: 'string',
      group: 'layout',
      description: 'On wide screens. Live: right.',
      options: {
        list: toSanityList(BENEFIT_LIST_IMAGE_SIDES),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: BENEFIT_LIST_DEFAULTS.imageSide,
      hidden: ({parent}) => !hasImage(parent) || isCentered(parent),
    }),
    // No initial value: unset follows the text, as every block before this option.
    defineField({
      name: 'imageHeight',
      title: 'Image height',
      type: 'string',
      group: 'layout',
      description: 'On wide screens. Leave empty to follow the height of the benefits.',
      options: {
        list: toSanityList(BENEFIT_LIST_IMAGE_HEIGHTS),
        layout: 'dropdown',
      },
      hidden: ({parent}) => !hasImage(parent) || isCentered(parent),
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      description:
        'Soft blue is the benefits band on the live industry pages. The navy gradient (solution pages) turns the text and links white and the icon tiles bright blue.',
      options: {
        list: toSanityList(BENEFIT_LIST_BACKGROUNDS),
        layout: 'radio',
      },
      initialValue: BENEFIT_LIST_DEFAULTS.background,
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(BENEFIT_LIST_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: BENEFIT_LIST_DEFAULTS.paddingTop,
    }),
    defineField({
      name: 'paddingBottom',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(BENEFIT_LIST_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: BENEFIT_LIST_DEFAULTS.paddingBottom,
    }),
  ],
  preview: {
    select: {heading: 'heading', items: 'items', media: 'image'},
    prepare({heading, items, media}: {heading?: string; items?: unknown[]; media?: PreviewValue['media']}) {
      const count = Array.isArray(items) ? items.length : 0
      return {
        title: heading || 'Benefit List',
        subtitle: ['Benefit list', count ? `${count} benefit${count === 1 ? '' : 's'}` : undefined]
          .filter(Boolean)
          .join(' · '),
        media: media || ThListIcon,
      }
    },
  },
})
