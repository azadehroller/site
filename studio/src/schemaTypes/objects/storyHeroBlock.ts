import {defineField, defineType} from 'sanity'
import {PlayIcon} from '@sanity/icons/Play'
import {STORY_LIMITS} from '../../../../astro-app/src/components/customerStory/options'
import {blockLinkField} from './blockFields'

/**
 * Story Hero: the page H1 over a silent background video, with a button that
 * opens the customer's full video in a popup. Customer stories only.
 */
export default defineType({
  name: 'storyHeroBlock',
  title: 'Story Hero',
  type: 'object',
  icon: PlayIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'video', title: 'Customer video'},
    {name: 'background', title: 'Background'},
  ],
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      description: 'The main heading of the page (H1).',
      validation: (Rule) => Rule.required().max(STORY_LIMITS.headingMax),
    }),
    defineField({name: 'text', title: 'Text', type: 'text', rows: 3, group: 'content'}),
    defineField({
      name: 'videoId',
      title: 'Wistia video ID',
      type: 'string',
      group: 'video',
      description: 'e.g. "bzawajavd7". Leave empty for no button.',
      validation: (Rule) => Rule.regex(/^[a-z0-9]+$/i, {name: 'Wistia video ID'}),
    }),
    defineField({
      name: 'watchLabel',
      title: 'Button label',
      type: 'string',
      group: 'video',
      initialValue: 'Watch their story',
      validation: (Rule) =>
        Rule.max(40).custom((value, context) => {
          const parent = context.parent as {videoId?: string} | undefined
          return parent?.videoId && !value ? 'Add a label for the button' : true
        }),
    }),
    defineField({
      name: 'endMessage',
      title: 'Message when the video ends',
      type: 'string',
      group: 'video',
      initialValue: 'Ready to grow your business?',
      validation: (Rule) => Rule.max(80),
    }),
    blockLinkField({name: 'endButton', title: 'Button when the video ends', group: 'video'}),
    defineField({
      name: 'posterImage',
      title: 'Background image',
      type: 'image',
      group: 'background',
      description:
        'Shows before the background video starts, and in its place when motion is reduced. Set the hotspot: it also keeps that part of the video in view on phones.',
      options: {hotspot: true},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'backgroundVideo',
      title: 'Background video (MP4)',
      type: 'file',
      group: 'background',
      description: 'Optional short loop without sound.',
      options: {accept: 'video/mp4'},
    }),
    defineField({
      name: 'backgroundVideoWebm',
      title: 'Background video (WebM)',
      type: 'file',
      group: 'background',
      description: 'Optional WebM version of the same loop. Browsers that support it use it first.',
      options: {accept: 'video/webm'},
    }),
  ],
  preview: {
    select: {title: 'heading', media: 'posterImage'},
    prepare: ({title, media}) => ({title: title || 'Story Hero', subtitle: 'Story hero', media: media || PlayIcon}),
  },
})
