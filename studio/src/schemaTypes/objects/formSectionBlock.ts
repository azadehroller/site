import {defineField, defineType, type ConditionalProperty} from 'sanity'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {redirectToField} from './webinarFields'

/** The webinar pages only use the dark blue form without a heading. */
const onWebinarPage: ConditionalProperty = ({document}) => document?._type === 'webinarPage'

/** Form Section: a HubSpot form across the page width on dark blue, or bright blue on event and general pages. */
export default defineType({
  name: 'formSectionBlock',
  title: 'Form Section',
  type: 'object',
  icon: EnvelopeIcon,
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      hidden: onWebinarPage,
      validation: (Rule) => Rule.max(120),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 2,
      description: 'Optional, under the heading.',
      hidden: ({document, parent}) => document?._type === 'webinarPage' || !parent?.heading,
      validation: (Rule) => Rule.max(300).warning('Keep it under 300 characters.'),
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      description: 'Leave empty for dark blue.',
      hidden: onWebinarPage,
      options: {
        list: [
          {title: 'Dark blue', value: 'darkBlue'},
          {title: 'Bright blue', value: 'brightBlue'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
    }),
    defineField({
      name: 'form',
      title: 'HubSpot form',
      type: 'reference',
      to: [{type: 'hubspotForm'}],
      description:
        'Its fields and button text are set in HubSpot. The form only shows on the live site; local, staging and preview sites show a placeholder.',
      validation: (Rule) => Rule.required(),
    }),
    redirectToField('e.g. "/party-parent". Empty: the message set in HubSpot shows.'),
    defineField({
      name: 'anchorId',
      title: 'Anchor ID',
      type: 'string',
      description: 'Lets a button jump here: "form" is reached with the link "#form".',
      validation: (Rule) =>
        Rule.regex(/^[a-z][a-z0-9-]*$/i, {name: 'letters, numbers and hyphens'}),
    }),
  ],
  preview: {
    select: {heading: 'heading', title: 'form.name'},
    prepare: ({heading, title}) => ({title: heading || title || 'Form Section', subtitle: 'Form section', media: EnvelopeIcon}),
  },
})
