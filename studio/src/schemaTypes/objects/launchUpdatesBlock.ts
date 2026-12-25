import {defineArrayMember, defineField, defineType} from 'sanity'
import {ThListIcon} from '@sanity/icons/ThList'
import {
  LAUNCH_DEFAULTS,
  LAUNCH_GROUP_ICONS,
  LAUNCH_LIMITS,
  LAUNCH_UPDATES_LAYOUTS,
  toSanityList,
} from '../../../../astro-app/src/components/launch/options'
import {LINK_PATTERN} from './blockFields'
import {launchBodyField} from './launchFields'

/** Launch Updates: groups of links to release notes. */
export default defineType({
  name: 'launchUpdatesBlock',
  title: 'Launch Updates',
  type: 'object',
  icon: ThListIcon,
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
      name: 'layout',
      title: 'Layout',
      type: 'string',
      options: {list: toSanityList(LAUNCH_UPDATES_LAYOUTS), layout: 'radio'},
      initialValue: LAUNCH_DEFAULTS.updatesLayout,
    }),
    defineField({
      name: 'groups',
      title: 'Groups',
      type: 'array',
      validation: (Rule) => Rule.required().min(1).max(LAUNCH_LIMITS.groupsMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'launchUpdateGroup',
          title: 'Group',
          fields: [
            defineField({
              name: 'title',
              title: 'Name',
              type: 'string',
              description: 'e.g. "Visitor growth".',
              validation: (Rule) => Rule.required().max(40),
            }),
            defineField({
              name: 'icon',
              title: 'Icon after the name',
              type: 'string',
              description: 'Only shows in the columns layout.',
              options: {
                list: toSanityList(LAUNCH_GROUP_ICONS),
                layout: 'radio',
                direction: 'horizontal',
              },
            }),
            defineField({
              name: 'links',
              title: 'Links',
              type: 'array',
              validation: (Rule) => Rule.required().min(1),
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'launchUpdateLink',
                  title: 'Link',
                  fields: [
                    defineField({
                      name: 'label',
                      title: 'Label',
                      type: 'string',
                      validation: (Rule) => Rule.required().max(80),
                    }),
                    defineField({
                      name: 'href',
                      title: 'Link',
                      type: 'string',
                      validation: (Rule) =>
                        Rule.required().regex(LINK_PATTERN, {
                          name: 'path starting with / or full URL',
                        }),
                    }),
                    defineField({
                      name: 'openInNewTab',
                      title: 'Open in new tab',
                      type: 'boolean',
                      initialValue: true,
                    }),
                  ],
                  preview: {select: {title: 'label', subtitle: 'href'}},
                }),
              ],
            }),
          ],
          preview: {
            select: {title: 'title', links: 'links'},
            prepare: ({title, links}) => ({
              title: title || 'Group',
              subtitle: `${Array.isArray(links) ? links.length : 0} links`,
            }),
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'title'},
    prepare: ({title}) => ({title: title || 'Launch Updates', subtitle: 'Launch updates'}),
  },
})
