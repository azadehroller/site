import {defineArrayMember, defineField, defineType} from 'sanity'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {ThLargeIcon} from '@sanity/icons/ThLarge'
import {
  LEGAL_TEXT_LISTS,
  LEGAL_TEXT_STYLES,
} from '../../../../astro-app/src/components/legalText/options'

const linkRule = {allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel'] as string[]}

/**
 * Legal Text: the body of a legal page (long text with clauses, lists and
 * tables), with an optional list of links on the left (live /master-terms).
 * Tables are stored as HTML because live ones have merged cells and tables
 * inside cells; the site rebuilds that HTML from an allowlist.
 */
export default defineType({
  name: 'legalTextBlock',
  title: 'Legal Text',
  type: 'object',
  icon: DocumentTextIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'sidebar', title: 'Links on the left'},
  ],
  fields: [
    defineField({
      name: 'body',
      title: 'Text',
      type: 'array',
      group: 'content',
      description:
        'Clause numbers are part of the text: use the "Clause" list and type the number. "Letters" and "Roman numerals" count by themselves.',
      validation: (Rule) => Rule.required().min(1),
      of: [
        defineArrayMember({
          type: 'block',
          styles: LEGAL_TEXT_STYLES.map(({title, value}) => ({title, value})),
          lists: LEGAL_TEXT_LISTS.map(({title, value}) => ({title, value})),
          marks: {
            decorators: [
              {title: 'Strong', value: 'strong'},
              {title: 'Emphasis', value: 'em'},
              {title: 'Underline', value: 'underline'},
              {title: 'Highlight', value: 'highlight'},
            ],
            annotations: [
              {
                title: 'Link',
                name: 'link',
                type: 'object',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'URL',
                    type: 'url',
                    validation: (Rule) => Rule.required().uri(linkRule),
                  }),
                  defineField({
                    name: 'openInNewTab',
                    title: 'Open in new tab',
                    type: 'boolean',
                    initialValue: false,
                  }),
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: 'object',
          name: 'legalTable',
          title: 'Table',
          icon: ThLargeIcon,
          fields: [
            defineField({
              name: 'label',
              title: 'Table name',
              type: 'string',
              description: 'Not shown on the page. Read out by screen readers.',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'html',
              title: 'Table HTML',
              type: 'text',
              rows: 20,
              description:
                'Only table, text, list and link tags are kept. Change the words between the tags and leave the tags as they are.',
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {title: 'label'},
            prepare: ({title}) => ({title: title || 'Table', subtitle: 'Table'}),
          },
        }),
      ],
    }),
    defineField({
      name: 'sidebarHeading',
      title: 'Heading',
      type: 'string',
      group: 'sidebar',
      description: 'For example "Legal Information". The list shows from tablet size up, not on phones.',
    }),
    defineField({
      name: 'sidebarLinks',
      title: 'Links',
      type: 'array',
      group: 'sidebar',
      description: 'Leave empty for full-width text.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'legalSidebarLink',
          title: 'Link',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'href',
              title: 'URL',
              type: 'url',
              validation: (Rule) => Rule.required().uri(linkRule),
            }),
          ],
          preview: {select: {title: 'label', subtitle: 'href'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {body: 'body', links: 'sidebarLinks'},
    prepare({body, links}) {
      const first = (Array.isArray(body) ? body : []).find((block) => block?._type === 'block')
      const text = (first?.children ?? []).map((child: {text?: string}) => child?.text ?? '').join('')
      return {
        title: text || 'Legal Text',
        subtitle: links?.length ? 'Legal Text, with links on the left' : 'Legal Text',
      }
    },
  },
})
