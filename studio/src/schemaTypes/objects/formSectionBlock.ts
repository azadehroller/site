import {defineField, defineType} from 'sanity'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {redirectToField} from './webinarFields'

/** Form Section: a HubSpot form across the page width on dark blue. */
export default defineType({
  name: 'formSectionBlock',
  title: 'Form Section',
  type: 'object',
  icon: EnvelopeIcon,
  fields: [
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
    select: {title: 'form.name'},
    prepare: ({title}) => ({title: title || 'Form Section', subtitle: 'Form section', media: EnvelopeIcon}),
  },
})
