import {defineArrayMember, defineField, defineType} from 'sanity'
import {ImagesIcon} from '@sanity/icons/Images'
import {PHOTO_STRIP_BACKGROUNDS, PHOTO_STRIP_LIMITS} from '../../../../astro-app/src/components/photoStrip/options'
import {toSanityList} from '../../../../astro-app/src/components/standaloneTwoColumn/options'
import {notOnEventPage, sectionSpaceFields} from './blockFields'

/** Photo Strip: rounded photos that drift past, edge to edge. Live /people-and-culture/careers-jobs. */
export default defineType({
  name: 'photoStripBlock',
  title: 'Photo Strip',
  type: 'object',
  icon: ImagesIcon,
  description: 'A row of photos across the whole page that moves slowly to the left.',
  fields: [
    defineField({
      name: 'label',
      title: 'Name for screen readers',
      type: 'string',
      description: 'Not shown on the page, e.g. "Life at ROLLER in photos".',
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: 'photos',
      title: 'Photos',
      type: 'array',
      description: 'All photos show at the same height, at their own width.',
      validation: (Rule) => Rule.required().min(PHOTO_STRIP_LIMITS.min).max(PHOTO_STRIP_LIMITS.max),
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt text',
              type: 'string',
              description: 'Describe the photo in a few words.',
              validation: (Rule) => Rule.required(),
            }),
          ],
        }),
      ],
      options: {layout: 'grid'},
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      hidden: notOnEventPage,
      options: {list: toSanityList(PHOTO_STRIP_BACKGROUNDS), layout: 'radio', direction: 'horizontal'},
    }),
    ...sectionSpaceFields(),
  ],
  preview: {
    select: {photos: 'photos', media: 'photos.0'},
    prepare: ({photos, media}: {photos?: unknown[]; media?: never}) => ({
      title: `${photos?.length ?? 0} photos`,
      subtitle: 'Photo strip',
      media: media ?? ImagesIcon,
    }),
  },
})
