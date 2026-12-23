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
 * The icon links shown by the Feature Industry Selector block. Live has two
 * industry lists on feature pages: the full list (19 industries, most pages)
 * and a short list (13, with slightly different labels and links), plus the
 * feature links on the industry pages (16 features and "See all features")
 * and the index list (19, icons for the dark card on /industries).
 * Each list is one document; the block picks a list. Edit a list once and
 * every page that uses it updates. The old Industry Selector global is
 * separate and unchanged.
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
      description:
        'Internal name, shown in Studio when a page picks a list, e.g. "Full list (19 industries)" or "Feature links (16 features)".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'industries',
      title: 'Links',
      type: 'array',
      description:
        'In display order (industries, or features for the feature links list). Shown as icon links on desktop and as a select on phones, unless the block uses the "Feature links" style.',
      validation: (Rule) =>
        Rule.required()
          .min(FEATURE_INDUSTRY_SELECTOR_LIMITS.industriesMin)
          .max(FEATURE_INDUSTRY_SELECTOR_LIMITS.industriesMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'featureIndustry',
          title: 'Link',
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
              description: 'The page it opens: a path (/industries/bowling, /features/pos) or a full URL.',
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
              return {title: title || 'Link', subtitle: subtitle || 'No link', media}
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'closingLink',
      title: 'Closing link',
      type: 'object',
      description:
        'Optional link under the icon links, e.g. "See all features" → /features. Shown on every page that uses this list; on phones it is the only link when the block uses the "Feature links" style.',
      options: {collapsible: true, collapsed: false},
      fields: [
        defineField({
          name: 'label',
          title: 'Label',
          type: 'string',
          description: 'Say where it goes, e.g. "See all features". Needs a link too.',
          validation: (Rule) =>
            Rule.max(FEATURE_INDUSTRY_SELECTOR_LIMITS.closingLinkLabelMax).custom((value, context) => {
              const parent = context.parent as {href?: string} | undefined
              return parent?.href && !value ? 'Add a label, or remove the link.' : true
            }),
        }),
        defineField({
          name: 'href',
          title: 'Link',
          type: 'string',
          description: 'A path (/features, no trailing slash) or a full URL.',
          validation: (Rule) => [
            Rule.custom((value: string | undefined, context) => {
              const parent = context.parent as {label?: string} | undefined
              if (!value) return parent?.label ? 'Add a link, or remove the label.' : true
              return LINK_PATTERN.test(value) ? true : 'Use a path starting with / or a full https:// URL.'
            }),
            Rule.custom((value: string | undefined) =>
              value && value.length > 1 && /^\/[^?#]*\/([?#]|$)/.test(value)
                ? 'Our pages have no trailing slash: remove the last /.'
                : true,
            ).warning(),
          ],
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
        subtitle: `${count} link${count === 1 ? '' : 's'}`,
        media: media || ThListIcon,
      }
    },
  },
})
