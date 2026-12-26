import {defineField, defineType} from 'sanity'
import {blogStyleField} from './blogStyleField'

/** Blog Button Block - one link shown as a button. */
export default defineType({
  name: 'blogButtonBlock',
  title: 'Button Block',
  type: 'object',
  icon: () => '🔘',
  fields: [
    defineField({
      name: 'text',
      title: 'Button text',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'Link',
      type: 'url',
      description: 'A page on this site (/get-started) or a full address (https://...).',
      validation: (Rule) =>
        Rule.required().uri({scheme: ['http', 'https', 'mailto', 'tel'], allowRelative: true}),
    }),
    defineField({
      name: 'openInNewTab',
      title: 'Open in new tab',
      type: 'boolean',
      initialValue: false,
    }),
    blogStyleField(),
  ],
  preview: {
    select: {title: 'text', subtitle: 'url'},
    prepare: ({title, subtitle}) => ({title: title || 'Button', subtitle}),
  },
})
