import {defineType, defineField, type ValidationContext} from 'sanity'
import {sectionBodyText} from './sectionBodyText'

/**
 * Launch Card - a product launch summary card, or a notice card (ADD-10, BLK-24)
 * Live module: plc-card
 *
 * Variants:
 * - launch: eyebrow, title, text, feature list, image, CTA
 * - notice: eyebrow, title, text, CTA (no image, no feature list)
 */

/**
 * Reads the variant of the launch card that holds a nested feature field.
 * The field path ends with ['features', {_key}, <fieldName>], so the card is three segments up.
 * Returns undefined if the card cannot be found (treated as the default `launch` variant).
 */
function getEnclosingCardVariant(context: ValidationContext): string | undefined {
  const cardPath = (context.path ?? []).slice(0, -3)
  let node: unknown = context.document
  for (const segment of cardPath) {
    if (node === null || typeof node !== 'object') return undefined
    if (typeof segment === 'string') {
      node = (node as Record<string, unknown>)[segment]
    } else if (typeof segment === 'number') {
      node = Array.isArray(node) ? node[segment] : undefined
    } else if (segment && typeof segment === 'object' && '_key' in segment) {
      node = Array.isArray(node)
        ? node.find((item: unknown) => (item as {_key?: string} | null)?._key === segment._key)
        : undefined
    } else {
      return undefined
    }
  }
  if (node === null || typeof node !== 'object') return undefined
  const variant = (node as {variant?: unknown}).variant
  return typeof variant === 'string' ? variant : undefined
}

const launchFeature = {
  type: 'object',
  name: 'launchCardFeature',
  title: 'Feature',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      // Required for the launch variant only; the features list is hidden and ignored for notice.
      validation: (Rule) =>
        Rule.custom((value, context) => {
          if (getEnclosingCardVariant(context) === 'notice') return true
          if (!value) return 'Required'
          return true
        }),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'string',
      description: 'One line about the feature.',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      text: 'text',
    },
    prepare({title, text}: {title?: string; text?: string}) {
      return {
        title: title || 'Untitled feature',
        subtitle: text || '',
      }
    },
  },
}

export default defineType({
  name: 'launchCard',
  title: 'Launch Card',
  type: 'object',
  fields: [
    defineField({
      name: 'variant',
      title: 'Variant',
      type: 'string',
      description:
        'Notice shows no image or feature list. Features and image are ignored when the variant is Notice.',
      options: {
        list: [
          {title: 'Launch', value: 'launch'},
          {title: 'Notice', value: 'notice'},
        ],
        layout: 'radio',
      },
      initialValue: 'launch',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      description: 'For example the launch month.',
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'array',
      of: sectionBodyText,
    }),
    defineField({
      name: 'features',
      title: 'Features',
      type: 'array',
      of: [launchFeature],
      description: 'Launch variant only. Ignored when the variant is Notice.',
      hidden: ({parent}) => parent?.variant === 'notice',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const parent = context.parent as {variant?: string}
          if (parent?.variant === 'notice') return true
          if (Array.isArray(value) && value.length > 6) return 'At most 6 features'
          return true
        }),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      description: 'Launch variant only. Ignored when the variant is Notice.',
      options: {
        hotspot: true,
      },
      hidden: ({parent}) => parent?.variant === 'notice',
    }),
    defineField({
      name: 'decorative',
      title: 'Decorative Image',
      type: 'boolean',
      description: 'Tick only if the image adds no information. Alt text is then hidden and not needed.',
      initialValue: false,
      hidden: ({parent}) => parent?.variant === 'notice' || !parent?.image,
    }),
    defineField({
      name: 'alt',
      title: 'Image Alt Text',
      type: 'string',
      description: 'Describe the image.',
      hidden: ({parent}) =>
        parent?.variant === 'notice' || !parent?.image || parent?.decorative === true,
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const parent = context.parent as {variant?: string; image?: unknown; decorative?: boolean}
          if (parent?.variant !== 'notice' && parent?.image && parent?.decorative !== true && !value) {
            return 'Alt text is required when an image is set'
          }
          return true
        }),
    }),
    defineField({
      name: 'cta',
      title: 'Call to Action',
      type: 'btn',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      eyebrow: 'eyebrow',
      variant: 'variant',
      media: 'image',
    },
    prepare({title, eyebrow, variant, media}) {
      const variantLabel = variant === 'notice' ? 'Notice' : 'Launch'
      return {
        title: title || 'Launch Card',
        subtitle: eyebrow ? `${variantLabel} • ${eyebrow}` : variantLabel,
        media: variant === 'notice' ? undefined : media,
      }
    },
  },
})
