import {defineType, defineField} from 'sanity'
import {TextIcon} from '@sanity/icons/Text'
import {
  STANDALONE_ONE_COLUMN_ALIGNMENTS,
  STANDALONE_ONE_COLUMN_BACKGROUND_POSITIONS,
  STANDALONE_ONE_COLUMN_BACKGROUND_SIZES,
  STANDALONE_ONE_COLUMN_BACKGROUNDS,
  STANDALONE_ONE_COLUMN_BODY_SIZES,
  STANDALONE_ONE_COLUMN_BOXED,
  STANDALONE_ONE_COLUMN_BUTTON_POSITIONS,
  STANDALONE_ONE_COLUMN_DEFAULTS,
  STANDALONE_ONE_COLUMN_EYEBROW_COLORS,
  STANDALONE_ONE_COLUMN_FORM_LAYOUTS,
  STANDALONE_ONE_COLUMN_HEADING_LEVELS,
  STANDALONE_ONE_COLUMN_HEADING_SIZES,
  STANDALONE_ONE_COLUMN_HEADING_WRAPS,
  STANDALONE_ONE_COLUMN_IMAGE_POSITIONS,
  STANDALONE_ONE_COLUMN_IMAGE_WIDTHS,
  STANDALONE_ONE_COLUMN_LIMITS,
  STANDALONE_ONE_COLUMN_PADDINGS,
  STANDALONE_ONE_COLUMN_TEXT_COLORS,
  STANDALONE_ONE_COLUMN_TEXT_WIDTHS,
  STANDALONE_ONE_COLUMN_THEMES,
  toSanityList,
} from '../../../../astro-app/src/components/standaloneOneColumn/options'
import {
  ThemeAwareOneColumnBackgroundInput,
  ThemeAwareOneColumnEyebrowColorInput,
  ThemeAwareTextColorInput,
} from '../../components/ThemeAwareOptionsInput'
import {
  standaloneTwoColumnBodyMember,
  standaloneTwoColumnButtonMember,
} from './standaloneTwoColumnBlock'
import {anchorIdField} from './blockFields'

/**
 * True when this array item is a Standalone One Column Block whose heading the
 * site renders as an <h1> (level H1 and non-empty text). Mirrors
 * StandaloneOneColumnBlock.astro; used by page-level H1 checks.
 */
export function rendersStandaloneOneColumnH1(item: unknown): boolean {
  if (!item || typeof item !== 'object') return false
  const block = item as {_type?: string; heading?: {level?: string; text?: string}}
  return (
    block._type === 'standaloneOneColumnBlock' &&
    block.heading?.level === 'h1' &&
    typeof block.heading.text === 'string' &&
    block.heading.text.trim().length > 0
  )
}

/** value → lower-case title, so the preview shows "navy gradient (hero)", not "navyGradient". */
function titleMap(options: readonly {title: string; value: string}[]): Record<string, string> {
  return Object.fromEntries(options.map((option) => [option.value, option.title.toLowerCase()]))
}

const alignmentTitles = titleMap(STANDALONE_ONE_COLUMN_ALIGNMENTS)
const themeTitles = titleMap(STANDALONE_ONE_COLUMN_THEMES)
const backgroundTitles = titleMap(STANDALONE_ONE_COLUMN_BACKGROUNDS)

/** The image field holds an uploaded asset (an alt-only object does not count). */
function hasImageAsset(parent: unknown): boolean {
  if (!parent || typeof parent !== 'object') return false
  const image = (parent as {image?: {asset?: unknown}}).image
  return Boolean(image?.asset)
}

/** The block sits in a card (any surround other than "No card"). */
function isBoxed(parent: unknown): boolean {
  const boxed = (parent as {boxed?: string} | undefined)?.boxed
  return Boolean(boxed) && boxed !== 'none'
}

/**
 * One column of copy: optional eyebrow, heading, rich text and up to two
 * buttons, centred or left aligned, and an optional image above or below the
 * text. Section intros such as "USER REVIEWS / See what other operators have
 * to say", and the boxed promo card (bowling QubicaAMF). Theme, backgrounds,
 * colours, paragraph sizes, spacing and the button object match the
 * Standalone Two Column Block.
 */
export default defineType({
  name: 'standaloneOneColumnBlock',
  title: 'Standalone One Column Block',
  type: 'object',
  icon: TextIcon,
  description:
    'Eyebrow, heading, text and buttons in one column, with an optional image above or below (a logo lockup or logo wall) and an optional HubSpot form at the end. Centred or left aligned, full width or as a boxed card.',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    // ─── Content ────────────────────────────────────────────────────────────
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'object',
      group: 'content',
      description:
        'Optional short line above the heading, e.g. "USER REVIEWS". Shown in capitals. Never a heading.',
      options: {collapsible: true, collapsed: false},
      fields: [
        defineField({
          name: 'text',
          title: 'Text',
          type: 'string',
          validation: (Rule) => Rule.max(STANDALONE_ONE_COLUMN_LIMITS.eyebrowMax),
        }),
        defineField({
          name: 'color',
          title: 'Color',
          type: 'string',
          options: {
            list: toSanityList(STANDALONE_ONE_COLUMN_EYEBROW_COLORS),
            layout: 'dropdown',
          },
          initialValue: STANDALONE_ONE_COLUMN_DEFAULTS.eyebrowColor,
          components: {input: ThemeAwareOneColumnEyebrowColorInput},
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
          validation: (Rule) => Rule.required().error('Add a heading.'),
        }),
        defineField({
          name: 'level',
          title: 'Heading level',
          type: 'string',
          description:
            'Sets the page outline and the size. H1 is the large hero heading: choose it only for the hero at the top of the page (every page needs exactly one H1). Section intros are H2. H3 and H4 look the same as H2; use them only under a section that already has a higher heading.',
          options: {
            list: toSanityList(STANDALONE_ONE_COLUMN_HEADING_LEVELS),
            layout: 'radio',
            direction: 'horizontal',
          },
          initialValue: STANDALONE_ONE_COLUMN_DEFAULTS.headingLevel,
        }),
        // No initial value on size and line breaks: unset is the usual look.
        defineField({
          name: 'size',
          title: 'Size',
          type: 'string',
          description: 'Leave empty for the usual size: the section heading, or the hero size for an H1. Section gives an H1 the smaller phone size of a section heading; Large is the bigger hero of the solution pages; Medium has no effect on an H1. In a boxed card the size is fixed.',
          options: {
            list: toSanityList(STANDALONE_ONE_COLUMN_HEADING_SIZES),
            layout: 'dropdown',
          },
        }),
        defineField({
          name: 'wrap',
          title: 'Line breaks',
          type: 'string',
          description: 'Leave empty for balanced lines. Fill the width uses the whole column before it breaks.',
          options: {
            list: toSanityList(STANDALONE_ONE_COLUMN_HEADING_WRAPS),
            layout: 'dropdown',
          },
        }),
      ],
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      group: 'content',
      description: 'Optional. Keep it short: an intro of one or two paragraphs reads best.',
      of: [standaloneTwoColumnBodyMember({headings: false})],
    }),
    defineField({
      name: 'bodySize',
      title: 'Paragraph size',
      type: 'string',
      group: 'content',
      description: 'Extra large is for a hero intro under an H1.',
      options: {
        list: toSanityList(STANDALONE_ONE_COLUMN_BODY_SIZES),
        layout: 'radio',
      },
      initialValue: STANDALONE_ONE_COLUMN_DEFAULTS.bodySize,
    }),
    defineField({
      name: 'textWidth',
      title: 'Text width',
      type: 'string',
      group: 'content',
      description:
        'Leave empty for lines of a readable length. Wide uses the whole column: only for a short hero intro. Extra large paragraphs are always wide.',
      options: {
        list: toSanityList(STANDALONE_ONE_COLUMN_TEXT_WIDTHS),
        layout: 'dropdown',
      },
    }),
    defineField({
      name: 'buttons',
      title: 'Buttons',
      type: 'array',
      group: 'content',
      description:
        'Optional. Up to two buttons. Each opens a link, plays a Wistia video or opens a Consensus demo. Centred alignment centres them too.',
      validation: (Rule) => Rule.max(STANDALONE_ONE_COLUMN_LIMITS.buttonsMax),
      of: [standaloneTwoColumnButtonMember()],
    }),
    defineField({
      name: 'buttonPosition',
      title: 'Button position',
      type: 'string',
      group: 'content',
      description: 'Leave empty to keep the buttons under the text. Beside works with left aligned text, without a card or an image below the text; phones always stack.',
      options: {
        list: toSanityList(STANDALONE_ONE_COLUMN_BUTTON_POSITIONS),
        layout: 'dropdown',
      },
      hidden: ({parent}) =>
        !parent?.buttons?.length ||
        parent?.alignment !== 'left' ||
        isBoxed(parent) ||
        (hasImageAsset(parent) && parent?.imagePosition === 'below'),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      group: 'content',
      description:
        'Optional. A partner logo lockup above the heading, a logo wall below the text, or award badges beside the text in a card (one file: combine several badges into one image). It is part of the content, so it needs alt text. For a decorative picture behind the section use "Background image" (Layout) instead.',
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
          description:
            'What the image shows, e.g. "ROLLER and QubicaAMF logos". Do not repeat the heading.',
          validation: (Rule) =>
            Rule.custom((alt, context) => {
              const parent = context.parent as {asset?: unknown} | undefined
              if (!parent?.asset) return true
              return typeof alt === 'string' && alt.trim()
                ? true
                : 'Add alt text: describe what the image shows.'
            }),
        }),
      ],
    }),
    defineField({
      name: 'imagePosition',
      title: 'Image position',
      type: 'string',
      group: 'content',
      description:
        'Below puts the image between the text and the buttons. Beside is for a boxed card on wide screens: left aligned text on three quarters, the image on the last quarter; phones and tablets stack them.',
      options: {
        list: toSanityList(STANDALONE_ONE_COLUMN_IMAGE_POSITIONS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: STANDALONE_ONE_COLUMN_DEFAULTS.imagePosition,
      validation: (Rule) =>
        Rule.custom((value, context) =>
          value === 'beside' && hasImageAsset(context.parent) && !isBoxed(context.parent)
            ? 'Beside needs a boxed card (Layout). Without one the image shows above the text.'
            : true,
        ).warning(),
      hidden: ({parent}) => !hasImageAsset(parent),
    }),
    defineField({
      name: 'imageWidth',
      title: 'Image max width',
      type: 'string',
      group: 'content',
      description:
        'The largest width the image may take. It never grows past its own size and shrinks on phones. Small suits logos.',
      options: {
        list: toSanityList(STANDALONE_ONE_COLUMN_IMAGE_WIDTHS),
        layout: 'radio',
      },
      initialValue: STANDALONE_ONE_COLUMN_DEFAULTS.imageWidth,
      hidden: ({parent}) =>
        !hasImageAsset(parent) || (parent?.imagePosition === 'beside' && isBoxed(parent)),
    }),
    defineField({
      name: 'form',
      title: 'HubSpot form',
      type: 'reference',
      group: 'content',
      to: [{type: 'hubspotForm'}],
      description:
        'Optional. Shows a form from the HubSpot forms library under the text. Its fields, button text and thank-you message are set in HubSpot. The form only shows on the live site; local, staging and preview sites show a placeholder.',
    }),
    // No initial value: unset is one column.
    defineField({
      name: 'formLayout',
      title: 'Form layout',
      type: 'string',
      group: 'content',
      description:
        'Leave empty for one column. Two columns puts the last two rows of the form on the right, which suits a form that ends with a message box. Phones always show one column.',
      options: {
        list: toSanityList(STANDALONE_ONE_COLUMN_FORM_LAYOUTS),
        layout: 'dropdown',
      },
      hidden: ({parent}) => !parent?.form?._ref,
    }),

    // ─── Layout ─────────────────────────────────────────────────────────────
    anchorIdField('layout'),
    defineField({
      name: 'alignment',
      title: 'Alignment',
      type: 'string',
      group: 'layout',
      description:
        'Centred suits a section intro (the default). Left aligned lines up with the page grid.',
      options: {
        list: toSanityList(STANDALONE_ONE_COLUMN_ALIGNMENTS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: STANDALONE_ONE_COLUMN_DEFAULTS.alignment,
    }),
    defineField({
      name: 'theme',
      title: 'Theme',
      type: 'string',
      group: 'layout',
      description:
        'Light theme uses dark text on a light background. Dark theme uses light text on a dark background. Colour options below follow the theme.',
      options: {
        list: toSanityList(STANDALONE_ONE_COLUMN_THEMES),
        layout: 'radio',
      },
      initialValue: STANDALONE_ONE_COLUMN_DEFAULTS.theme,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(STANDALONE_ONE_COLUMN_BACKGROUNDS),
        layout: 'radio',
      },
      description:
        'Options follow the theme. Navy gradient (dark theme) is for a text-only page hero, as on the live /features page.',
      initialValue: STANDALONE_ONE_COLUMN_DEFAULTS.background,
      validation: (Rule) => Rule.required(),
      components: {input: ThemeAwareOneColumnBackgroundInput},
    }),
    defineField({
      name: 'boxed',
      title: 'Boxed card',
      type: 'string',
      group: 'layout',
      description:
        'Puts the block in a rounded card (up to 1250px wide) filled with the Background above (and the background image, if any); the area around the card takes the colour chosen here. Use a card for a promo that should stand apart, e.g. a navy partner card on light blue.',
      options: {
        list: toSanityList(STANDALONE_ONE_COLUMN_BOXED),
        layout: 'radio',
      },
      initialValue: STANDALONE_ONE_COLUMN_DEFAULTS.boxed,
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const parent = context.parent as {background?: string} | undefined
          if (!value || value === 'none' || !parent?.background) return true
          return value === parent.background
            ? 'The card and the area around it are the same colour, so the card will not show. Pick a different Background or surround.'
            : true
        }).warning(),
    }),
    defineField({
      name: 'surroundImage',
      title: 'Image around the card',
      type: 'image',
      group: 'layout',
      description:
        'Optional decorative image behind the card, over the colour around it: it fills the section and is cropped to fit. For a picture inside the card use "Background image" below. It has no alt text.',
      hidden: ({parent}) => !isBoxed(parent),
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Background image',
      type: 'image',
      group: 'layout',
      description:
        'Optional decorative image behind the section (or inside the card, when boxed), on top of the background colour (it replaces the navy gradient). Placed with the position and size options below. Decorative only: it has no alt text. Check the text stays readable on it.',
    }),
    defineField({
      name: 'backgroundPosition',
      title: 'Background image position',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(STANDALONE_ONE_COLUMN_BACKGROUND_POSITIONS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: STANDALONE_ONE_COLUMN_DEFAULTS.backgroundPosition,
      hidden: ({parent}) => !parent?.backgroundImage?.asset,
    }),
    defineField({
      name: 'backgroundSize',
      title: 'Background image size',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(STANDALONE_ONE_COLUMN_BACKGROUND_SIZES),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: STANDALONE_ONE_COLUMN_DEFAULTS.backgroundSize,
      hidden: ({parent}) => !parent?.backgroundImage?.asset,
    }),
    defineField({
      name: 'textColor',
      title: 'Text colour',
      type: 'string',
      group: 'layout',
      description: 'Applies to the heading and body. Options follow the theme.',
      options: {
        list: toSanityList(STANDALONE_ONE_COLUMN_TEXT_COLORS),
        layout: 'radio',
      },
      initialValue: STANDALONE_ONE_COLUMN_DEFAULTS.textColor,
      components: {input: ThemeAwareTextColorInput},
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      description: 'Small or None lets this intro sit close to the section above.',
      options: {
        list: toSanityList(STANDALONE_ONE_COLUMN_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: STANDALONE_ONE_COLUMN_DEFAULTS.padding,
    }),
    defineField({
      name: 'paddingBottom',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      description:
        'Use None when the next section continues the same background (for example, an intro followed by stats or a carousel).',
      options: {
        list: toSanityList(STANDALONE_ONE_COLUMN_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: STANDALONE_ONE_COLUMN_DEFAULTS.padding,
    }),
  ],
  preview: {
    select: {
      heading: 'heading.text',
      headingLevel: 'heading.level',
      eyebrow: 'eyebrow.text',
      alignment: 'alignment',
      theme: 'theme',
      background: 'background',
      boxed: 'boxed',
      form: 'form._ref',
      media: 'image',
    },
    prepare({heading, headingLevel, eyebrow, alignment, theme, background, boxed, form, media}) {
      const level = typeof headingLevel === 'string' ? `${headingLevel.toUpperCase()} · ` : ''
      const align =
        alignmentTitles[alignment] ?? alignmentTitles[STANDALONE_ONE_COLUMN_DEFAULTS.alignment]
      const themeTitle = themeTitles[theme] ?? themeTitles[STANDALONE_ONE_COLUMN_DEFAULTS.theme]
      const backgroundTitle =
        backgroundTitles[background] ?? backgroundTitles[STANDALONE_ONE_COLUMN_DEFAULTS.background]
      const card = typeof boxed === 'string' && boxed !== 'none' ? ' card' : ''
      return {
        title: heading || eyebrow || 'Standalone One Column Block',
        subtitle: `${level}${themeTitle} · ${backgroundTitle}${card} · ${align}${form ? ' · form' : ''}`,
        media,
      }
    },
  },
})
