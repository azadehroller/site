import {defineArrayMember, defineField, defineType} from 'sanity'
import {TagIcon} from '@sanity/icons/Tag'
import {
  PLAN_SUMMARY_BACKGROUNDS,
  PLAN_SUMMARY_DEFAULTS,
  PLAN_SUMMARY_LIMITS,
  PLAN_SUMMARY_PADDINGS,
  toSanityList,
} from '../../../../astro-app/src/components/planSummary/options'

/**
 * Accepts #anchor, /path, http(s)://, mailto: and tel:. A path may not start
 * with // or /\ (browsers read both as another host). Same rule as the CTA
 * Band button.
 */
const LINK_PATTERN = /^(#[A-Za-z][\w-]*|\/(?![/\\])\S*|https?:\/\/\S+|mailto:\S+|tel:\S+)$/

/**
 * Plan Summary: an optional eyebrow, an H2 and text, then 2 or 3 subscription
 * plans side by side (name, one-line description, a short list of what is
 * included) and one button under them. Live: "Subscription plans" on
 * /solutions/grow-your-business. No price field: live shows no prices here,
 * the button leads to the pricing page.
 */
export default defineType({
  name: 'planSummaryBlock',
  title: 'Plan Summary',
  type: 'object',
  icon: TagIcon,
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
      description: 'Optional short line above the heading, e.g. "Pricing". Shown in capitals. Never a heading.',
      validation: (Rule) => Rule.max(PLAN_SUMMARY_LIMITS.eyebrowMax),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      description: 'Shown as an H2, e.g. "Subscription plans". Plan names are H3.',
      validation: (Rule) => Rule.required().max(PLAN_SUMMARY_LIMITS.headingMax),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Optional. One or two sentences under the heading.',
      validation: (Rule) =>
        Rule.max(PLAN_SUMMARY_LIMITS.textRecommendedMax).warning(
          `Keep it under ${PLAN_SUMMARY_LIMITS.textRecommendedMax} characters.`,
        ),
    }),
    defineField({
      name: 'plans',
      title: 'Plans',
      type: 'array',
      group: 'content',
      description: `${PLAN_SUMMARY_LIMITS.plansMin} or ${PLAN_SUMMARY_LIMITS.plansMax} plans, from smallest to largest. Side by side on wide screens, one under the other on phones and tablets.`,
      validation: (Rule) =>
        Rule.required().min(PLAN_SUMMARY_LIMITS.plansMin).max(PLAN_SUMMARY_LIMITS.plansMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'planSummaryPlan',
          title: 'Plan',
          icon: TagIcon,
          fields: [
            defineField({
              name: 'name',
              title: 'Name',
              type: 'string',
              description: 'e.g. "Lite". Shown in capitals.',
              validation: (Rule) => Rule.required().max(PLAN_SUMMARY_LIMITS.planNameMax),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 2,
              description: 'Optional. Who the plan is for, in one sentence.',
              validation: (Rule) =>
                Rule.max(PLAN_SUMMARY_LIMITS.planDescriptionRecommendedMax).warning(
                  `Keep it under ${PLAN_SUMMARY_LIMITS.planDescriptionRecommendedMax} characters, so the lists start level.`,
                ),
            }),
            defineField({
              name: 'itemsLabel',
              title: 'List label',
              type: 'string',
              description: 'Optional line above the list, e.g. "Includes:" or "Everything in Lite, plus:".',
              initialValue: 'Includes:',
              validation: (Rule) => Rule.max(PLAN_SUMMARY_LIMITS.itemsLabelMax),
            }),
            defineField({
              name: 'items',
              title: 'Included',
              type: 'array',
              description: `${PLAN_SUMMARY_LIMITS.itemsMin} to ${PLAN_SUMMARY_LIMITS.itemsMax} short lines, e.g. "Online checkout". No bullet characters: the site adds them.`,
              of: [
                defineArrayMember({
                  type: 'string',
                  validation: (Rule) => Rule.required().max(PLAN_SUMMARY_LIMITS.itemMax),
                }),
              ],
              validation: (Rule) =>
                Rule.required()
                  .min(PLAN_SUMMARY_LIMITS.itemsMin)
                  .max(PLAN_SUMMARY_LIMITS.itemsMax)
                  .unique(),
            }),
          ],
          preview: {
            select: {title: 'name', items: 'items'},
            prepare({title, items}: {title?: string; items?: unknown[]}) {
              const count = Array.isArray(items) ? items.length : 0
              return {
                title: title || 'Plan',
                subtitle: `${count} item${count === 1 ? '' : 's'}`,
                media: TagIcon,
              }
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'button',
      title: 'Button',
      type: 'object',
      group: 'content',
      description: 'Optional. One button under the plans, e.g. "See pricing".',
      options: {collapsible: false},
      fields: [
        defineField({
          name: 'label',
          title: 'Label',
          type: 'string',
          validation: (Rule) =>
            Rule.max(PLAN_SUMMARY_LIMITS.buttonLabelMax).custom((value, context) => {
              const parent = context.parent as {href?: string} | undefined
              return parent?.href && !value ? 'Add a label, or remove the link.' : true
            }),
        }),
        defineField({
          name: 'href',
          title: 'Link',
          type: 'string',
          description: 'A section on this page (#book-a-demo), a path (/pricing, no trailing slash) or a full URL.',
          validation: (Rule) => [
            Rule.custom((value: string | undefined, context) => {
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
        }),
      ],
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      options: {list: toSanityList(PLAN_SUMMARY_BACKGROUNDS), layout: 'radio'},
      initialValue: PLAN_SUMMARY_DEFAULTS.background,
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      options: {list: toSanityList(PLAN_SUMMARY_PADDINGS), layout: 'radio', direction: 'horizontal'},
      initialValue: PLAN_SUMMARY_DEFAULTS.paddingTop,
    }),
    defineField({
      name: 'paddingBottom',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      options: {list: toSanityList(PLAN_SUMMARY_PADDINGS), layout: 'radio', direction: 'horizontal'},
      initialValue: PLAN_SUMMARY_DEFAULTS.paddingBottom,
    }),
  ],
  preview: {
    select: {heading: 'heading', plans: 'plans'},
    prepare({heading, plans}: {heading?: string; plans?: Array<{name?: string}>}) {
      const names = Array.isArray(plans) ? plans.map((plan) => plan?.name).filter(Boolean) : []
      return {
        title: heading || 'Plan Summary',
        subtitle: ['Plan summary', names.join(', ')].filter(Boolean).join(' · '),
        media: TagIcon,
      }
    },
  },
})
