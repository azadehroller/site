import {defineArrayMember, defineField, defineType} from 'sanity'
import {BarChartIcon} from '@sanity/icons/BarChart'
import {
  LAUNCH_DEFAULTS,
  LAUNCH_LIMITS,
  LAUNCH_REPORTS_SPACES,
  toSanityList,
} from '../../../../astro-app/src/components/launch/options'
import {blockImageField, blockLinkField} from './blockFields'
import {launchBodyField} from './launchFields'

/** Launch Reports: dark blue section that points to the research reports. */
export default defineType({
  name: 'launchReportsBlock',
  title: 'Launch Reports',
  type: 'object',
  icon: BarChartIcon,
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      description: 'Short line above the title. Shows in capitals.',
      validation: (Rule) => Rule.max(LAUNCH_LIMITS.eyebrowMax),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required().max(LAUNCH_LIMITS.titleMax),
    }),
    launchBodyField(),
    defineField({
      name: 'reports',
      title: 'Reports',
      type: 'array',
      validation: (Rule) => Rule.max(LAUNCH_LIMITS.reportsMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'launchReport',
          title: 'Report',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required().max(LAUNCH_LIMITS.titleMax),
            }),
            blockLinkField({name: 'link', title: 'Link'}),
          ],
          preview: {select: {title: 'title', subtitle: 'link.href'}},
        }),
      ],
    }),
    blockImageField({
      name: 'bandImage',
      title: 'Picture band',
      description: 'Optional. Full width across the top. Best at 3840 x 560 px.',
      altHelp: 'Describe the image, or leave empty when it is decoration.',
    }),
    blockImageField({
      name: 'phoneBandImage',
      title: 'Picture band on phones',
      description: 'Optional. Replaces the picture band below 768px. Best at 864 x 560 px.',
      altHelp: 'Not used: phones get the alt text of the main image.',
    }),
    defineField({
      name: 'spaceAbove',
      title: 'Space above the text',
      type: 'string',
      options: {list: toSanityList(LAUNCH_REPORTS_SPACES), layout: 'radio', direction: 'horizontal'},
      initialValue: LAUNCH_DEFAULTS.reportsSpace,
      hidden: ({parent}) => Boolean(parent?.bandImage?.asset),
    }),
  ],
  preview: {
    select: {title: 'title', media: 'bandImage'},
    prepare: ({title, media}) => ({
      title: title || 'Launch Reports',
      subtitle: 'Launch reports',
      media: media || BarChartIcon,
    }),
  },
})
