import {defineField, defineType} from 'sanity'
import {ImagesIcon} from '@sanity/icons/Images'
import {STORY_LIMITS} from '../../../../astro-app/src/components/customerStory/options'

/** Story Gallery: a row of photos that drifts across the page. Customer stories only. */
export default defineType({
  name: 'storyGalleryBlock',
  title: 'Story Gallery',
  type: 'object',
  icon: ImagesIcon,
  fields: [
    defineField({
      name: 'images',
      title: 'Photos',
      type: 'array',
      description: 'Shown 240px high (200px on phones), each at its own width.',
      options: {layout: 'grid'},
      of: [
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt text',
              type: 'string',
              description: 'Describe the photo for people who cannot see it.',
              validation: (Rule) => Rule.required(),
            }),
          ],
        },
      ],
      validation: (Rule) => Rule.required().min(STORY_LIMITS.galleryMin).max(STORY_LIMITS.galleryMax),
    }),
  ],
  preview: {
    select: {images: 'images', media: 'images.0'},
    prepare: ({images, media}) => ({
      title: 'Story Gallery',
      subtitle: `${images?.length ?? 0} photos`,
      media: media || ImagesIcon,
    }),
  },
})
