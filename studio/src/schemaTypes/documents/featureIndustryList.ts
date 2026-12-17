import {defineArrayMember, defineField, defineType} from 'sanity'
import {ThListIcon} from '@sanity/icons/ThList'
import {FEATURE_INDUSTRY_SELECTOR_LIMITS} from '../../../../astro-app/src/components/featureIndustrySelector/options'

/**
 * Accepts a site path (/industries/bowling, no // or /\ start) or a full
 * http(s) URL. Same rule the component applies before rendering a link.
 */
const LINK_PATTERN = /^(\/(?![/\\])\S*|https?:\/\/\S+)$/

/**
 * Feature Industry List (global)
 * The industries shown by the Feature Industry Selector block on feature
 * pages. Live has two lists: the full list (19 industries, most pages) and a
 * short list (13, with slightly different labels and links). Each list is
 * one document; the block picks a list. Edit a list once and every page that
 * uses it updates. The old Industry Selector global is separate and unchanged.
 */
export const featureIndustryList = defineType({
  name: 'featureIndustryList',
  title: 'Feature Industry List',
  type: 'document',
  icon: ThListIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Name',
      type: 'string',
      description: 'Internal name, shown in Studio when a page picks a list, e.g. "Full list (19 industries)".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'industries',
      title: 'Industries',
      type: 'array',
      description: 'In display order. Shown as icon links on desktop and as a select on phones.',
      validation: (Rule) =>
        Rule.required()
          .min(FEATURE_INDUSTRY_SELECTOR_LIMITS.industriesMin)
          .max(FEATURE_INDUSTRY_SELECTOR_LIMITS.industriesMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'featureIndustry',
          title: 'Industry',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              description: 'Shown on the card and in the phone select. Also the link text.',
              validation: (Rule) => Rule.required().max(FEATURE_INDUSTRY_SELECTOR_LIMITS.industryLabelMax),
            }),
            defineField({
              name: 'href',
              title: 'Link',
              type: 'string',
              description: 'The industry page: a path (/industries/bowling) or a full URL.',
              validation: (Rule) =>
                Rule.required().custom((value: string | undefined) =>
                  !value || LINK_PATTERN.test(value) ? true : 'Use a path starting with / or a full https:// URL.',
                ),
            }),
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'image',
              description:
                'Square icon, shown at 48 x 48 (SVG preferred). Decorative: the label already names the link, so it has no alt text.',
              options: {accept: 'image/svg+xml,image/png,image/webp'},
            }),
          ],
          preview: {
            select: {title: 'label', subtitle: 'href', media: 'icon'},
            prepare({title, subtitle, media}) {
              return {title: title || 'Industry', subtitle: subtitle || 'No link', media}
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'title', industries: 'industries', media: 'industries.0.icon'},
    prepare({title, industries, media}) {
      const count = Array.isArray(industries) ? industries.length : 0
      return {
        title: title || 'Feature industry list',
        subtitle: `${count} industr${count === 1 ? 'y' : 'ies'}`,
        media: media || ThListIcon,
      }
    },
  },
})
