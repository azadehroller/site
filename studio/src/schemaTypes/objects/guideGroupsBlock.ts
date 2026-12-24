import {defineArrayMember, defineField, defineType, type PreviewValue} from 'sanity'
import {BookIcon} from '@sanity/icons/Book'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {StackCompactIcon} from '@sanity/icons/StackCompact'
import {
  GUIDE_GROUPS_DEFAULTS,
  GUIDE_GROUPS_LIMITS,
  GUIDE_GROUPS_PADDINGS,
  GUIDE_GROUPS_TYPES,
  toSanityList,
} from '../../../../astro-app/src/components/guideGroups/options'
import {standaloneTwoColumnBodyMember} from './standaloneTwoColumnBlock'

/**
 * Accepts /path and http(s)://. A path may not start with // or /\ (browsers
 * read both as another host).
 */
const LINK_PATTERN = /^(\/(?![/\\])\S*|https?:\/\/\S+)$/

/**
 * Guide Groups: filter tabs, then one card per group of guides (icon, label,
 * headline, text, first links) with every guide under "More detail". Live: the
 * guides hubs (family entertainment centers, roller skating rinks, trampoline
 * parks, featured resources). Nothing in it is tied to one industry.
 */
export default defineType({
  name: 'guideGroupsBlock',
  title: 'Guide Groups',
  type: 'object',
  icon: BookIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    defineField({
      name: 'groups',
      title: 'Groups',
      type: 'array',
      group: 'content',
      description:
        'One card per group, in this order. With two groups or more, a row of tabs above the cards ("All", then the group labels) filters them.',
      validation: (Rule) =>
        Rule.required().min(GUIDE_GROUPS_LIMITS.groupsMin).max(GUIDE_GROUPS_LIMITS.groupsMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'guideGroup',
          title: 'Group',
          icon: StackCompactIcon,
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              description:
                'Names the tab and shows above the headline (there in capitals), e.g. "BOOST REVENUE". Keep it to a few words.',
              validation: (Rule) => Rule.required().max(GUIDE_GROUPS_LIMITS.labelMax),
            }),
            defineField({
              name: 'headline',
              title: 'Headline',
              type: 'string',
              description: 'Shown as an H2.',
              validation: (Rule) => Rule.required().max(GUIDE_GROUPS_LIMITS.headlineMax),
            }),
            defineField({
              name: 'text',
              title: 'Text',
              type: 'array',
              description: 'Optional. One short paragraph.',
              of: [standaloneTwoColumnBodyMember({headings: false})],
            }),
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'image',
              description:
                'Square SVG, shown at 124 x 124 beside the card on tablets and desktops (hidden on phones). Decorative: no alt text needed. Without one the panel stays empty.',
              options: {accept: 'image/svg+xml,image/png,image/webp'},
            }),
            defineField({
              name: 'guideType',
              title: 'Type of guides',
              type: 'string',
              description: 'Sets the small icon on the links and images of this group.',
              options: {
                list: toSanityList(GUIDE_GROUPS_TYPES),
                layout: 'radio',
                direction: 'horizontal',
              },
              initialValue: GUIDE_GROUPS_DEFAULTS.type,
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'guides',
              title: 'Guides',
              type: 'array',
              description: `The card shows the first ${GUIDE_GROUPS_LIMITS.guidesOnCard} as links; "More detail" and the group tab show them all with image and excerpt.`,
              validation: (Rule) =>
                Rule.required().min(GUIDE_GROUPS_LIMITS.guidesMin).max(GUIDE_GROUPS_LIMITS.guidesMax),
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'guideGroupGuide',
                  title: 'Guide',
                  icon: DocumentTextIcon,
                  fields: [
                    defineField({
                      name: 'eyebrow',
                      title: 'Eyebrow',
                      type: 'string',
                      description: 'Optional short line above the title, on the image, e.g. a series name.',
                      validation: (Rule) => Rule.max(GUIDE_GROUPS_LIMITS.guideEyebrowMax),
                    }),
                    defineField({
                      name: 'title',
                      title: 'Title',
                      type: 'string',
                      description: 'Shown as an H3 on the image, and as the link text on the card.',
                      validation: (Rule) => Rule.required().max(GUIDE_GROUPS_LIMITS.guideTitleMax),
                    }),
                    defineField({
                      name: 'excerpt',
                      title: 'Excerpt',
                      type: 'text',
                      rows: 4,
                      description: 'The page shows the first 4 lines (3 on phones).',
                      validation: (Rule) =>
                        Rule.max(GUIDE_GROUPS_LIMITS.excerptRecommendedMax).warning(
                          `Keep it under ${GUIDE_GROUPS_LIMITS.excerptRecommendedMax} characters: only the first lines show.`,
                        ),
                    }),
                    defineField({
                      name: 'image',
                      title: 'Image',
                      type: 'image',
                      description:
                        'Landscape image behind the title (about 2:1, darkened at the bottom). Set the hotspot. Decorative: no alt text needed. Without one the title sits on dark blue.',
                      options: {hotspot: true},
                    }),
                    defineField({
                      name: 'href',
                      title: 'Link',
                      type: 'string',
                      description: 'A path (/blog/open-indoor-playground, no trailing slash) or a full URL.',
                      validation: (Rule) => [
                        Rule.required().custom((value: string | undefined) =>
                          !value || LINK_PATTERN.test(value) ? true : 'Use a path starting with / or https://….',
                        ),
                        Rule.custom((value: string | undefined) =>
                          value && value.length > 1 && /^\/[^?#]*\/([?#]|$)/.test(value)
                            ? 'Our pages have no trailing slash: remove the last /.'
                            : true,
                        ).warning(),
                      ],
                    }),
                  ],
                  preview: {
                    select: {title: 'title', subtitle: 'href', media: 'image'},
                    prepare({title, subtitle, media}: {title?: string; subtitle?: string; media?: PreviewValue['media']}) {
                      return {title: title || 'Guide', subtitle, media: media || DocumentTextIcon}
                    },
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: {label: 'label', headline: 'headline', guides: 'guides', media: 'icon'},
            prepare({
              label,
              headline,
              guides,
              media,
            }: {
              label?: string
              headline?: string
              guides?: unknown[]
              media?: PreviewValue['media']
            }) {
              const count = Array.isArray(guides) ? guides.length : 0
              return {
                title: label || 'Group',
                subtitle: [`${count} guide${count === 1 ? '' : 's'}`, headline].filter(Boolean).join(' · '),
                media: media || StackCompactIcon,
              }
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      description: 'The tabs always keep 24px above them. None is for a block right under a hero.',
      options: {list: toSanityList(GUIDE_GROUPS_PADDINGS), layout: 'radio', direction: 'horizontal'},
      initialValue: GUIDE_GROUPS_DEFAULTS.paddingTop,
    }),
    defineField({
      name: 'paddingBottom',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      options: {list: toSanityList(GUIDE_GROUPS_PADDINGS), layout: 'radio', direction: 'horizontal'},
      initialValue: GUIDE_GROUPS_DEFAULTS.paddingBottom,
    }),
  ],
  preview: {
    select: {groups: 'groups'},
    prepare({groups}: {groups?: Array<{label?: string}>}) {
      const labels = (Array.isArray(groups) ? groups : []).map((group) => group?.label).filter(Boolean)
      return {
        title: labels.length > 0 ? labels.join(', ') : 'Guide Groups',
        subtitle: `Guide groups · ${labels.length} group${labels.length === 1 ? '' : 's'}`,
        media: BookIcon,
      }
    },
  },
})
