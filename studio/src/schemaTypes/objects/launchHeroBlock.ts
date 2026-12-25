import {defineField, defineType} from 'sanity'
import {RocketIcon} from '@sanity/icons/Rocket'
import {
  LAUNCH_DEFAULTS,
  LAUNCH_HERO_TEXT_WIDTHS,
  LAUNCH_LIMITS,
  toSanityList,
} from '../../../../astro-app/src/components/launch/options'
import {launchBodyField, launchVideoField} from './launchFields'

/** Launch Hero: large title, two light lines beside it, text and a video. */
export default defineType({
  name: 'launchHeroBlock',
  title: 'Launch Hero',
  type: 'object',
  icon: RocketIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'The main heading of the page (H1). Shows in capitals.',
      initialValue: 'Product Launch',
      validation: (Rule) => Rule.required().max(LAUNCH_LIMITS.titleMax),
    }),
    defineField({
      name: 'sideLine1',
      title: 'Right side, line 1',
      type: 'string',
      description: 'Large light text, e.g. "November".',
      validation: (Rule) => Rule.max(12),
    }),
    defineField({
      name: 'sideLine2',
      title: 'Right side, line 2',
      type: 'string',
      description: 'Large light text, e.g. "2026".',
      validation: (Rule) => Rule.max(12),
    }),
    launchBodyField(),
    defineField({
      name: 'textWidth',
      title: 'Where the text sits',
      type: 'string',
      description: 'On large screens. Use wide for a longer text.',
      options: {list: toSanityList(LAUNCH_HERO_TEXT_WIDTHS), layout: 'radio'},
      initialValue: LAUNCH_DEFAULTS.heroTextWidth,
    }),
    launchVideoField({description: 'Optional. Leave empty for no video.'}),
  ],
  preview: {
    select: {title: 'title', line1: 'sideLine1', line2: 'sideLine2', media: 'video.poster'},
    prepare: ({title, line1, line2, media}) => ({
      title: [title, line1, line2].filter(Boolean).join(' ') || 'Launch Hero',
      subtitle: 'Launch hero',
      media: media || RocketIcon,
    }),
  },
})
