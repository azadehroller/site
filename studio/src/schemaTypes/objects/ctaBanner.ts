import {defineType, defineField, defineArrayMember} from 'sanity'
import {BulbOutlineIcon} from '@sanity/icons/BulbOutline'
import {
  CTA_BANNER_ALIGNMENTS,
  CTA_BANNER_BACKGROUNDS,
  CTA_BANNER_BUTTON_STYLES,
  CTA_BANNER_DEFAULTS,
  CTA_BANNER_EYEBROW_COLORS,
  CTA_BANNER_HEADING_LEVELS,
  CTA_BANNER_IMAGE_LOADING,
  CTA_BANNER_LIMITS,
  CTA_BANNER_PADDINGS,
  CTA_BANNER_TEXT_COLORS,
  CTA_BANNER_THEMES,
  toSanityList,
} from '../../../../astro-app/src/components/ctaBanner/options'
import {LINK_OR_CONSENSUS_ACTIONS} from '../../../../astro-app/src/components/consensus/options'
import {consensusFields, opensConsensusDemo} from './consensusFields'
import {
  ThemeAwareCtaBannerBackgroundInput,
  ThemeAwareEyebrowColorInput,
  ThemeAwareTextColorInput,
} from '../../components/ThemeAwareOptionsInput'

const BACKGROUND_LABELS: Record<string, string> = Object.fromEntries(
  CTA_BANNER_BACKGROUNDS.map(({title, value}) => [value, title]),
)

const BUTTON_STYLE_LABELS: Record<string, string> = Object.fromEntries(
  CTA_BANNER_BUTTON_STYLES.map(({title, value}) => [value, title]),
)

/**
 * CTA Banner: eyebrow, heading, short text and up to two buttons, with an
 * optional wide image below (live homepage "Run your business all from one
 * platform"). Colours, spacing and button styles use the same constrained
 * lists as the other new blocks; the background list adds a white-to-light-blue fade.
 */
export default defineType({
  name: 'ctaBanner',
  title: 'CTA Banner',
  type: 'object',
  icon: BulbOutlineIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'media', title: 'Image'},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'object',
      group: 'content',
      options: {collapsible: true, collapsed: false},
      fields: [
        defineField({
          name: 'text',
          title: 'Text',
          type: 'string',
          description: 'Short line above the heading. Shown in capitals.',
        }),
        defineField({
          name: 'color',
          title: 'Colour',
          type: 'string',
          options: {
            list: toSanityList(CTA_BANNER_EYEBROW_COLORS),
            layout: 'dropdown',
          },
          initialValue: CTA_BANNER_DEFAULTS.eyebrowColor,
          components: {input: ThemeAwareEyebrowColorInput},
        }),
      ],
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'object',
      group: 'content',
      options: {collapsible: true, collapsed: false},
      fields: [
        defineField({
          name: 'text',
          title: 'Text',
          type: 'string',
          validation: (Rule) => Rule.required().max(CTA_BANNER_LIMITS.headingMax),
        }),
        defineField({
          name: 'level',
          title: 'Heading level',
          type: 'string',
          description:
            'Sets the page outline, not the look. Keep H2 unless this sits inside another H2 section.',
          options: {
            list: toSanityList(CTA_BANNER_HEADING_LEVELS),
            layout: 'radio',
            direction: 'horizontal',
          },
          initialValue: CTA_BANNER_DEFAULTS.headingLevel,
        }),
      ],
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'One or two sentences under the heading. Line breaks you type are kept, so avoid them unless needed.',
      validation: (Rule) =>
        Rule.max(CTA_BANNER_LIMITS.textRecommendedMax).warning(
          `Keep it under ${CTA_BANNER_LIMITS.textRecommendedMax} characters so the section stays scannable.`,
        ),
    }),
    defineField({
      name: 'buttons',
      title: 'Buttons',
      type: 'array',
      group: 'content',
      description: 'Up to two. The first is the main action.',
      validation: (Rule) => Rule.max(CTA_BANNER_LIMITS.maxButtons),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'ctaBannerButton',
          title: 'Button',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              description: 'Say where it goes, e.g. "View pricing" (not "Click here").',
              validation: (Rule) => Rule.required().max(CTA_BANNER_LIMITS.buttonLabelMax),
            }),
            defineField({
              name: 'action',
              title: 'Action',
              type: 'string',
              description: 'Leave empty for a link.',
              options: {list: toSanityList(LINK_OR_CONSENSUS_ACTIONS), layout: 'radio'},
            }),
            ...consensusFields(),
            defineField({
              name: 'link',
              title: 'Link',
              type: 'object',
              options: {collapsible: false},
              hidden: ({parent}) => opensConsensusDemo(parent),
              validation: (Rule) =>
                Rule.custom((value: {href?: string} | undefined, context) =>
                  value?.href || opensConsensusDemo(context.parent) ? true : 'Add a URL.',
                ),
              fields: [
                defineField({
                  name: 'href',
                  title: 'URL',
                  type: 'url',
                  description:
                    'Full URL (https://www.roller.software/pricing) or a path (/pricing). No trailing slash on our own pages.',
                  validation: (Rule) =>
                    Rule.uri({allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel']}),
                }),
                defineField({
                  name: 'openInNewTab',
                  title: 'Open in new tab',
                  type: 'boolean',
                  initialValue: false,
                }),
                defineField({
                  name: 'noFollow',
                  title: 'No follow',
                  type: 'boolean',
                  initialValue: false,
                }),
              ],
            }),
            defineField({
              name: 'style',
              title: 'Variation',
              type: 'string',
              description: 'Choose the button look, not a colour. Red for the main action, Outlined for the second on light backgrounds.',
              options: {
                list: toSanityList(CTA_BANNER_BUTTON_STYLES),
                layout: 'dropdown',
              },
              initialValue: CTA_BANNER_DEFAULTS.buttonStyle,
            }),
          ],
          preview: {
            select: {label: 'label', style: 'style', href: 'link.href'},
            prepare({label, style, href}) {
              return {
                title: label || 'Button',
                subtitle: [BUTTON_STYLE_LABELS[style] || style, href].filter(Boolean).join(' · '),
              }
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      group: 'media',
      description: 'Optional wide image under the buttons, e.g. a product dashboard. Shown at up to 1312px wide.',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
          description: 'Describe what the image shows for people who cannot see it, e.g. "ROLLER dashboard showing revenue by day and by sales channel".',
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'imageLoading',
      title: 'Image loading',
      type: 'string',
      group: 'media',
      description: 'Lazy is right unless this is the first section on the page.',
      options: {
        list: toSanityList(CTA_BANNER_IMAGE_LOADING),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: CTA_BANNER_DEFAULTS.imageLoading,
      hidden: ({parent}) => !parent?.image?.asset,
    }),
    defineField({
      name: 'theme',
      title: 'Theme',
      type: 'string',
      group: 'layout',
      description:
        'Light theme uses dark text on a light background, dark theme the opposite. Colour options below follow the theme.',
      options: {
        list: toSanityList(CTA_BANNER_THEMES),
        layout: 'radio',
      },
      initialValue: CTA_BANNER_DEFAULTS.theme,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      description:
        'The fade runs from white at the top to light blue at the bottom, so it leads into a light blue section below.',
      options: {
        list: toSanityList(CTA_BANNER_BACKGROUNDS),
        layout: 'radio',
      },
      initialValue: CTA_BANNER_DEFAULTS.background,
      validation: (Rule) => Rule.required(),
      components: {input: ThemeAwareCtaBannerBackgroundInput},
    }),
    defineField({
      name: 'textColor',
      title: 'Text colour',
      type: 'string',
      group: 'layout',
      description: 'Applies to the heading and text. Options follow the theme.',
      options: {
        list: toSanityList(CTA_BANNER_TEXT_COLORS),
        layout: 'radio',
      },
      initialValue: CTA_BANNER_DEFAULTS.textColor,
      components: {input: ThemeAwareTextColorInput},
    }),
    defineField({
      name: 'alignment',
      title: 'Alignment',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(CTA_BANNER_ALIGNMENTS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: CTA_BANNER_DEFAULTS.alignment,
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(CTA_BANNER_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: CTA_BANNER_DEFAULTS.paddingTop,
    }),
    defineField({
      name: 'paddingBottom',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      description: 'None lets the image sit on the bottom edge of the section (live homepage).',
      options: {
        list: toSanityList(CTA_BANNER_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: CTA_BANNER_DEFAULTS.paddingBottom,
    }),
  ],
  preview: {
    select: {
      heading: 'heading.text',
      eyebrow: 'eyebrow.text',
      background: 'background',
      media: 'image',
    },
    prepare({heading, eyebrow, background, media}) {
      return {
        title: heading || eyebrow || 'CTA Banner',
        subtitle: `CTA banner · ${BACKGROUND_LABELS[background] || BACKGROUND_LABELS[CTA_BANNER_DEFAULTS.background]}`,
        media: media || BulbOutlineIcon,
      }
    },
  },
})
