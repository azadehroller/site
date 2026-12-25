import {defineField, defineType} from 'sanity'
import {blogRichText, richTextPreview} from './blogRichText'

/** Blog Key Takeaways Block - short summary list with a blue line, usually first in a post. */
export default defineType({
  name: 'blogKeyTakeawaysBlock',
  title: 'Key Takeaways Block',
  type: 'object',
  icon: () => '💡',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: 'Key takeaways',
    }),
    defineField({
      name: 'content',
      title: 'Takeaways',
      type: 'array',
      of: [blogRichText()],
      description: 'Use a bullet list, one point per line.',
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: {title: 'title', content: 'content'},
    prepare: ({title, content}) => ({
      title: title || 'Key takeaways',
      subtitle: richTextPreview(content).slice(0, 60),
    }),
  },
})
