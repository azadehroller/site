import {defineArrayMember, defineField, defineType} from 'sanity'
import {ThLargeIcon} from '@sanity/icons/ThLarge'
import {CONTENT_TABS_LIMITS} from '../../../../astro-app/src/components/contentTabs/options'
import {blockLinkField, sectionSpaceFields} from './blockFields'

/** Content Tabs: pill tabs with a heading, text, link and pictures each. Live /people-and-culture/careers-jobs. */
export default defineType({
  name: 'contentTabsBlock',
  title: 'Content Tabs',
  type: 'object',
  icon: ThLargeIcon,
  description: 'Visitors pick a tab to see its heading, text, link and picture.',
  fields: [
    defineField({
      name: 'label',
      title: 'Name for screen readers',
      type: 'string',
      description: 'Not shown on the page. Says what the tabs are about, e.g. "Mission and values".',
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: 'tabs',
      title: 'Tabs',
      type: 'array',
      validation: (Rule) => Rule.required().min(CONTENT_TABS_LIMITS.tabsMin).max(CONTENT_TABS_LIMITS.tabsMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'contentTab',
          title: 'Tab',
          fields: [
            defineField({
              name: 'label',
              title: 'Tab name',
              type: 'string',
              validation: (Rule) => Rule.required().max(CONTENT_TABS_LIMITS.labelMax),
            }),
            defineField({
              name: 'heading',
              title: 'Heading',
              type: 'string',
              description: 'Shown as an H2.',
              validation: (Rule) => Rule.required().max(CONTENT_TABS_LIMITS.headingMax),
            }),
            defineField({name: 'text', title: 'Text', type: 'text', rows: 4, validation: (Rule) => Rule.max(500)}),
            blockLinkField({name: 'link', title: 'Link', description: 'Under the text, with a blue arrow.'}),
            defineField({
              name: 'images',
              title: 'Pictures',
              type: 'array',
              description: 'One picture fills the right half. Several become animated cards: visitors click to gather them into a pile, then drag.',
              validation: (Rule) => Rule.max(CONTENT_TABS_LIMITS.imagesMax),
              options: {layout: 'grid'},
              of: [
                defineArrayMember({
                  type: 'image',
                  options: {hotspot: true},
                  fields: [
                    defineField({
                      name: 'alt',
                      title: 'Alt text',
                      type: 'string',
                      description: 'Only if the picture adds something the text does not say, such as words in it.',
                    }),
                  ],
                }),
              ],
            }),
          ],
          preview: {select: {title: 'label', subtitle: 'heading', media: 'images.0'}},
        }),
      ],
    }),
    ...sectionSpaceFields(),
  ],
  preview: {
    select: {first: 'tabs.0.label', second: 'tabs.1.label', third: 'tabs.2.label'},
    prepare: ({first, second, third}: {first?: string; second?: string; third?: string}) => ({
      title: [first, second, third].filter(Boolean).join(', ') || 'Content Tabs',
      subtitle: 'Content tabs',
      media: ThLargeIcon,
    }),
  },
})
