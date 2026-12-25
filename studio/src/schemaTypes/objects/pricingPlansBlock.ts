import {defineArrayMember, defineField, defineType} from 'sanity'
import {TagIcon} from '@sanity/icons/Tag'
import {
  PRICING_PLANS_COLUMNS,
  PRICING_PLANS_EXTRA_COST,
  PRICING_PLANS_LIMITS,
  PRICING_PLANS_TICK,
} from '../../../../astro-app/src/components/pricingPlans/options'
import {LINK_PATTERN, blockLinkField, sectionSpaceFields} from './blockFields'

const LIMITS = PRICING_PLANS_LIMITS
const columnTitle = (index: number) => `Plan ${index + 1}`

/**
 * Pricing Plans: plan cards, then "Compare plan features", which opens a table
 * with one row per feature and one column per plan. Live: /pricing. No price
 * field: live shows no prices.
 */
export default defineType({
  name: 'pricingPlansBlock',
  title: 'Pricing Plans',
  type: 'object',
  icon: TagIcon,
  groups: [
    {name: 'plans', title: 'Plans', default: true},
    {name: 'compare', title: 'Comparison table'},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    defineField({
      name: 'plans',
      title: 'Plans',
      type: 'array',
      group: 'plans',
      description: `${LIMITS.plansMin} to ${LIMITS.plansMax} plans, from smallest to largest. Their order is also the order of the columns in the comparison table: when you move a plan, move its values too.`,
      validation: (Rule) => Rule.required().min(LIMITS.plansMin).max(LIMITS.plansMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'pricingPlan',
          title: 'Plan',
          icon: TagIcon,
          fields: [
            defineField({
              name: 'name',
              title: 'Name',
              type: 'string',
              description: 'e.g. "Lite". Shown in capitals on the card, as an H2.',
              validation: (Rule) => Rule.required().max(LIMITS.nameMax),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 2,
              description: 'Who the plan is for, in one sentence.',
              validation: (Rule) =>
                Rule.max(LIMITS.descriptionRecommendedMax).warning(
                  `Keep it under ${LIMITS.descriptionRecommendedMax} characters, so the lists start level.`,
                ),
            }),
            defineField({
              name: 'itemsLabel',
              title: 'List label',
              type: 'string',
              description: 'Line above the list, e.g. "Includes everything in Lite plus:".',
              initialValue: 'Includes:',
              validation: (Rule) => Rule.max(LIMITS.itemsLabelMax),
            }),
            defineField({
              name: 'items',
              title: 'Included',
              type: 'array',
              description: `${LIMITS.itemsMin} to ${LIMITS.itemsMax} short lines. No bullet characters: the site adds them.`,
              of: [
                defineArrayMember({
                  type: 'string',
                  validation: (Rule) => Rule.required().max(LIMITS.itemMax),
                }),
              ],
              validation: (Rule) => Rule.required().min(LIMITS.itemsMin).max(LIMITS.itemsMax).unique(),
            }),
            blockLinkField({
              name: 'button',
              title: 'Button',
              description: 'At the bottom of the card, and above the comparison table while it scrolls.',
            }),
            defineField({
              name: 'badge',
              title: 'Badge',
              type: 'string',
              description:
                'Optional, for one plan, e.g. "Most Popular". Shown on top of the card, which also gets a red button.',
              validation: (Rule) => Rule.max(LIMITS.badgeMax),
            }),
          ],
          preview: {
            select: {title: 'name', badge: 'badge', description: 'description'},
            prepare: ({title, badge, description}: {title?: string; badge?: string; description?: string}) => ({
              title: title || 'Plan',
              subtitle: badge || description,
              media: TagIcon,
            }),
          },
        }),
      ],
    }),
    defineField({
      name: 'groups',
      title: 'Feature groups',
      type: 'array',
      group: 'compare',
      description:
        'The table behind the "Compare plan features" button. Without groups the button is not shown.',
      validation: (Rule) => Rule.max(LIMITS.groupsMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'pricingPlansGroup',
          title: 'Group',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              description: 'e.g. "Memberships". Leave empty for features right under the plan names.',
              validation: (Rule) => Rule.max(LIMITS.groupTitleMax),
            }),
            defineField({
              name: 'rows',
              title: 'Features',
              type: 'array',
              validation: (Rule) => Rule.required().min(1).max(LIMITS.rowsMax),
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'pricingPlansRow',
                  title: 'Feature',
                  fields: [
                    defineField({
                      name: 'name',
                      title: 'Name',
                      type: 'string',
                      validation: (Rule) => Rule.required().max(LIMITS.rowNameMax),
                    }),
                    defineField({
                      name: 'href',
                      title: 'Link',
                      type: 'string',
                      description:
                        'Optional. The page about this feature: a path (/features/pos, no trailing slash) or a full URL.',
                      validation: (Rule) => Rule.regex(LINK_PATTERN, {name: 'link'}),
                    }),
                    defineField({
                      name: 'help',
                      title: 'Explanation',
                      type: 'text',
                      rows: 2,
                      description:
                        'Optional. Shown behind a question mark on wide screens; not shown on phones and tablets.',
                      validation: (Rule) => Rule.max(LIMITS.helpMax),
                    }),
                    defineField({
                      name: 'values',
                      title: 'Values',
                      type: 'object',
                      description: `One per plan, in the order of the plans. Type "${PRICING_PLANS_TICK}" for a tick, "${PRICING_PLANS_EXTRA_COST}" for an extra cost, or a short text ("Unlimited"). Leave empty for nothing.`,
                      options: {columns: 2, collapsible: false},
                      fields: PRICING_PLANS_COLUMNS.map((name, index) =>
                        defineField({
                          name,
                          title: columnTitle(index),
                          type: 'string',
                          validation: (Rule) => Rule.max(LIMITS.valueMax),
                        }),
                      ),
                    }),
                    defineField({
                      name: 'valueHelp',
                      title: 'Explanation of the values',
                      type: 'string',
                      description:
                        'Optional. Behind a question mark next to the values of the plans below, e.g. "Extra charge for each additional device".',
                      validation: (Rule) => Rule.max(LIMITS.helpMax),
                    }),
                    defineField({
                      name: 'valueHelpColumns',
                      title: 'Show that explanation for',
                      type: 'array',
                      of: [defineArrayMember({type: 'string'})],
                      options: {
                        list: PRICING_PLANS_COLUMNS.map((value, index) => ({title: columnTitle(index), value})),
                        layout: 'grid',
                      },
                      hidden: ({parent}) => !parent?.valueHelp,
                    }),
                  ],
                  preview: {
                    select: {
                      title: 'name',
                      plan1: 'values.plan1',
                      plan2: 'values.plan2',
                      plan3: 'values.plan3',
                      plan4: 'values.plan4',
                    },
                    prepare: ({title, ...values}: Record<string, string | undefined>) => ({
                      title: title || 'Feature',
                      subtitle: PRICING_PLANS_COLUMNS.map((column) => {
                        const value = values[column]?.trim()
                        return value?.toLowerCase() === PRICING_PLANS_TICK ? '✓' : value || '–'
                      }).join('  |  '),
                    }),
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: {title: 'title', rows: 'rows'},
            prepare: ({title, rows}: {title?: string; rows?: unknown[]}) => ({
              title: title || 'No title',
              subtitle: `${rows?.length ?? 0} features`,
            }),
          },
        }),
      ],
    }),
    ...sectionSpaceFields().map((field) => ({...field, group: 'layout'})),
  ],
  preview: {
    select: {plans: 'plans'},
    prepare: ({plans}: {plans?: Array<{name?: string}>}) => ({
      title: 'Pricing Plans',
      subtitle: (plans ?? []).map((plan) => plan?.name).filter(Boolean).join(', '),
      media: TagIcon,
    }),
  },
})
