import {defineField} from 'sanity'
import {standaloneTwoColumnBodyMember} from './standaloneTwoColumnBlock'
import {blockImageField} from './blockFields'

/**
 * Fields shared by the Launch blocks. Those blocks are only offered on the
 * product launch documents (`productPage` and `productLandingPage`): do not add
 * them to other documents or to the Columns block.
 */

/** Paragraphs with bold, italic and links. */
export const launchBodyField = () =>
  defineField({
    name: 'body',
    title: 'Text',
    type: 'array',
    of: [standaloneTwoColumnBodyMember({headings: false})],
  })

/** A Wistia video that plays in a popup, with the picture shown before it plays. */
export const launchVideoField = ({description}: {description?: string} = {}) =>
  defineField({
    name: 'video',
    title: 'Video',
    type: 'object',
    description,
    options: {collapsible: true, collapsed: false},
    fields: [
      defineField({
        name: 'wistiaId',
        title: 'Wistia video ID',
        type: 'string',
        description: 'The code at the end of the video link in Wistia, e.g. "2ui0m8ub8w".',
        validation: (Rule) =>
          Rule.regex(/^[a-z0-9]+$/i, {name: 'Wistia video ID'}).custom((value, context) => {
            const parent = context.parent as {poster?: {asset?: unknown}} | undefined
            return parent?.poster?.asset && !value ? 'Add the video ID, or remove the picture.' : true
          }),
      }),
      blockImageField({
        name: 'poster',
        title: 'Picture before it plays',
        description: 'Best at 2528 x 1422 px (16:9).',
        altHelp: 'Describe the picture for people who cannot see it.',
        altRequired: true,
      }),
    ],
  })
