import {defineArrayMember, defineType, defineField} from 'sanity'
import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {
  FAQ_BLOCK_BACKGROUNDS,
  FAQ_BLOCK_DEFAULTS,
  FAQ_BLOCK_LIMITS,
  FAQ_BLOCK_PADDINGS,
  FAQ_BLOCK_THEMES,
  toSanityList,
} from '../../../../astro-app/src/components/faqBlock/options'
import {ThemeAwareTwoColumnBackgroundInput} from '../../components/ThemeAwareOptionsInput'

const BACKGROUND_LABELS: Record<string, string> = Object.fromEntries(
  FAQ_BLOCK_BACKGROUNDS.map(({title, value}) => [value, title]),
)

type PortableTextValue = Array<{_type?: string; children?: Array<{text?: string}>}>

/** Plain text of a Portable Text answer, for previews and validation. */
function answerText(value: unknown): string {
  if (!Array.isArray(value)) return ''
  return (value as PortableTextValue)
    .filter((block) => block?._type === 'block')
    .map((block) => (block.children ?? []).map((child) => child?.text ?? '').join(''))
    .join(' ')
    .trim()
}

/**
 * FAQ: an H2 and a list of questions that open and close on their own
 * (native details/summary, no script). Usable on any page. Matches live
 * roller.software/get-started "Frequently asked questions about booking a
 * ROLLER demo" at the defaults. Colours and spacing use the same constrained
 * lists as the other new blocks. The page gets FAQ structured data from this
 * block, so use one FAQ block per page.
 */
export default defineType({
  name: 'faqBlock',
  title: 'FAQ',
  type: 'object',
  icon: HelpCircleIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      group: 'content',
      description: 'Optional short line above the heading, e.g. "NEED SOME HELP?". Shown in red capitals. Never a heading.',
      validation: (Rule) => Rule.max(FAQ_BLOCK_LIMITS.eyebrowMax),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      description: 'Shown centred above the questions as an H2 (the page H1 is in the hero).',
      validation: (Rule) => Rule.required().max(FAQ_BLOCK_LIMITS.headingMax),
    }),
    defineField({
      name: 'items',
      title: 'Questions',
      type: 'array',
      group: 'content',
      description:
        'Shown in this order, all closed unless "Open the first question" is on. Visitors open each one on its own. Use one FAQ block per page: search engines read the questions from it.',
      of: [
        defineArrayMember({
          name: 'faqBlockItem',
          title: 'Question',
          type: 'object',
          icon: HelpCircleIcon,
          fields: [
            defineField({
              name: 'question',
              title: 'Question',
              type: 'string',
              description: 'Plain text, e.g. "How long does a ROLLER demo take?"',
              validation: (Rule) => Rule.required().max(FAQ_BLOCK_LIMITS.questionMax),
            }),
            defineField({
              name: 'answer',
              title: 'Answer',
              type: 'array',
              description: 'Paragraphs, bold, italic, links and bullet lists.',
              of: [
                defineArrayMember({
                  type: 'block',
                  styles: [{title: 'Normal', value: 'normal'}],
                  lists: [{title: 'Bullet', value: 'bullet'}],
                  marks: {
                    decorators: [
                      {title: 'Bold', value: 'strong'},
                      {title: 'Italic', value: 'em'},
                    ],
                    annotations: [
                      {
                        title: 'Link',
                        name: 'link',
                        type: 'object',
                        fields: [
                          defineField({
                            name: 'href',
                            title: 'URL',
                            type: 'url',
                            description: 'A full URL, a site path such as /pricing, or mailto: / tel:.',
                            validation: (Rule) =>
                              Rule.required().uri({
                                allowRelative: true,
                                scheme: ['http', 'https', 'mailto', 'tel'],
                              }),
                          }),
                          defineField({
                            name: 'openInNewTab',
                            title: 'Open in new tab',
                            type: 'boolean',
                            initialValue: false,
                          }),
                        ],
                      },
                    ],
                  },
                }),
              ],
              validation: (Rule) =>
                Rule.custom((value) =>
                  answerText(value)
                    ? true
                    : 'Add an answer: a question without one opens to nothing and is left out of search results.',
                ).warning(),
            }),
          ],
          preview: {
            select: {title: 'question', answer: 'answer'},
            prepare({title, answer}: {title?: string; answer?: unknown}) {
              const text = answerText(answer)
              return {
                title: title || 'Question',
                subtitle: text ? (text.length > 90 ? `${text.slice(0, 90)}…` : text) : 'No answer yet',
                media: HelpCircleIcon,
              }
            },
          },
        }),
      ],
      validation: (Rule) => Rule.required().min(FAQ_BLOCK_LIMITS.itemsMin),
    }),
    defineField({
      name: 'openFirst',
      title: 'Open the first question',
      type: 'boolean',
      group: 'content',
      description: 'Show the first answer when the page loads. The live Get Started page opens none.',
      initialValue: FAQ_BLOCK_DEFAULTS.openFirst,
    }),
    defineField({
      name: 'theme',
      title: 'Theme',
      type: 'string',
      group: 'layout',
      description:
        'Light theme uses navy text on a light background, dark theme white text on a dark one. The background list follows the theme.',
      options: {
        list: toSanityList(FAQ_BLOCK_THEMES),
        layout: 'radio',
      },
      initialValue: FAQ_BLOCK_DEFAULTS.theme,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      description:
        'Light blue (#F5F8FF) is the FAQ background on the live Get Started page; soft blue (#EBF2FE) on most live industry pages.',
      options: {
        list: toSanityList(FAQ_BLOCK_BACKGROUNDS),
        layout: 'radio',
      },
      initialValue: FAQ_BLOCK_DEFAULTS.background,
      validation: (Rule) => Rule.required(),
      components: {input: ThemeAwareTwoColumnBackgroundInput},
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(FAQ_BLOCK_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: FAQ_BLOCK_DEFAULTS.paddingTop,
    }),
    defineField({
      name: 'paddingBottom',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(FAQ_BLOCK_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: FAQ_BLOCK_DEFAULTS.paddingBottom,
    }),
  ],
  preview: {
    select: {
      heading: 'heading',
      items: 'items',
      background: 'background',
    },
    prepare({heading, items, background}: {heading?: string; items?: unknown[]; background?: string}) {
      const count = Array.isArray(items) ? items.length : 0
      return {
        title: heading || 'FAQ',
        subtitle: [
          'FAQ',
          `${count} ${count === 1 ? 'question' : 'questions'}`,
          BACKGROUND_LABELS[background ?? ''] || BACKGROUND_LABELS[FAQ_BLOCK_DEFAULTS.background],
        ].join(' · '),
        media: HelpCircleIcon,
      }
    },
  },
})
