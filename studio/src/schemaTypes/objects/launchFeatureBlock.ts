import {defineArrayMember, defineField, defineType} from 'sanity'
import {StarIcon} from '@sanity/icons/Star'
import {
  LAUNCH_BUTTON_STYLES,
  LAUNCH_DEFAULTS,
  LAUNCH_EYEBROW_COLOURS,
  LAUNCH_LIMITS,
  LAUNCH_MEDIA_TYPES,
  LAUNCH_PHONE_TITLE_SIZES,
  LAUNCH_TEXT_SIZES,
  toSanityList,
} from '../../../../astro-app/src/components/launch/options'
import {LINK_PATTERN, blockImageField} from './blockFields'
import {launchBodyField, launchVideoField} from './launchFields'

type Context = {parent?: {mediaType?: string}}
const showsImage = ({parent}: Context) => parent?.mediaType === 'image'
const showsVideo = (context: Context) => !showsImage(context)

/** Launch Feature: one feature of a launch with a video or picture. */
export default defineType({
  name: 'launchFeatureBlock',
  title: 'Launch Feature',
  type: 'object',
  icon: StarIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'media', title: 'Video or image'},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      group: 'content',
      description: 'Short line above the title. Shows in capitals.',
      validation: (Rule) => Rule.max(LAUNCH_LIMITS.eyebrowMax),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required().max(LAUNCH_LIMITS.titleMax),
    }),
    defineField({
      name: 'tag',
      title: 'Tag beside the title',
      type: 'string',
      group: 'content',
      description: 'e.g. "Visitor growth".',
      validation: (Rule) => Rule.max(LAUNCH_LIMITS.tagMax),
    }),
    {...launchBodyField(), group: 'content'},
    defineField({
      name: 'buttons',
      title: 'Buttons',
      type: 'array',
      group: 'content',
      validation: (Rule) => Rule.max(LAUNCH_LIMITS.buttonsMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'launchButton',
          title: 'Button',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (Rule) => Rule.required().max(40),
            }),
            defineField({
              name: 'href',
              title: 'Link',
              type: 'string',
              description: 'A path (/features/capital, no trailing slash) or a full URL.',
              validation: (Rule) =>
                Rule.required().regex(LINK_PATTERN, {name: 'path starting with / or full URL'}),
            }),
            defineField({
              name: 'openInNewTab',
              title: 'Open in new tab',
              type: 'boolean',
              initialValue: false,
            }),
            defineField({
              name: 'style',
              title: 'Style',
              type: 'string',
              options: {
                list: toSanityList(LAUNCH_BUTTON_STYLES),
                layout: 'radio',
                direction: 'horizontal',
              },
              initialValue: LAUNCH_DEFAULTS.buttonStyle,
            }),
          ],
          preview: {select: {title: 'label', subtitle: 'href'}},
        }),
      ],
    }),
    defineField({
      name: 'highlights',
      title: 'Highlights',
      type: 'array',
      group: 'content',
      description: 'Optional row of three points under the video or image.',
      validation: (Rule) => Rule.max(LAUNCH_LIMITS.highlightsMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'launchHighlight',
          title: 'Highlight',
          fields: [
            blockImageField({
              name: 'icon',
              title: 'Icon',
              description: '48 x 48 px, SVG or PNG.',
              altHelp: 'Not shown: the icon is decoration.',
            }),
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required().max(60),
            }),
            defineField({name: 'text', title: 'Text', type: 'text', rows: 3}),
          ],
          preview: {select: {title: 'title', subtitle: 'text', media: 'icon'}},
        }),
      ],
    }),
    defineField({
      name: 'mediaType',
      title: 'Show',
      type: 'string',
      group: 'media',
      options: {list: toSanityList(LAUNCH_MEDIA_TYPES), layout: 'radio', direction: 'horizontal'},
      initialValue: LAUNCH_DEFAULTS.mediaType,
    }),
    {...launchVideoField(), group: 'media', hidden: showsImage},
    {
      ...blockImageField({
        name: 'image',
        title: 'Image',
        description: 'Best at 2624 px wide.',
        altHelp: 'Describe the image for people who cannot see it.',
        altRequired: true,
      }),
      group: 'media',
      hidden: showsVideo,
    },
    {
      ...blockImageField({
        name: 'phoneImage',
        title: 'Image on phones',
        description: 'Optional. Replaces the image below 768px.',
        altHelp: 'Not used: phones get the alt text of the main image.',
      }),
      group: 'media',
      hidden: showsVideo,
    },
    defineField({
      name: 'eyebrowColour',
      title: 'Eyebrow colour',
      type: 'string',
      group: 'layout',
      options: {list: toSanityList(LAUNCH_EYEBROW_COLOURS), layout: 'radio'},
      initialValue: LAUNCH_DEFAULTS.eyebrowColour,
    }),
    defineField({
      name: 'textSize',
      title: 'Text size',
      type: 'string',
      group: 'layout',
      options: {list: toSanityList(LAUNCH_TEXT_SIZES), layout: 'radio'},
      initialValue: LAUNCH_DEFAULTS.textSize,
    }),
    defineField({
      name: 'phoneTitle',
      title: 'Title on phones',
      type: 'text',
      rows: 3,
      group: 'layout',
      description:
        'Optional. The same title with your own line breaks, so the tag fits beside it on small phones.',
      validation: (Rule) => Rule.max(LAUNCH_LIMITS.titleMax),
    }),
    defineField({
      name: 'phoneTitleSize',
      title: 'Title size on phones',
      type: 'string',
      group: 'layout',
      options: {list: toSanityList(LAUNCH_PHONE_TITLE_SIZES), layout: 'radio'},
      initialValue: LAUNCH_DEFAULTS.phoneTitleSize,
    }),
  ],
  preview: {
    select: {title: 'title', tag: 'tag', poster: 'video.poster', image: 'image', mediaType: 'mediaType'},
    prepare: ({title, tag, poster, image, mediaType}) => ({
      title: title || 'Launch Feature',
      subtitle: ['Launch feature', tag].filter(Boolean).join(' · '),
      media: (mediaType === 'image' ? image : poster) || StarIcon,
    }),
  },
})
