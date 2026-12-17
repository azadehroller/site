import {defineType, defineField} from 'sanity'
import {TextIcon} from '@sanity/icons/Text'
import {
  STANDALONE_ONE_COLUMN_ALIGNMENTS,
  STANDALONE_ONE_COLUMN_BACKGROUND_POSITIONS,
  STANDALONE_ONE_COLUMN_BACKGROUND_SIZES,
  STANDALONE_ONE_COLUMN_BACKGROUNDS,
  STANDALONE_ONE_COLUMN_BODY_SIZES,
  STANDALONE_ONE_COLUMN_DEFAULTS,
  STANDALONE_ONE_COLUMN_EYEBROW_COLORS,
  STANDALONE_ONE_COLUMN_HEADING_LEVELS,
  STANDALONE_ONE_COLUMN_LIMITS,
  STANDALONE_ONE_COLUMN_PADDINGS,
  STANDALONE_ONE_COLUMN_TEXT_COLORS,
  STANDALONE_ONE_COLUMN_THEMES,
  toSanityList,
} from '../../../../astro-app/src/components/standaloneOneColumn/options'
import {
  ThemeAwareOneColumnBackgroundInput,
  ThemeAwareEyebrowColorInput,
  ThemeAwareTextColorInput,
} from '../../components/ThemeAwareOptionsInput'
import {
  standaloneTwoColumnBodyMember,
  standaloneTwoColumnButtonMember,
} from './standaloneTwoColumnBlock'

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

/**
 * One column of copy, no media: optional eyebrow, heading, rich text and up
 * to two buttons, centred or left aligned. Section intros such as
 * "USER REVIEWS / See what other operators have to say". Theme, backgrounds,
 * colours, paragraph sizes, spacing and the button object match the Standalone Two
 * Column Block.
 */
export default defineType({
  name: 'standaloneOneColumnBlock',
  title: 'Standalone One Column Block',
  type: 'object',
  icon: TextIcon,
  description:
    'Eyebrow, heading, text and buttons in one column, no image. Centred or left aligned.',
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
      name: 'buttons',
      title: 'Buttons',
      type: 'array',
      group: 'content',
      description:
        'Optional. Up to two buttons. Each opens a link or plays a Wistia video in a popover. Centred alignment centres them too.',
      validation: (Rule) => Rule.max(STANDALONE_ONE_COLUMN_LIMITS.buttonsMax),
      of: [standaloneTwoColumnButtonMember()],
    }),

    // ─── Layout ─────────────────────────────────────────────────────────────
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
      name: 'backgroundImage',
      title: 'Background image',
      type: 'image',
      group: 'layout',
      description:
        'Optional decorative image behind the section, on top of the background colour (it replaces the navy gradient). Placed with the position and size options below. Decorative only: it has no alt text. Check the text stays readable on it.',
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
    },
    prepare({heading, headingLevel, eyebrow, alignment, theme, background}) {
      const level = typeof headingLevel === 'string' ? `${headingLevel.toUpperCase()} · ` : ''
      const align =
        alignmentTitles[alignment] ?? alignmentTitles[STANDALONE_ONE_COLUMN_DEFAULTS.alignment]
      const themeTitle = themeTitles[theme] ?? themeTitles[STANDALONE_ONE_COLUMN_DEFAULTS.theme]
      const backgroundTitle =
        backgroundTitles[background] ?? backgroundTitles[STANDALONE_ONE_COLUMN_DEFAULTS.background]
      return {
        title: heading || eyebrow || 'Standalone One Column Block',
        subtitle: `${level}${themeTitle} · ${backgroundTitle} · ${align}`,
      }
    },
  },
})
