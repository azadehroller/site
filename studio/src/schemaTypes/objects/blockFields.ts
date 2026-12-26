import {defineField, type ConditionalProperty} from 'sanity'
import {LINK_OR_CONSENSUS_ACTIONS} from '../../../../astro-app/src/components/consensus/options'
import {
  STANDALONE_TWO_COLUMN_PADDINGS,
  toSanityList,
} from '../../../../astro-app/src/components/standaloneTwoColumn/options'
import {consensusFields, opensConsensusDemo} from './consensusFields'

/**
 * Fields shared by the partner page blocks (Picture Cards, Metric Cards,
 * Events List, Item List).
 */

/**
 * Accepts #anchor, /path, http(s)://, mailto: and tel:. A path may not start
 * with // or /\ (browsers read both as another host).
 */
export const LINK_PATTERN = /^(#[A-Za-z][\w-]*|\/(?![/\\])\S*|https?:\/\/\S+|mailto:\S+|tel:\S+)$/

/** Same rule as the site (components/foundation/blockLink.ts). */
const ANCHOR_ID_PATTERN = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/

/** Hides an option of a shared block everywhere but on event pages. */
export const notOnEventPage: ConditionalProperty = ({document}) => document?._type !== 'eventPage'

/** An optional label and link. Both or neither: the site hides half a link. */
export const blockLinkField = ({
  name,
  title,
  description,
  group,
  hidden,
  consensus = false,
}: {
  name: string
  title: string
  description?: string
  group?: string
  hidden?: ConditionalProperty
  /** Also offer a Consensus demo. Only for a block that renders it. */
  consensus?: boolean
}) =>
  defineField({
    name,
    title,
    type: 'object',
    description,
    group,
    hidden,
    options: {collapsible: true, collapsed: false},
    fields: [
      defineField({
        name: 'label',
        title: 'Label',
        type: 'string',
        validation: (Rule) =>
          Rule.max(40).custom((value, context) => {
            const parent = context.parent as {href?: string} | undefined
            if (value) return true
            if (opensConsensusDemo(parent)) return 'Add a label.'
            return parent?.href ? 'Add a label, or remove the link.' : true
          }),
      }),
      ...(consensus
        ? [
            defineField({
              name: 'action',
              title: 'Action',
              type: 'string',
              description: 'Leave empty for a link.',
              options: {list: LINK_OR_CONSENSUS_ACTIONS.map((option) => ({...option})), layout: 'radio'},
            }),
            ...consensusFields(),
          ]
        : []),
      defineField({
        name: 'href',
        title: 'Link',
        type: 'string',
        description: 'A section on this page (#events), a path (/get-started, no trailing slash) or a full URL.',
        hidden: ({parent}) => opensConsensusDemo(parent),
        validation: (Rule) => [
          Rule.custom((value: string | undefined, context) => {
            if (opensConsensusDemo(context.parent)) return true
            const parent = context.parent as {label?: string} | undefined
            if (!value) return parent?.label ? 'Add a link, or remove the label.' : true
            return LINK_PATTERN.test(value)
              ? true
              : 'Use #section-id, a path starting with /, https://…, mailto: or tel:.'
          }),
          Rule.custom((value: string | undefined) =>
            value && value.length > 1 && /^\/[^?#]*\/([?#]|$)/.test(value)
              ? 'Our pages have no trailing slash: remove the last /.'
              : true,
          ).warning(),
        ],
      }),
      defineField({
        name: 'openInNewTab',
        title: 'Open in new tab',
        type: 'boolean',
        initialValue: false,
        hidden: ({parent}) => opensConsensusDemo(parent),
      }),
    ],
  })

/** Lets links on the page jump to this section. */
export const anchorIdField = (group?: string) =>
  defineField({
    name: 'anchorId',
    title: 'Anchor ID',
    type: 'string',
    group,
    description:
      'Optional. Lets buttons and links jump to this section, e.g. "events" for a link to #events. Lowercase letters, numbers and hyphens; use each ID once per page.',
    validation: (Rule) =>
      Rule.max(60).custom((value: string | undefined) =>
        !value || ANCHOR_ID_PATTERN.test(value)
          ? true
          : 'Start with a letter; use lowercase letters, numbers and single hyphens.',
      ),
  })

/** "Space above" and "Space below". */
export const sectionSpaceFields = () =>
  (
    [
      ['paddingTop', 'Space above'],
      ['paddingBottom', 'Space below'],
    ] as const
  ).map(([name, title]) =>
    defineField({
      name,
      title,
      type: 'string',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'default',
    }),
  )

/** An image with alt text. `altHelp` says when to fill it in; `altRequired` blocks publishing without it. */
export const blockImageField = ({
  name,
  title,
  description,
  altHelp,
  altRequired = false,
  hidden,
}: {
  name: string
  title: string
  description?: string
  altHelp: string
  altRequired?: boolean
  hidden?: ConditionalProperty
}) =>
  defineField({
    name,
    title,
    type: 'image',
    description,
    hidden,
    options: {hotspot: true},
    fields: [
      defineField({
        name: 'alt',
        title: 'Alt text',
        type: 'string',
        description: altHelp,
        validation: (Rule) =>
          Rule.custom((alt, context) => {
            const parent = context.parent as {asset?: unknown} | undefined
            if (!altRequired || !parent?.asset) return true
            return typeof alt === 'string' && alt.trim() ? true : 'Add alt text.'
          }),
      }),
    ],
  })
