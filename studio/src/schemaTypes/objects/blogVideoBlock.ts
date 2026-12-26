import {defineType, defineField} from 'sanity'
import {blogStyleField} from './blogStyleField'

/**
 * Blog Video Block - inline video embed for blog posts
 * Supports Wistia, YouTube, Vimeo and HubSpot-hosted videos
 */

export default defineType({
  name: 'blogVideoBlock',
  title: 'Video Block',
  type: 'object',
  icon: () => '🎬',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'Give this block a name (only visible in the editor)',
    }),
    defineField({
      name: 'videoType',
      title: 'Video Platform',
      type: 'string',
      options: {
        list: [
          {title: 'Wistia', value: 'wistia'},
          {title: 'YouTube', value: 'youtube'},
          {title: 'Vimeo', value: 'vimeo'},
          {title: 'HubSpot', value: 'hubspot'},
        ],
        layout: 'radio',
      },
      initialValue: 'wistia',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'videoId',
      title: 'Video ID',
      type: 'string',
      description:
        'The video ID (e.g., "9r44t44kxz" for Wistia, "dQw4w9WgXcQ" for YouTube, "212658605588" for HubSpot)',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Video Title',
      type: 'string',
      description: 'Optional title displayed above the video',
    }),
    defineField({
      name: 'aspectRatio',
      title: 'Aspect Ratio',
      type: 'string',
      description: 'Width and height as two numbers, for example "16:9", "4:3" or "1:1".',
      validation: (Rule) => Rule.regex(/^\d+:\d+$/, {name: 'width:height'}),
      initialValue: '16:9',
    }),
    defineField({
      name: 'maxWidth',
      title: 'Max Width',
      type: 'string',
      description: 'Maximum width (e.g., "540px", "100%")',
      initialValue: '100%',
    }),
    defineField({
      name: 'autoplay',
      title: 'Autoplay',
      type: 'boolean',
      description: 'Start playing automatically (muted)',
      initialValue: false,
    }),
    blogStyleField(),
  ],
  preview: {
    select: {
      label: 'label',
      videoType: 'videoType',
      videoId: 'videoId',
      title: 'title',
    },
    prepare({label, videoType, videoId, title}) {
      const platform = videoType === 'wistia' ? '🎬 Wistia' : 
                       videoType === 'youtube' ? '▶️ YouTube' : 
                       videoType === 'vimeo' ? '🎥 Vimeo' :
                       videoType === 'hubspot' ? '🎬 HubSpot' : '📹 Video'
      return {
        title: label || title || `${platform} Video`,
        subtitle: videoId ? `${platform}: ${videoId}` : 'No video ID set',
      }
    },
  },
})

