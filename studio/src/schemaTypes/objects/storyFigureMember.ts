import {defineArrayMember, defineField} from 'sanity'

/** A headline figure with a short label, shared by the customer story blocks. */
export const storyFigureMember = (name: string, title: string, example: {figure: string; label: string}) =>
  defineArrayMember({
    type: 'object',
    name,
    title,
    fields: [
      defineField({
        name: 'figure',
        title: 'Figure',
        type: 'string',
        description: `As shown, e.g. "${example.figure}".`,
        validation: (Rule) => Rule.required().max(30),
      }),
      defineField({
        name: 'label',
        title: 'Label',
        type: 'string',
        description: `e.g. "${example.label}".`,
        validation: (Rule) => Rule.required().max(80),
      }),
    ],
    preview: {select: {title: 'figure', subtitle: 'label'}},
  })
