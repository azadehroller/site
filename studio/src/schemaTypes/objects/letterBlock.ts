import {defineField, defineType} from 'sanity'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {blockImageField, sectionSpaceFields} from './blockFields'

/** Letter: a handwritten note on a white card. Live /people-and-culture/careers-jobs. */
export default defineType({
  name: 'letterBlock',
  title: 'Letter',
  type: 'object',
  icon: EnvelopeIcon,
  description: 'A personal note in a handwriting font, with a greeting and a signature.',
  fields: [
    blockImageField({
      name: 'greetingImage',
      title: 'Greeting picture',
      altHelp: 'The words in the picture, e.g. "Hey there!".',
      altRequired: true,
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 12,
      description: 'Leave an empty line between paragraphs.',
      validation: (Rule) => Rule.required().max(1500),
    }),
    blockImageField({
      name: 'signatureImage',
      title: 'Signature picture',
      altHelp: 'The words in the picture, e.g. "Luke Finn, CEO and Founder".',
      altRequired: true,
    }),
    ...sectionSpaceFields(),
  ],
  preview: {
    select: {text: 'text', media: 'signatureImage'},
    prepare: ({text, media}: {text?: string; media?: never}) => ({
      title: text || 'Letter',
      subtitle: 'Letter',
      media: media ?? EnvelopeIcon,
    }),
  },
})
