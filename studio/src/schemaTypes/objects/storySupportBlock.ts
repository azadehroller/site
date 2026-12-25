import {defineArrayMember, defineField, defineType} from 'sanity'
import {EarthGlobeIcon} from '@sanity/icons/EarthGlobe'
import {STORY_LIMITS} from '../../../../astro-app/src/components/customerStory/options'
import {storyFigureMember} from './storyFigureMember'

/**
 * Story Support: "We're here for you", up to three reasons with icons, and
 * ROLLER's figures over a globe. Customer stories only.
 */
export default defineType({
  name: 'storySupportBlock',
  title: 'Story Support',
  type: 'object',
  icon: EarthGlobeIcon,
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      initialValue: 'Built to grow with you',
      description: 'Small line above the heading. Always shown in capitals.',
      validation: (Rule) => Rule.max(STORY_LIMITS.eyebrowMax),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      initialValue: 'We’re here for you',
      validation: (Rule) => Rule.required().max(STORY_LIMITS.headingMax),
    }),
    defineField({
      name: 'items',
      title: 'Reasons',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'storySupportItem',
          title: 'Reason',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'image',
              description: 'Square SVG with a blue background, shown at 48px. Decorative: it needs no alt text.',
              options: {accept: 'image/svg+xml'},
            }),
            defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required().max(60)}),
            defineField({name: 'text', title: 'Text', type: 'text', rows: 3, validation: (Rule) => Rule.max(200)}),
          ],
          preview: {select: {title: 'title', subtitle: 'text', media: 'icon'}},
        }),
      ],
      validation: (Rule) => Rule.max(STORY_LIMITS.supportItemsMax),
    }),
    defineField({
      name: 'stats',
      title: 'Figures',
      type: 'array',
      description: 'Typed here: they do not follow the Global Stats document.',
      of: [storyFigureMember('storySupportStat', 'Figure', {figure: '8m bookings', label: 'created every month'})],
      validation: (Rule) => Rule.max(STORY_LIMITS.supportStatsMax),
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title: title || 'Story Support', subtitle: 'Story support', media: EarthGlobeIcon}),
  },
})
