import {defineType, defineField, type PreviewValue} from 'sanity'
import {sectionBodyText} from './sectionBodyText'

/**
 * Feature Introduction - introduces one new capability on a product launch page (ADD-09, BLK-24)
 * Live module: feature-introduction
 */

const introImage = {
  type: 'object',
  name: 'featureIntroductionImage',
  title: 'Image',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'decorative',
      title: 'Decorative Image',
      type: 'boolean',
      description: 'Tick only if the image adds no information. Alt text is then hidden and not needed.',
      initialValue: false,
      hidden: ({parent}) => !parent?.image,
    }),
    defineField({
      name: 'alt',
      title: 'Alt Text',
      type: 'string',
      description: 'Describe the image.',
      hidden: ({parent}) => !parent?.image || parent?.decorative === true,
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const parent = context.parent as {image?: unknown; decorative?: boolean}
          if (parent?.decorative === true) return true
          if (!value) return 'Alt text is required unless the image is marked decorative'
          return true
        }),
    }),
  ],
  preview: {
    select: {
      alt: 'alt',
      media: 'image',
    },
    prepare({alt, media}: {alt?: string; media?: PreviewValue['media']}) {
      return {
        title: alt || 'Image',
        media,
      }
    },
  },
}

export default defineType({
  name: 'featureIntroduction',
  title: 'Feature Introduction',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      description: 'Theme line above the feature name.',
    }),
    defineField({
      name: 'featureName',
      title: 'Feature Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tag',
      title: 'Tag',
      type: 'string',
      description: 'Short category tag, for example "Visitor growth".',
      validation: (Rule) => Rule.max(24),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      description: 'The description.',
      of: sectionBodyText,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [introImage],
      validation: (Rule) => Rule.max(3),
    }),
    defineField({
      name: 'link',
      title: 'Link',
      type: 'btn',
      description: 'Optional link to the feature page. If both are set, Link wins over Feature Page.',
    }),
    defineField({
      name: 'featureRef',
      title: 'Feature Page',
      type: 'reference',
      description:
        'Optional: link the feature page by reference rather than a typed URL. If both are set, Link wins.',
      to: [{type: 'feature'}],
    }),
  ],
  preview: {
    select: {
      featureName: 'featureName',
      tag: 'tag',
      media: 'images.0.image',
    },
    prepare({featureName, tag, media}) {
      return {
        title: featureName || 'Feature Introduction',
        subtitle: tag ? `Feature Introduction • ${tag}` : 'Feature Introduction',
        media,
      }
    },
  },
})
