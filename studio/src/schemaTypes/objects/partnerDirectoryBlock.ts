import {defineArrayMember, defineField, defineType} from 'sanity'
import {PlugIcon} from '@sanity/icons/Plug'
import {
  PARTNER_DIRECTORY_LIMITS,
  PARTNER_DIRECTORY_TAB_ICONS,
  toSanityList,
} from '../../../../astro-app/src/components/partnerDirectory/options'
import {LINK_PATTERN, anchorIdField, sectionSpaceFields} from './blockFields'

/** Partner Directory: search, filters and cards for every Integration Partner. Live /integrations. */
export default defineType({
  name: 'partnerDirectoryBlock',
  title: 'Partner Directory',
  type: 'object',
  icon: PlugIcon,
  description: 'Lists every Integration Partner. Edit the partners under Integration Partners.',
  fields: [
    defineField({
      name: 'tabs',
      title: 'Tab links',
      type: 'array',
      description: 'Links to the partner directories, above the heading. The link to this page is underlined.',
      validation: (Rule) => Rule.max(PARTNER_DIRECTORY_LIMITS.tabsMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'partnerDirectoryTab',
          title: 'Tab link',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (Rule) => Rule.required().max(PARTNER_DIRECTORY_LIMITS.tabLabelMax),
            }),
            defineField({
              name: 'href',
              title: 'Link',
              type: 'string',
              description: 'A page on this site ("/integrations") or a full address.',
              validation: (Rule) =>
                Rule.required().regex(LINK_PATTERN, {name: 'link'}).error('Use "/page" or a full https:// address.'),
            }),
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
              options: {list: toSanityList(PARTNER_DIRECTORY_TAB_ICONS), layout: 'radio', direction: 'horizontal'},
            }),
          ],
          preview: {select: {title: 'label', subtitle: 'href'}},
        }),
      ],
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Shown as an H2.',
      validation: (Rule) => Rule.required().max(PARTNER_DIRECTORY_LIMITS.headingMax),
    }),
    anchorIdField(),
    ...sectionSpaceFields(),
  ],
  preview: {
    select: {heading: 'heading'},
    prepare: ({heading}: {heading?: string}) => ({
      title: heading || 'Partner Directory',
      subtitle: 'Partner directory',
      media: PlugIcon,
    }),
  },
})
