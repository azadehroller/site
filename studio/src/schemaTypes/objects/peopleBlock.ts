import {defineArrayMember, defineField, defineType} from 'sanity'
import {UsersIcon} from '@sanity/icons/Users'
import {
  PEOPLE_DESIGNS,
  WEBINAR_DEFAULTS,
  WEBINAR_LIMITS,
  toSanityList,
} from '../../../../astro-app/src/components/webinar/options'
import {formButtonField, imageWithAltField} from './webinarFields'

/** People: speakers, hosts or a moderator, in one or more titled groups. */
export default defineType({
  name: 'peopleBlock',
  title: 'People',
  type: 'object',
  icon: UsersIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    defineField({
      name: 'groups',
      title: 'Groups',
      type: 'array',
      group: 'content',
      description: 'e.g. one group "Moderator" and one group "Operators".',
      validation: (Rule) => Rule.required().min(1).max(WEBINAR_LIMITS.groupsMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'peopleGroup',
          title: 'Group',
          icon: UsersIcon,
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              description: 'e.g. "Your hosts". Shown above the people as an H2.',
            }),
            defineField({
              name: 'people',
              title: 'People',
              type: 'array',
              validation: (Rule) => Rule.required().min(1).max(WEBINAR_LIMITS.peopleMax),
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'person',
                  title: 'Person',
                  icon: UsersIcon,
                  fields: [
                    defineField({
                      name: 'name',
                      title: 'Name',
                      type: 'string',
                      validation: (Rule) => Rule.required(),
                    }),
                    defineField({name: 'role', title: 'Role', type: 'string'}),
                    defineField({
                      name: 'company',
                      title: 'Company',
                      type: 'text',
                      rows: 2,
                      description: 'One company per line.',
                    }),
                    imageWithAltField({
                      name: 'photo',
                      title: 'Photo',
                      description: 'Square works best. Shown as a circle.',
                    }),
                  ],
                  preview: {select: {title: 'name', subtitle: 'role', media: 'photo'}},
                }),
              ],
            }),
          ],
          preview: {
            select: {title: 'title', people: 'people'},
            prepare: ({title, people}: {title?: string; people?: {name?: string}[]}) => ({
              title: title || 'Group',
              subtitle: (Array.isArray(people) ? people : []).map((person) => person.name).join(', '),
            }),
          },
        }),
      ],
    }),
    formButtonField({group: 'content'}),
    defineField({
      name: 'design',
      title: 'Design',
      type: 'string',
      group: 'layout',
      options: {list: toSanityList(PEOPLE_DESIGNS), layout: 'radio'},
      initialValue: WEBINAR_DEFAULTS.peopleDesign,
    }),
    defineField({
      name: 'shiftRight',
      title: 'Start 32px further right',
      type: 'boolean',
      group: 'layout',
      description: 'Copies the off-centre section of the old /party-parent page. Leave off on new pages.',
      initialValue: false,
      hidden: ({parent}) => Boolean(parent?.design) && parent?.design !== 'glow',
    }),
  ],
  preview: {
    select: {groups: 'groups'},
    prepare: ({groups}: {groups?: {title?: string; people?: unknown[]}[]}) => {
      const list = Array.isArray(groups) ? groups : []
      const count = list.reduce((sum, group) => sum + (group.people?.length ?? 0), 0)
      return {
        title: list.map((group) => group.title).filter(Boolean).join(', ') || 'People',
        subtitle: `People · ${count}`,
        media: UsersIcon,
      }
    },
  },
})
