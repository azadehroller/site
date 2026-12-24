import {defineField, defineType} from 'sanity'
import {PlayIcon} from '@sanity/icons/Play'
import {
  WEBINAR_DEFAULTS,
  WEBINAR_HERO_BACKGROUNDS,
  WEBINAR_HERO_DESIGNS,
  WEBINAR_HERO_H1,
  WEBINAR_HERO_SPACE_BELOW,
  WEBINAR_LIMITS,
  WEBINAR_VIDEO_MODES,
  toSanityList,
} from '../../../../astro-app/src/components/webinar/options'
import {standaloneTwoColumnBodyMember} from './standaloneTwoColumnBlock'
import {formButtonField, imageWithAltField} from './webinarFields'

const isStream = ({parent}: {parent?: {design?: string}}) => parent?.design === 'lightStream'

/**
 * Webinar Hero: the centred intro of the webinar pages, with a button that
 * opens a sign-up form in a popup, an image, or a Wistia video.
 */
export default defineType({
  name: 'webinarHeroBlock',
  title: 'Webinar Hero',
  type: 'object',
  icon: PlayIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    imageWithAltField({
      name: 'logo',
      title: 'Logo',
      group: 'content',
      description: 'Shows above the heading, up to 40px high.',
      hidden: (context) => !isStream(context),
    }),
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      group: 'content',
      description: 'Optional short red line above the heading, e.g. "WATCH THE WEBINAR".',
      validation: (Rule) => Rule.max(WEBINAR_LIMITS.eyebrowMax),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Text',
      type: 'array',
      group: 'content',
      of: [standaloneTwoColumnBodyMember({headings: false})],
    }),
    formButtonField({group: 'content'}),
    imageWithAltField({name: 'image', title: 'Image', group: 'content', description: 'Shows under the button.'}),
    defineField({
      name: 'imageWidth',
      title: 'Largest image width (px)',
      type: 'number',
      group: 'content',
      description: 'Leave empty for the full text width (1312px).',
      hidden: ({parent}) => !parent?.image?.asset,
      validation: (Rule) => Rule.integer().min(100).max(1312),
    }),
    defineField({
      name: 'video',
      title: 'Video',
      type: 'object',
      group: 'content',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({
          name: 'wistiaId',
          title: 'Wistia video ID',
          type: 'string',
          description: 'e.g. "3cqxn62yer". Leave empty for no video.',
          validation: (Rule) => Rule.regex(/^[a-z0-9]+$/i, {name: 'Wistia video ID'}),
        }),
        defineField({
          name: 'mode',
          title: 'How it plays',
          type: 'string',
          options: {list: toSanityList(WEBINAR_VIDEO_MODES), layout: 'radio'},
          initialValue: WEBINAR_DEFAULTS.videoMode,
        }),
      ],
    }),
    defineField({
      name: 'design',
      title: 'Design',
      type: 'string',
      group: 'layout',
      options: {list: toSanityList(WEBINAR_HERO_DESIGNS), layout: 'radio'},
      initialValue: WEBINAR_DEFAULTS.heroDesign,
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      options: {list: toSanityList(WEBINAR_HERO_BACKGROUNDS), layout: 'radio'},
      initialValue: WEBINAR_DEFAULTS.heroBackground,
      hidden: isStream,
    }),
    defineField({
      name: 'h1',
      title: 'Main heading of the page (H1)',
      type: 'string',
      group: 'layout',
      description: 'Use Heading on new pages. The others copy two pages of the old site.',
      options: {list: toSanityList(WEBINAR_HERO_H1), layout: 'radio'},
      initialValue: WEBINAR_DEFAULTS.heroH1,
    }),
    defineField({
      name: 'spaceBelow',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(WEBINAR_HERO_SPACE_BELOW),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: WEBINAR_DEFAULTS.heroSpaceBelow,
    }),
  ],
  preview: {
    select: {title: 'heading', eyebrow: 'eyebrow', media: 'image'},
    prepare: ({title, eyebrow, media}) => ({
      title: title || 'Webinar Hero',
      subtitle: ['Webinar hero', eyebrow].filter(Boolean).join(' · '),
      media: media || PlayIcon,
    }),
  },
})
