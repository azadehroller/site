import {defineField, defineType} from 'sanity'
import {ImageIcon} from '@sanity/icons/Image'
import {
  IMAGE_BAND_BACKGROUNDS,
  IMAGE_BAND_DEFAULTS,
  IMAGE_BAND_FITS,
  IMAGE_BAND_SPACE_BELOW,
  toSanityList,
} from '../../../../astro-app/src/components/imageBand/options'
import {imageWithAltField} from './webinarFields'

/** Image Band: one picture from edge to edge, between two sections. */
export default defineType({
  name: 'imageBandBlock',
  title: 'Image Band',
  type: 'object',
  icon: ImageIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    {
      ...imageWithAltField({
        name: 'image',
        title: 'Image',
        group: 'content',
        description: 'Fills the whole width. Upload it at least 2880px wide.',
      }),
      validation: (Rule) => Rule.required().assetRequired(),
    },
    defineField({
      name: 'phoneImage',
      title: 'Image on phones (optional)',
      type: 'image',
      group: 'content',
      description:
        'Shown below 768px instead. It uses the alt text above, so show the same content.',
      options: {hotspot: true},
    }),
    defineField({
      name: 'fit',
      title: 'On screens narrower than 1440px',
      type: 'string',
      group: 'layout',
      options: {list: toSanityList(IMAGE_BAND_FITS), layout: 'radio'},
      initialValue: IMAGE_BAND_DEFAULTS.fit,
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      description:
        'Shows through a transparent image and in the space below. Match the section above.',
      options: {list: toSanityList(IMAGE_BAND_BACKGROUNDS), layout: 'radio'},
      initialValue: IMAGE_BAND_DEFAULTS.background,
    }),
    defineField({
      name: 'spaceBelow',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(IMAGE_BAND_SPACE_BELOW),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: IMAGE_BAND_DEFAULTS.spaceBelow,
    }),
  ],
  preview: {
    select: {title: 'image.alt', media: 'image'},
    prepare: ({title, media}) => ({
      title: title || 'Image Band',
      subtitle: 'Image band',
      media: media || ImageIcon,
    }),
  },
})
