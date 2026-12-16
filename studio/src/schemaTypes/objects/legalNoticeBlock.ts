import {defineArrayMember, defineField, defineType} from 'sanity'
import {InfoOutlineIcon} from '@sanity/icons/InfoOutline'
import {
  LEGAL_NOTICE_DEFAULTS,
  LEGAL_NOTICE_LIMITS,
  LEGAL_NOTICE_PADDINGS,
  toSanityList,
} from '../../../../astro-app/src/components/legalNotice/options'

/**
 * Legal Notice: the "IMPORTANT INFORMATION" card on live /features/capital.
 * Red eyebrow, H2, an intro line, then one paragraph per region with a bold
 * region name, and an optional closing paragraph. Feature pages only.
 */
export default defineType({
  name: 'legalNoticeBlock',
  title: 'Legal Notice',
  type: 'object',
  icon: InfoOutlineIcon,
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
      description: 'Optional short red line above the heading. Never a heading.',
      initialValue: LEGAL_NOTICE_DEFAULTS.eyebrow,
      validation: (Rule) => Rule.max(LEGAL_NOTICE_LIMITS.eyebrowMax),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      description: 'Shown as an H2, e.g. "Capital is provided by Adyen N.V. and its affiliates."',
      validation: (Rule) => Rule.required().max(LEGAL_NOTICE_LIMITS.headingMax),
    }),
    defineField({
      name: 'intro',
      title: 'Intro line',
      type: 'text',
      rows: 2,
      group: 'content',
      description: 'Optional line under the heading, above the regions.',
      validation: (Rule) =>
        Rule.max(LEGAL_NOTICE_LIMITS.introRecommendedMax).warning(
          `Keep it under ${LEGAL_NOTICE_LIMITS.introRecommendedMax} characters.`,
        ),
    }),
    defineField({
      name: 'regions',
      title: 'Regions',
      type: 'array',
      group: 'content',
      description: 'One paragraph per region, in this order. The region name shows in bold on its own line.',
      validation: (Rule) => Rule.max(LEGAL_NOTICE_LIMITS.regionsMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'legalNoticeRegion',
          title: 'Region',
          icon: InfoOutlineIcon,
          fields: [
            defineField({
              name: 'label',
              title: 'Region',
              type: 'string',
              description: 'e.g. "United States".',
              validation: (Rule) => Rule.required().max(LEGAL_NOTICE_LIMITS.regionLabelMax),
            }),
            defineField({
              name: 'text',
              title: 'Text',
              type: 'text',
              rows: 4,
              validation: (Rule) => [
                Rule.required(),
                Rule.max(LEGAL_NOTICE_LIMITS.regionTextRecommendedMax).warning(
                  `Keep it under ${LEGAL_NOTICE_LIMITS.regionTextRecommendedMax} characters.`,
                ),
              ],
            }),
          ],
          preview: {
            select: {title: 'label', subtitle: 'text'},
            prepare({title, subtitle}: {title?: string; subtitle?: string}) {
              return {
                title: title || 'Region',
                subtitle: subtitle && subtitle.length > 90 ? `${subtitle.slice(0, 90)}…` : subtitle,
                media: InfoOutlineIcon,
              }
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'closingText',
      title: 'Closing paragraph',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Optional paragraph after the regions, e.g. a pointer to the Terms of Service.',
      validation: (Rule) =>
        Rule.max(LEGAL_NOTICE_LIMITS.closingRecommendedMax).warning(
          `Keep it under ${LEGAL_NOTICE_LIMITS.closingRecommendedMax} characters.`,
        ),
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      description: 'None by default: on live the card follows the section above with no gap.',
      options: {
        list: toSanityList(LEGAL_NOTICE_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: LEGAL_NOTICE_DEFAULTS.paddingTop,
    }),
    defineField({
      name: 'paddingBottom',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(LEGAL_NOTICE_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: LEGAL_NOTICE_DEFAULTS.paddingBottom,
    }),
  ],
  preview: {
    select: {heading: 'heading', eyebrow: 'eyebrow', regions: 'regions'},
    prepare({heading, eyebrow, regions}: {heading?: string; eyebrow?: string; regions?: unknown[]}) {
      const count = Array.isArray(regions) ? regions.length : 0
      return {
        title: heading || 'Legal Notice',
        subtitle: [
          'Legal notice',
          eyebrow,
          count ? `${count} region${count === 1 ? '' : 's'}` : undefined,
        ]
          .filter(Boolean)
          .join(' · '),
        media: InfoOutlineIcon,
      }
    },
  },
})
