import {defineArrayMember, defineField, defineType} from 'sanity'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {BlockquoteIcon} from '@sanity/icons/Blockquote'
import {STORY_LIMITS} from '../../../../astro-app/src/components/customerStory/options'
import {anchorIdField} from './blockFields'
import {sectionBodyText} from './sectionBodyText'
import {storyFigureMember} from './storyFigureMember'

const storyQuoteMember = defineArrayMember({
  type: 'object',
  name: 'storyQuote',
  title: 'Quote',
  icon: BlockquoteIcon,
  fields: [
    defineField({
      name: 'text',
      title: 'Quote',
      type: 'text',
      rows: 4,
      description: 'Without quotation marks: the page shows a quote icon.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({name: 'name', title: 'Name', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'role', title: 'Position and company', type: 'string'}),
  ],
  preview: {
    select: {title: 'text', subtitle: 'name'},
    prepare: ({title, subtitle}) => ({title: title || 'Quote', subtitle, media: BlockquoteIcon}),
  },
})

/**
 * Story Article: the customer story in chapters, with a results card that
 * stays in view beside it. Customer stories only.
 */
export default defineType({
  name: 'storyArticleBlock',
  title: 'Story Article',
  type: 'object',
  icon: DocumentTextIcon,
  groups: [
    {name: 'story', title: 'Story', default: true},
    {name: 'results', title: 'Results card'},
  ],
  fields: [
    defineField({
      name: 'chapters',
      title: 'Chapters',
      type: 'array',
      group: 'story',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'storyChapter',
          title: 'Chapter',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              description: 'Small line above the heading, e.g. "The problem".',
              validation: (Rule) => Rule.max(STORY_LIMITS.eyebrowMax),
            }),
            defineField({
              name: 'heading',
              title: 'Heading',
              type: 'string',
              description: 'Leave empty to continue the chapter above, or for an opening without a heading.',
              validation: (Rule) => Rule.max(STORY_LIMITS.headingMax),
            }),
            {...anchorIdField(), description: 'Lets a Jump Link in the Story Summary come here, e.g. "problem". Use each ID once per page.'},
            defineField({
              name: 'body',
              title: 'Text and quotes',
              type: 'array',
              of: [...sectionBodyText, storyQuoteMember],
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {heading: 'heading', label: 'label', body: 'body'},
            prepare: ({heading, label, body}) => {
              const first = Array.isArray(body) ? body[0]?.children?.[0]?.text : undefined
              return {title: heading || first || 'Chapter', subtitle: label || 'No label'}
            },
          },
        }),
      ],
      validation: (Rule) => Rule.required().min(1).max(STORY_LIMITS.chaptersMax),
    }),
    defineField({
      name: 'resultsHeading',
      title: 'Heading',
      type: 'string',
      group: 'results',
      initialValue: 'The results',
      validation: (Rule) => Rule.max(STORY_LIMITS.eyebrowMax),
    }),
    defineField({
      name: 'results',
      title: 'Results',
      type: 'array',
      group: 'results',
      description: 'Leave empty for no card. "Powered by ROLLER" shows under the results.',
      of: [storyFigureMember('storyResult', 'Result', {figure: '15,000', label: 'guests in the first 2 weeks'})],
      validation: (Rule) => Rule.max(STORY_LIMITS.resultsMax),
    }),
  ],
  preview: {
    select: {chapters: 'chapters', results: 'results'},
    prepare: ({chapters, results}) => ({
      title: 'Story Article',
      subtitle: `${chapters?.length ?? 0} chapters · ${results?.length ?? 0} results`,
      media: DocumentTextIcon,
    }),
  },
})
