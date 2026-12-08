import {defineType, defineField, type PreviewValue} from 'sanity'

/**
 * Speaker List - hosts or speakers for an event or webinar (ADD-12, BLK-25)
 * Live module: hosts-section
 */

const speakerItem = {
  type: 'object',
  name: 'speakerListSpeaker',
  title: 'Speaker',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      description: 'Role and company.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'decorative',
      title: 'Decorative Photo',
      type: 'boolean',
      description: 'Tick only if the photo adds no information. Alt text is then hidden and not needed.',
      initialValue: false,
      hidden: ({parent}) => !parent?.photo,
    }),
    defineField({
      name: 'alt',
      title: 'Photo Alt Text',
      type: 'string',
      description: 'Describe the photo, usually the speaker name.',
      hidden: ({parent}) => !parent?.photo || parent?.decorative === true,
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const parent = context.parent as {photo?: unknown; decorative?: boolean}
          if (parent?.photo && parent?.decorative !== true && !value) {
            return 'Alt text is required when a photo is set'
          }
          return true
        }),
    }),
  ],
  preview: {
    select: {
      name: 'name',
      role: 'role',
      media: 'photo',
    },
    prepare({name, role, media}: {name?: string; role?: string; media?: PreviewValue['media']}) {
      return {
        title: name || 'Untitled speaker',
        subtitle: role || '',
        media,
      }
    },
  },
}

export default defineType({
  name: 'speakerList',
  title: 'Speaker List',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      initialValue: 'Your speakers',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'speakers',
      title: 'Speakers',
      type: 'array',
      of: [speakerItem],
      validation: (Rule) => Rule.required().min(1).max(12),
    }),
  ],
  preview: {
    select: {
      heading: 'heading',
      speakers: 'speakers',
    },
    prepare({heading, speakers}) {
      const count = speakers?.length || 0
      return {
        title: heading || 'Speaker List',
        subtitle: `Speaker List • ${count} speaker${count !== 1 ? 's' : ''}`,
      }
    },
  },
})
