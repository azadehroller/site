import {defineField} from 'sanity'
import type {ConditionalPropertyCallbackContext} from 'sanity'
import {CONSENSUS_ACTION, parseConsensusId} from '../../../../astro-app/src/components/consensus/options'

/** True when the button's action opens a Consensus demo. */
export const opensConsensusDemo = (button: unknown): boolean =>
  (button as {action?: string} | undefined)?.action === CONSENSUS_ACTION.value

/**
 * The demo a button or link opens in a pop-up. By default for an object with
 * an `action` field: hidden, and not required, until it is "consensus".
 * `optional` is for a link that may also open a demo (footer quick links).
 */
export const consensusFields = ({optional = false}: {optional?: boolean} = {}) => {
  const hidden = ({parent}: ConditionalPropertyCallbackContext) => !optional && !opensConsensusDemo(parent)
  const hiddenWithoutId = (context: ConditionalPropertyCallbackContext) =>
    hidden(context) || !context.parent?.consensusId

  return [
    defineField({
      name: 'consensusId',
      title: 'Consensus demo',
      type: 'string',
      description: `${
        optional ? 'Optional. Opens this demo in a pop-up instead of the URL. ' : ''
      }The ID ("s6aa88137") or the full link (https://play.goconsensus.com/s6aa88137).`,
      hidden,
      validation: (Rule) =>
        Rule.custom((value: string | undefined, context) => {
          if (!optional && !opensConsensusDemo(context.parent)) return true
          if (!value) return optional ? true : 'Add the Consensus demo ID or link.'
          return parseConsensusId(value) ? true : 'Use the ID, or a link that starts with https://play.goconsensus.com/.'
        }),
    }),
    defineField({
      name: 'consensusTitle',
      title: 'Demo title',
      type: 'string',
      description: 'Names the pop-up for screen readers and search engines. Uses the label when empty.',
      hidden: hiddenWithoutId,
    }),
    ...(optional
      ? []
      : [
          defineField({
            name: 'consensusDescription',
            title: 'Demo description',
            type: 'text',
            rows: 2,
            description: 'For search engines, not shown on the page. Uses the title when empty.',
            hidden: hiddenWithoutId,
          }),
        ]),
  ]
}
