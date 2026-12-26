import {defineField, defineType} from 'sanity'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {notOnEventPage} from './blockFields'
import {redirectToField} from './webinarFields'

/** Form Section: a HubSpot form across the page width on dark blue, or bright blue on event pages. */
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
      hidden: notOnEventPage,
      validation: (Rule) => Rule.max(120),
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      description: 'Leave empty for dark blue.',
      hidden: notOnEventPage,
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
