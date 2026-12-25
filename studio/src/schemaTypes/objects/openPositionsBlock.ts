import {defineArrayMember, defineField, defineType} from 'sanity'
import {CaseIcon} from '@sanity/icons/Case'
import {
  GREENHOUSE_BOARD_PATTERN,
  OPEN_POSITIONS_DEFAULTS,
  OPEN_POSITIONS_LIMITS,
} from '../../../../astro-app/src/components/openPositions/options'
import {anchorIdField, blockImageField, blockLinkField, sectionSpaceFields} from './blockFields'

/** Open Positions: current jobs from Greenhouse, by team. Live /people-and-culture/careers-jobs. */
export default defineType({
  name: 'openPositionsBlock',
  title: 'Open Positions',
  type: 'object',
  icon: CaseIcon,
  description: 'Lists the jobs that are open in Greenhouse. Add or change jobs in Greenhouse, not here.',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Shown as an H2.',
      validation: (Rule) => Rule.required().max(60),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 3,
      description: 'Beside the "All" tab, and beside teams without their own text.',
      validation: (Rule) => Rule.max(300),
    }),
    blockLinkField({name: 'link', title: 'Link', description: 'e.g. to the full job board.'}),
    defineField({
      name: 'tabs',
      title: 'Teams',
      type: 'array',
      description: 'One tab per team, after "All". A team without open jobs is hidden.',
      validation: (Rule) => Rule.max(OPEN_POSITIONS_LIMITS.tabsMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'openPositionsTab',
          title: 'Team',
          fields: [
            defineField({
              name: 'label',
              title: 'Tab name',
              type: 'string',
              validation: (Rule) => Rule.required().max(OPEN_POSITIONS_LIMITS.labelMax),
            }),
            defineField({
              name: 'departments',
              title: 'Greenhouse departments',
              type: 'array',
              of: [defineArrayMember({type: 'string'})],
              options: {layout: 'tags'},
              description: 'The department names as written in Greenhouse. Their jobs show under this tab.',
              validation: (Rule) => Rule.required().min(1).unique(),
            }),
            defineField({name: 'text', title: 'Text', type: 'text', rows: 3, validation: (Rule) => Rule.max(300)}),
            blockImageField({
              name: 'image',
              title: 'Picture',
              description: 'Small, under the text, e.g. an award badge.',
              altHelp: 'Name what the picture shows.',
              altRequired: true,
            }),
          ],
          preview: {
            select: {title: 'label', departments: 'departments'},
            prepare: ({title, departments}: {title?: string; departments?: string[]}) => ({
              title,
              subtitle: departments?.join(', '),
            }),
          },
        }),
      ],
    }),
    defineField({
      name: 'jobsPerTab',
      title: 'Jobs per tab',
      type: 'number',
      description: 'The most jobs a tab shows.',
      initialValue: OPEN_POSITIONS_DEFAULTS.jobsPerTab,
      validation: (Rule) => Rule.integer().min(OPEN_POSITIONS_LIMITS.jobsMin).max(OPEN_POSITIONS_LIMITS.jobsMax),
    }),
    defineField({
      name: 'boardToken',
      title: 'Greenhouse board',
      type: 'string',
      description: 'The last part of the job board address: job-boards.greenhouse.io/roller.',
      initialValue: OPEN_POSITIONS_DEFAULTS.boardToken,
      validation: (Rule) =>
        Rule.regex(GREENHOUSE_BOARD_PATTERN, {name: 'board'}).error('Use lowercase letters and numbers only.'),
    }),
    anchorIdField(),
    ...sectionSpaceFields(),
  ],
  preview: {
    select: {heading: 'heading'},
    prepare: ({heading}: {heading?: string}) => ({
      title: heading || 'Open Positions',
      subtitle: 'Open positions',
      media: CaseIcon,
    }),
  },
})
