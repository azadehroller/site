import {defineField, defineType} from 'sanity'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {anchorIdField, sectionSpaceFields} from './blockFields'
import {formButtonField} from './webinarFields'

/** Event Sign-up: text with a button that opens a form in a popup. Event pages only. */
export default defineType({
  name: 'eventSignupBlock',
  title: 'Event Sign-up',
  type: 'object',
  icon: EnvelopeIcon,
  description: 'Text on white with a button that opens a HubSpot form in a popup, e.g. to win guest passes.',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      description: 'Shown in red capitals.',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Shown as an H2.',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({name: 'text', title: 'Text', type: 'text', rows: 4}),
    formButtonField({
      afterSubmit: defineField({
        name: 'afterSubmit',
        title: 'After the form is sent',
        type: 'object',
        hidden: ({parent}) => parent?.action === 'link',
        fields: [
          defineField({name: 'action', type: 'string', initialValue: 'message', hidden: true}),
          defineField({
            name: 'message',
            title: 'Message',
            type: 'text',
            rows: 3,
            description: 'Shown in place of the form.',
          }),
        ],
      }),
    }),
    anchorIdField(),
    ...sectionSpaceFields(),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title: title || 'Event Sign-up', subtitle: 'Event sign-up', media: EnvelopeIcon}),
  },
})
