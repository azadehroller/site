import {defineField, defineType} from 'sanity'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {
  STORY_CLOSING_ACTIONS,
  STORY_CLOSING_DEFAULT_ACTION,
  STORY_LIMITS,
} from '../../../../astro-app/src/components/customerStory/options'
import {blockLinkField} from './blockFields'

const usesForm = ({parent}: {parent?: {action?: string}}) => parent?.action === 'form'
const usesButton = (context: {parent?: {action?: string}}) => !usesForm(context)

/**
 * Story Closing: the bright blue band at the end of a customer story, with a
 * HubSpot form or a button. Customer stories only.
 */
export default defineType({
  name: 'storyClosingBlock',
  title: 'Story Closing',
  type: 'object',
  icon: EnvelopeIcon,
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      description: 'Optional small line above the heading. Always shown in capitals.',
      validation: (Rule) => Rule.max(STORY_LIMITS.eyebrowMax),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required().max(STORY_LIMITS.headingMax),
    }),
    defineField({name: 'text', title: 'Text', type: 'text', rows: 3}),
    defineField({
      name: 'action',
      title: 'Ends with',
      type: 'string',
      options: {
        list: STORY_CLOSING_ACTIONS.map(({title, value}) => ({title, value})),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: STORY_CLOSING_DEFAULT_ACTION,
    }),
    blockLinkField({name: 'button', title: 'Button', hidden: usesForm}),
    defineField({
      name: 'form',
      title: 'HubSpot form',
      type: 'reference',
      to: [{type: 'hubspotForm'}],
      description:
        'Its fields and button text are set in HubSpot. The form only shows on the live site; local, staging and preview sites show a placeholder.',
      hidden: usesButton,
      validation: (Rule) =>
        Rule.custom((value, context) =>
          usesForm({parent: context.parent as {action?: string}}) && !value ? 'Choose a form' : true,
        ),
    }),
    defineField({
      name: 'thanksMessage',
      title: 'Message after the form is sent',
      type: 'text',
      rows: 3,
      description: 'Leave empty to use what is set in HubSpot (a message or another page).',
      hidden: usesButton,
    }),
  ],
  preview: {
    select: {title: 'heading', form: 'form.name', action: 'action', button: 'button.label'},
    prepare: ({title, form, action, button}) => ({
      title: title || 'Story Closing',
      subtitle: ['Story closing', action === 'form' ? form : button].filter(Boolean).join(' · '),
      media: EnvelopeIcon,
    }),
  },
})
