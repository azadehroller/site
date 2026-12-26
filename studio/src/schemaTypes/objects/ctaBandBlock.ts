import {defineType, defineField} from 'sanity'
import {LaunchIcon} from '@sanity/icons/Launch'
import {
  CTA_BAND_BUTTON_COLOURS,
  CTA_BAND_COPY_WIDTHS,
  CTA_BAND_DEFAULTS,
  CTA_BAND_HEADING_SIZES,
  CTA_BAND_HEADING_WRAPS,
  CTA_BAND_IMAGE_SIDES,
  CTA_BAND_LIMITS,
  CTA_BAND_THEMES,
  toSanityList,
} from '../../../../astro-app/src/components/ctaBand/options'
import {LINK_OR_CONSENSUS_ACTIONS} from '../../../../astro-app/src/components/consensus/options'
import {blockImageField, blockLinkField} from './blockFields'
import {consensusFields, opensConsensusDemo} from './consensusFields'

const THEME_LABELS: Record<string, string> = Object.fromEntries(
  CTA_BAND_THEMES.map(({title, value}) => [value, title]),
)

/**
 * Accepts #anchor, /path, http(s)://, mailto: and tel:. A path may not start
 * with // or /\ (browsers read both as another host).
 */
const LINK_PATTERN = /^(#[A-Za-z][\w-]*|\/(?![/\\])\S*|https?:\/\/\S+|mailto:\S+|tel:\S+)$/

/**
 * CTA Band: a coloured band with an H2, an optional sentence and one button.
 * Heading and text on the left, button on the right; stacked on small screens.
 * The theme sets the background and text colour; the button is navy by
 * default (white on the dark themes) or red. Usable on
 * any page; the live Get Started page closes with one ("Run your business all
 * from one platform").
 */
export default defineType({
  name: 'ctaBandBlock',
  title: 'CTA Band',
  type: 'object',
  icon: LaunchIcon,
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      description: 'Optional. Small capitals above the heading.',
      validation: (Rule) => Rule.max(CTA_BAND_LIMITS.eyebrowMax),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Shown as an H2.',
      validation: (Rule) => Rule.required().max(CTA_BAND_LIMITS.headingMax),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 3,
      description: 'Optional. One or two sentences under the heading.',
      validation: (Rule) =>
        Rule.max(CTA_BAND_LIMITS.textRecommendedMax).warning(
          `Keep it under ${CTA_BAND_LIMITS.textRecommendedMax} characters so the band stays short.`,
        ),
    }),
    defineField({
      name: 'button',
      title: 'Button',
      type: 'object',
      options: {collapsible: false},
      validation: (Rule) => Rule.required(),
      fields: [
        defineField({
          name: 'label',
          title: 'Label',
          type: 'string',
          description: 'Say what happens, e.g. "Get started now" (not "Click here").',
          validation: (Rule) => Rule.required().max(CTA_BAND_LIMITS.buttonLabelMax),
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
          name: 'href',
          title: 'Link',
          type: 'string',
          description:
            'A section on this page (#book-a-demo), a path (/pricing, no trailing slash) or a full URL.',
          hidden: ({parent}) => opensConsensusDemo(parent),
          validation: (Rule) => [
            Rule.custom((value: string | undefined, context) => {
              if (opensConsensusDemo(context.parent)) return true
              if (!value) return 'Add a link.'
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
          hidden: ({parent}) => opensConsensusDemo(parent),
          initialValue: false,
          validation: (Rule) =>
            Rule.custom((value, context) => {
              const href = (context.parent as {href?: string} | undefined)?.href
              return value && href?.startsWith('#')
                ? 'A #section link opens a second copy of this page in a new tab. Turn this off.'
                : true
            }).warning(),
        }),
      ],
    }),
    blockLinkField({
      name: 'secondButton',
      title: 'Second button',
      description: 'Optional. Outlined, beside the first button.',
      consensus: true,
    }),
    defineField({
      name: 'buttonColour',
      title: 'Button colour',
      type: 'string',
      description: 'Navy is the default. On the navy, dark blue and bright blue themes a navy button shows as white so it stays visible.',
      options: {
        list: toSanityList(CTA_BAND_BUTTON_COLOURS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: CTA_BAND_DEFAULTS.buttonColour,
    }),
    defineField({
      name: 'theme',
      title: 'Theme',
      type: 'string',
      description: 'Sets the background and text colour.',
      options: {
        list: toSanityList(CTA_BAND_THEMES),
        layout: 'radio',
      },
      initialValue: CTA_BAND_DEFAULTS.theme,
      validation: (Rule) => Rule.required(),
    }),
    blockImageField({
      name: 'image',
      title: 'Picture',
      description:
        'Optional. Fills half of the band and moves the buttons under the text. Below 1024px it sits on top. At least 1440px wide; the edges are cropped to fit.',
      altHelp: 'Describe the picture if it adds information. Leave empty if it is decoration.',
    }),
    blockImageField({
      name: 'phoneImage',
      title: 'Picture on phones',
      description: 'Optional. Replaces the picture on screens under 768px.',
      altHelp: 'Not used: the alt text of the picture above applies.',
      hidden: ({parent}) => !parent?.image?.asset,
    }),
    defineField({
      name: 'imageSide',
      title: 'Picture side',
      type: 'string',
      options: {list: toSanityList(CTA_BAND_IMAGE_SIDES), layout: 'radio', direction: 'horizontal'},
      initialValue: CTA_BAND_DEFAULTS.imageSide,
      hidden: ({parent}) => !parent?.image?.asset,
    }),
    // No initial value on the optional looks below: unset is the usual look.
    defineField({
      name: 'headingSize',
      title: 'Heading size',
      type: 'string',
      description: 'Leave empty for the usual size. Small suits a long heading.',
      options: {list: toSanityList(CTA_BAND_HEADING_SIZES), layout: 'dropdown'},
    }),
    defineField({
      name: 'headingWrap',
      title: 'Heading line breaks',
      type: 'string',
      description: 'Leave empty for balanced lines. Fill the width uses the whole column before it breaks.',
      options: {list: toSanityList(CTA_BAND_HEADING_WRAPS), layout: 'dropdown'},
    }),
    defineField({
      name: 'copyWidth',
      title: 'Text width',
      type: 'string',
      description: 'Leave empty for the usual width. Wide leaves less room for the button: a long label moves under the text.',
      options: {list: toSanityList(CTA_BAND_COPY_WIDTHS), layout: 'dropdown'},
    }),
    defineField({
      name: 'extraSpaceBelow',
      title: 'Extra space under the text',
      type: 'boolean',
      description: 'Adds 48px under the text on tablets and desktops, as on some live industry sub-pages.',
    }),
  ],
  preview: {
    select: {heading: 'heading', label: 'button.label', theme: 'theme'},
    prepare({heading, label, theme}: {heading?: string; label?: string; theme?: string}) {
      return {
        title: heading || 'CTA Band',
        subtitle: [
          'CTA band',
          (THEME_LABELS[theme ?? ''] || THEME_LABELS[CTA_BAND_DEFAULTS.theme]).split(' (')[0],
          label,
        ]
          .filter(Boolean)
          .join(' · '),
        media: LaunchIcon,
      }
    },
  },
})
