import {defineType, defineField, defineArrayMember} from 'sanity'
import {LINK_PATTERN} from './blockFields'
import {consensusFields, opensConsensusDemo} from './consensusFields'
import {ImageIcon} from '@sanity/icons/Image'
import {
  STANDALONE_TWO_COLUMN_BACKGROUND_POSITIONS,
  STANDALONE_TWO_COLUMN_BACKGROUND_SIZES,
  STANDALONE_TWO_COLUMN_BUTTON_ACTIONS,
  STANDALONE_TWO_COLUMN_BLOCK_BACKGROUNDS,
  STANDALONE_TWO_COLUMN_BODY_SIZES,
  STANDALONE_TWO_COLUMN_BODY_SPACINGS,
  STANDALONE_TWO_COLUMN_BUTTON_STYLES,
  STANDALONE_TWO_COLUMN_CUSTOM_BADGES_MAX,
  STANDALONE_TWO_COLUMN_DEFAULTS,
  STANDALONE_TWO_COLUMN_FIGURES_MAX,
  STANDALONE_TWO_COLUMN_FIGURE_STYLES,
  STANDALONE_TWO_COLUMN_HEADING_LEVELS,
  STANDALONE_TWO_COLUMN_HEADING_SIZES,
  STANDALONE_TWO_COLUMN_HEADING_WRAPS,
  STANDALONE_TWO_COLUMN_HERO_SPACINGS,
  STANDALONE_TWO_COLUMN_IMAGE_LOADING,
  STANDALONE_TWO_COLUMN_IMAGE_WIDTHS,
  STANDALONE_TWO_COLUMN_LAYOUTS,
  STANDALONE_TWO_COLUMN_MEDIA_SIDES,
  STANDALONE_TWO_COLUMN_MEDIA_TYPES,
  STANDALONE_TWO_COLUMN_PHONE_MEDIA,
  STANDALONE_TWO_COLUMN_ROW_GAPS,
  STANDALONE_TWO_COLUMN_SECTION_PADDINGS,
  STANDALONE_TWO_COLUMN_QUOTE_IMAGE_STYLES,
  STANDALONE_TWO_COLUMN_QUOTE_LINE_COLORS,
  STANDALONE_TWO_COLUMN_QUOTE_PLACEMENTS,
  STANDALONE_TWO_COLUMN_QUOTE_SIZES,
  STANDALONE_TWO_COLUMN_ROW_MODES,
  STANDALONE_TWO_COLUMN_SECTION_BUTTON_STYLES,
  STANDALONE_TWO_COLUMN_SECTION_EYEBROW_COLORS,
  STANDALONE_TWO_COLUMN_STAT_PLACEMENTS,
  STANDALONE_TWO_COLUMN_TEXT_COLORS,
  STANDALONE_TWO_COLUMN_THEMES,
  toSanityList,
} from '../../../../astro-app/src/components/standaloneTwoColumn/options'
import {
  ThemeAwareTwoColumnBlockBackgroundInput,
  ThemeAwareTwoColumnEyebrowColorInput,
  ThemeAwareTextColorInput,
} from '../../components/ThemeAwareOptionsInput'
import {reviewBadgeMember} from '../documents/reviewBadgesGlobal'

/** Short layout names for the block preview. */
const LAYOUT_LABELS: Record<string, string> = {
  equal: 'equal',
  biggerLeft: 'bigger left',
  widerText: 'bigger text',
  wideText: 'wide text',
  widestText: 'biggest text',
  widerMedia: 'bigger media',
  wideMedia: 'wide media',
}

function isColumnLoop(parent: {layout?: string; rowMode?: string} | undefined) {
  return parent?.layout === 'biggerLeft' && parent?.rowMode === 'loop'
}

/**
 * True when this array item is a Standalone Two Column Block whose heading the
 * site actually renders as an <h1>: not a column-loop layout (that layout
 * renders only its rows), level set to H1, and non-empty heading text.
 * Mirrors StandaloneTwoColumnBlock.astro; used by page-level H1 checks.
 */
export function rendersStandaloneTwoColumnH1(item: unknown): boolean {
  if (!item || typeof item !== 'object') return false
  const block = item as {
    _type?: string
    layout?: string
    rowMode?: string
    heading?: {level?: string; text?: string}
  }
  return (
    block._type === 'standaloneTwoColumnBlock' &&
    !isColumnLoop(block) &&
    block.heading?.level === 'h1' &&
    typeof block.heading.text === 'string' &&
    block.heading.text.trim().length > 0
  )
}

const contentReferences = [
  {type: 'page'},
  {type: 'feature'},
  {type: 'productPage'},
  {type: 'industry'},
  {type: 'post'},
  {type: 'solution'},
  {type: 'partner'},
  {type: 'competitor'},
  {type: 'eventPage'},
  {type: 'rawHtmlPage'},
  {type: 'homepage'},
  {type: 'getStartedPage'},
  {type: 'industriesLandingPage'},
  {type: 'featuresLandingPage'},
  {type: 'productLandingPage'},
  {type: 'blogLandingPage'},
  {type: 'pricingPage'},
  {type: 'partnersLandingPage'},
  {type: 'competitorsLandingPage'},
]

/** Link object fields, shared with the Standalone One Column block. */
export const linkFields = [
  defineField({
    name: 'urlType',
    title: 'URL Type',
    type: 'string',
    options: {
      list: [
        {title: 'External', value: 'EXTERNAL'},
        {title: 'Email Address', value: 'EMAIL_ADDRESS'},
        {title: 'Content', value: 'CONTENT'},
        {title: 'File', value: 'FILE'},
      ],
      layout: 'dropdown',
    },
    initialValue: 'EXTERNAL',
  }),
  defineField({
    name: 'href',
    title: 'URL',
    type: 'url',
    description: 'A full URL, a path (/get-started, no trailing slash) or a section on this page (#partner-form).',
    hidden: ({parent}) => parent?.urlType === 'CONTENT',
    validation: (Rule) =>
      Rule.uri({allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel']}).custom((value, context) => {
        const urlType = (context.parent as {urlType?: string})?.urlType
        if (urlType === 'CONTENT') return true
        if (!value) return 'URL is required'
        // Sanity's own check also accepts "www.example.com" as a relative path.
        if (urlType !== 'EMAIL_ADDRESS' && !LINK_PATTERN.test(value)) {
          return 'Use https://…, a path starting with /, #section-id, mailto: or tel:.'
        }
        return true
      }),
  }),
  defineField({
    name: 'contentReference',
    title: 'Content',
    type: 'reference',
    description: 'Search and select a page or content item',
    hidden: ({parent}) => parent?.urlType !== 'CONTENT',
    to: contentReferences,
    options: {
      filter: '!(_id in path("drafts.**"))',
    },
  }),
  defineField({
    name: 'openInNewTab',
    title: 'Open in New Tab',
    type: 'boolean',
    initialValue: false,
  }),
  defineField({
    name: 'noFollow',
    title: 'No Follow',
    type: 'boolean',
    initialValue: false,
  }),
]

/**
 * Portable Text member for the block body (Normal, H3, H4, lists, bold,
 * italic, link). Shared with the Standalone One Column block, which passes
 * `{headings: false}` (Normal only). Fresh object per call.
 */
export function standaloneTwoColumnBodyMember({headings = true}: {headings?: boolean} = {}) {
  return defineArrayMember({
    type: 'block',
    // `headings: false` leaves only Normal (one-column intros: the block's own
    // heading field carries the outline). Default keeps H3 and H4.
    styles: headings
      ? [
          {title: 'Normal', value: 'normal'},
          {title: 'H3', value: 'h3'},
          {title: 'H4', value: 'h4'},
        ]
      : [{title: 'Normal', value: 'normal'}],
    lists: [
      {title: 'Bullet', value: 'bullet'},
      {title: 'Numbered', value: 'number'},
    ],
    marks: {
      decorators: [
        {title: 'Strong', value: 'strong'},
        {title: 'Emphasis', value: 'em'},
      ],
      annotations: [
        {
          title: 'Link',
          name: 'link',
          type: 'object',
          fields: [
            defineField({name: 'href', title: 'URL', type: 'url'}),
            defineField({
              name: 'openInNewTab',
              title: 'Open in new tab',
              type: 'boolean',
              initialValue: false,
            }),
          ],
        },
      ],
    },
  })
}

/**
 * One button (label, action: link, Wistia popover or Consensus demo, link, style). Shared with
 * the Standalone One Column block, so both store the same `standaloneTwoColumnButton`
 * objects. Fresh object per call.
 */
export function standaloneTwoColumnButtonMember({
  styles = STANDALONE_TWO_COLUMN_BUTTON_STYLES,
}: {
  /** Only pass more styles from a block that can render them. */
  styles?: readonly {title: string; value: string}[]
} = {}) {
  return defineArrayMember({
    type: 'object',
    name: 'standaloneTwoColumnButton',
    title: 'Button',
    fields: [
      defineField({
        name: 'label',
        title: 'Label',
        type: 'string',
        validation: (Rule) => Rule.required(),
      }),
      defineField({
        name: 'action',
        title: 'Action',
        type: 'string',
        description: 'Open a link, play a Wistia video in a popover, or open an interactive Consensus demo in a pop-up (for example "See a demo").',
        options: {
          list: toSanityList(STANDALONE_TWO_COLUMN_BUTTON_ACTIONS),
          layout: 'radio',
        },
        initialValue: STANDALONE_TWO_COLUMN_DEFAULTS.buttonAction,
      }),
      defineField({
        name: 'wistiaId',
        title: 'Wistia video ID',
        type: 'string',
        description: 'The Wistia video ID (e.g. "abc123xyz")',
        hidden: ({parent}) => parent?.action !== 'wistia',
        validation: (Rule) =>
          Rule.custom((value, context) =>
            (context.parent as {action?: string} | undefined)?.action === 'wistia' && !value
              ? 'Add the Wistia video ID'
              : true,
          ),
      }),
      ...consensusFields(),
      defineField({
        name: 'link',
        title: 'Link',
        type: 'object',
        fields: linkFields,
        hidden: ({parent}) => parent?.action === 'wistia' || opensConsensusDemo(parent),
      }),
      defineField({
        name: 'style',
        title: 'Variation',
        type: 'string',
        description: 'Choose the button look — not a free colour picker.',
        options: {
          list: toSanityList(styles),
          layout: 'dropdown',
        },
        initialValue: STANDALONE_TWO_COLUMN_DEFAULTS.buttonStyle,
      }),
    ],
    preview: {
      select: {
        label: 'label',
        style: 'style',
      },
      prepare({label, style}) {
        const labels = Object.fromEntries(styles.map((option) => [option.value, option.title]))
        return {
          title: label || 'Button',
          subtitle: labels[style] || style,
        }
      },
    },
  })
}

/**
 * Row content fields (text, media, stat, quote, buttons and their side/inset
 * options). Shared by the block itself and by each extra row in "More rows",
 * so a row is edited exactly like the block. A fresh array per call.
 */
function rowFields() {
  return [
    defineField({
      name: 'textInset',
      title: 'Extra side space for the text',
      type: 'boolean',
      group: 'layout',
      description:
        'Adds 32px on both sides of the text column from 768px, so the copy starts further in and wraps narrower (live feature-page heroes).',
      initialValue: false,
      hidden: ({parent}) => isColumnLoop(parent),
    }),
    defineField({
      name: 'mediaSide',
      title: 'Media side (desktop)',
      type: 'string',
      group: 'layout',
      description:
        'Desktop column order. Left is the default — media then sits on top on mobile unless you change the mobile option below.',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_MEDIA_SIDES),
        layout: 'radio',
      },
      initialValue: STANDALONE_TWO_COLUMN_DEFAULTS.mediaSide,
      hidden: ({parent}) => isColumnLoop(parent),
    }),
    defineField({
      name: 'mediaOnTopMobile',
      title: 'Media on top on mobile',
      type: 'boolean',
      group: 'layout',
      description:
        'Turn on to put media first on mobile, off to put text first. If left unset, the block puts media first when it sits on the left, and a row in "More rows" follows the block.',
      initialValue: true,
      hidden: ({parent}) => isColumnLoop(parent),
    }),
    defineField({
      name: 'hideMediaOnPhones',
      title: 'Hide media on phones',
      type: 'boolean',
      group: 'layout',
      description:
        'Turn on to show only the text below 768px (live case-study rows hide the photo on phones). The media still shows on tablets and desktops. Use it only when the media adds nothing the text does not already say.',
      initialValue: false,
      hidden: ({parent}) => isColumnLoop(parent),
      validation: (Rule) =>
        Rule.custom((value, context) => {
          if (value !== true) return true
          const row = context.parent as
            | {
                imageButton?: {label?: string}
                stat?: {number?: string}
                mediaType?: string
              }
            | undefined
          const hidden: string[] = []
          if (row?.imageButton?.label) hidden.push('the image button')
          if (row?.stat?.number) hidden.push('the stat')
          if (row?.mediaType === 'wistia') hidden.push('the video')
          return hidden.length
            ? `Below 768px this also hides ${hidden.join(', ')}. Phone visitors will not see ${hidden.length > 1 ? 'them' : 'it'}.`
            : true
        }).warning(),
    }),
    defineField({
      name: 'mediaType',
      title: 'Media type',
      type: 'string',
      group: 'media',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_MEDIA_TYPES),
        layout: 'radio',
      },
      initialValue: STANDALONE_TWO_COLUMN_DEFAULTS.mediaType,
      hidden: ({parent}) => isColumnLoop(parent),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      group: 'media',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
      ],
      hidden: ({parent}) => isColumnLoop(parent) || parent?.mediaType !== 'image',
    }),
    defineField({
      name: 'mobileImage',
      title: 'Mobile image (optional)',
      type: 'image',
      group: 'media',
      description:
        'Shown below 768px instead of the main image. Use it for a crop that reads better on phones. It uses the main image alt text, so show the same content.',
      options: {hotspot: true},
      hidden: ({parent}) => isColumnLoop(parent) || parent?.mediaType !== 'image',
    }),
    defineField({
      name: 'imageShadow',
      title: 'Image shadow',
      type: 'boolean',
      group: 'media',
      description:
        'Soft shadow behind the image. Turn off for transparent product shots that already have their own depth.',
      initialValue: true,
      hidden: ({parent}) => isColumnLoop(parent) || parent?.mediaType !== 'image',
    }),
    // No initial value on the optional looks below: unset is the usual look.
    defineField({
      name: 'imageWidth',
      title: 'Image width',
      type: 'string',
      group: 'media',
      description: 'Leave empty to fill the column. Up to 640px suits an image that looks too big in the bigger media column.',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_IMAGE_WIDTHS),
        layout: 'dropdown',
      },
      hidden: ({parent}) => isColumnLoop(parent) || parent?.mediaType !== 'image',
    }),
    defineField({
      name: 'squareImage',
      title: 'Square image box',
      type: 'boolean',
      group: 'media',
      description:
        'Off by default. Shows the whole image centred in a square, without a shadow. Use it for a tall or wide image next to text (live competitor-page heroes).',
      hidden: ({parent}) => isColumnLoop(parent) || parent?.mediaType !== 'image',
    }),
    defineField({
      name: 'imageButton',
      title: 'Button on the image',
      type: 'object',
      group: 'media',
      description: 'Optional red button centred on top of the image (for example "Take a tour of POS"). Leave empty to hide.',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'label', title: 'Label', type: 'string'}),
        defineField({name: 'link', title: 'Link', type: 'object', fields: linkFields}),
      ],
      hidden: ({parent}) => isColumnLoop(parent) || parent?.mediaType !== 'image',
    }),
    defineField({
      name: 'imageLoading',
      title: 'Image loading',
      type: 'string',
      group: 'media',
      description:
        'Lazy is the default. Use Eager only for the first section on the page (the hero image): it also sets fetchpriority to high.',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_IMAGE_LOADING),
        layout: 'radio',
      },
      initialValue: STANDALONE_TWO_COLUMN_DEFAULTS.imageLoading,
      hidden: ({parent}) => isColumnLoop(parent) || parent?.mediaType !== 'image',
    }),
    defineField({
      name: 'wistiaId',
      title: 'Wistia video ID',
      type: 'string',
      group: 'media',
      description: 'The Wistia video ID (e.g. "abc123xyz")',
      hidden: ({parent}) => isColumnLoop(parent) || parent?.mediaType !== 'wistia',
    }),
    defineField({
      name: 'posterImage',
      title: 'Video thumbnail',
      type: 'image',
      group: 'media',
      description: 'Custom thumbnail shown before the video plays',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
        }),
      ],
      hidden: ({parent}) => isColumnLoop(parent) || parent?.mediaType !== 'wistia',
    }),
    defineField({
      name: 'figureStyle',
      title: 'Figure style',
      type: 'string',
      group: 'media',
      description: 'The higher number is drawn larger. Made for the dark blue background, as on live.',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_FIGURE_STYLES),
        layout: 'radio',
      },
      hidden: ({parent}) => isColumnLoop(parent) || parent?.mediaType !== 'figures',
    }),
    defineField({
      name: 'figures',
      title: 'Figures',
      type: 'array',
      group: 'media',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'figure',
          fields: [
            defineField({
              name: 'value',
              title: 'Number',
              type: 'string',
              description: 'Starts with the number, for example 45% or 4.9x.',
            }),
            defineField({name: 'label', title: 'Text', type: 'string'}),
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        }),
      ],
      hidden: ({parent}) => isColumnLoop(parent) || parent?.mediaType !== 'figures',
      validation: (Rule) =>
        // Checked here, not on the number: figures kept from another media type are hidden.
        Rule.custom((value, context) => {
          const parent = context.parent as {mediaType?: string; layout?: string} | undefined
          if (parent?.mediaType !== 'figures' || isColumnLoop(parent)) return true
          const figures = (Array.isArray(value) ? value : []) as {_key: string; value?: string}[]
          if (figures.length !== STANDALONE_TWO_COLUMN_FIGURES_MAX) return 'Add two figures'
          const errors = figures.flatMap((figure) => {
            const message = !figure.value?.trim()
              ? 'Add the number'
              : figure.value.length > 8
                ? 'Use 8 characters or fewer'
                : null
            return message ? [{message, path: [{_key: figure._key}, 'value']}] : []
          })
          return errors.length > 0 ? errors : true
        }),
    }),
    defineField({
      name: 'stat',
      title: 'Stat',
      type: 'object',
      group: 'content',
      description: 'Optional. Leave empty to hide.',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({
          name: 'number',
          title: 'Number',
          type: 'string',
        }),
        defineField({
          name: 'label',
          title: 'Label',
          type: 'string',
          description: 'Shown in bold under the number, e.g. "increase in average online revenue".',
        }),
        defineField({
          name: 'suffix',
          title: 'Label suffix (optional)',
          type: 'string',
          description: 'Regular-weight text after the label, e.g. "with ROLLER".',
        }),
        defineField({
          name: 'placement',
          title: 'Placement',
          type: 'string',
          options: {
            list: toSanityList(STANDALONE_TWO_COLUMN_STAT_PLACEMENTS),
            layout: 'radio',
          },
          initialValue: STANDALONE_TWO_COLUMN_DEFAULTS.statPlacement,
        }),
      ],
      hidden: ({parent}) => isColumnLoop(parent),
    }),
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
        }),
        defineField({
          name: 'color',
          title: 'Color',
          type: 'string',
          options: {
            list: toSanityList(STANDALONE_TWO_COLUMN_SECTION_EYEBROW_COLORS),
            layout: 'dropdown',
          },
          initialValue: STANDALONE_TWO_COLUMN_DEFAULTS.eyebrowColor,
          components: {input: ThemeAwareTwoColumnEyebrowColorInput},
        }),
      ],
      hidden: ({parent}) => isColumnLoop(parent),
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
        }),
        defineField({
          name: 'size',
          title: 'Size',
          type: 'string',
          description:
            'Normal follows the heading level (an H1 gets the hero size of the homepage and feature pages). Section, Large and Title keep their size at any level: use them to match a page whose hero headline is smaller (Section) or larger (Large) than the H1 default, or the industry-page hero H1 (Title: same 48px on desktop with more space between lines, 40px on phones).',
          options: {
            list: toSanityList(STANDALONE_TWO_COLUMN_HEADING_SIZES),
            layout: 'radio',
          },
          initialValue: STANDALONE_TWO_COLUMN_DEFAULTS.headingSize,
        }),
        defineField({
          name: 'level',
          title: 'Heading level',
          type: 'string',
          description:
            'Sets the page outline, not the look (use Size for that). Choose H1 only for the hero at the top of the page: every page needs exactly one H1. Everything else stays H2.',
          options: {
            list: toSanityList(STANDALONE_TWO_COLUMN_HEADING_LEVELS),
            layout: 'radio',
            direction: 'horizontal',
          },
          initialValue: STANDALONE_TWO_COLUMN_DEFAULTS.headingLevel,
        }),
        defineField({
          name: 'wrap',
          title: 'Line breaks',
          type: 'string',
          description: 'Leave empty for balanced lines. Fill the width uses the whole column before it breaks, as on the live industry sub-pages.',
          options: {
            list: toSanityList(STANDALONE_TWO_COLUMN_HEADING_WRAPS),
            layout: 'dropdown',
          },
        }),
      ],
      hidden: ({parent}) => isColumnLoop(parent),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      group: 'content',
      of: [standaloneTwoColumnBodyMember()],
      hidden: ({parent}) => isColumnLoop(parent),
    }),
    defineField({
      name: 'bodySize',
      title: 'Paragraph size',
      type: 'string',
      group: 'content',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_BODY_SIZES),
        layout: 'radio',
      },
      initialValue: STANDALONE_TWO_COLUMN_DEFAULTS.bodySize,
      hidden: ({parent}) => isColumnLoop(parent),
    }),
    defineField({
      name: 'bodySpacing',
      title: 'Text spacing',
      type: 'string',
      group: 'content',
      description: 'Leave empty for the usual spacing. The report options match the live report pages.',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_BODY_SPACINGS),
        layout: 'dropdown',
      },
      hidden: ({parent}) => isColumnLoop(parent),
    }),
    defineField({
      name: 'quote',
      title: 'Quote',
      type: 'object',
      group: 'content',
      description: 'Optional. Leave empty to hide.',
      // collapsed:false so click-to-edit on the logo can land on a visible
      // field. A collapsed quote object isn't auto-expanded by Presentation.
      options: {collapsible: true, collapsed: false},
      fields: [
        defineField({
          name: 'quoteText',
          title: 'Quote',
          type: 'text',
          rows: 4,
        }),
        defineField({
          name: 'quoterName',
          title: 'Name',
          type: 'string',
        }),
        defineField({
          name: 'quoterPosition',
          title: 'Position / title',
          type: 'string',
        }),
        defineField({
          name: 'bold',
          title: 'Bold quote',
          type: 'boolean',
          description: 'Shows the quote text in extra bold, as on the live feature-page heroes.',
          initialValue: false,
        }),
        defineField({
          name: 'size',
          title: 'Quote size',
          type: 'string',
          description: 'Leave empty for normal. Large is the customer-story quote.',
          options: {
            list: toSanityList(STANDALONE_TWO_COLUMN_QUOTE_SIZES),
            layout: 'dropdown',
          },
        }),
        defineField({
          name: 'logoBeside',
          title: 'Keep the logo beside the name on phones',
          type: 'boolean',
          description: 'Off: a long name moves under the logo on narrow screens.',
          hidden: ({parent}) => !parent?.quoterLogo?.asset || parent?.imageStyle === 'portrait',
        }),
        defineField({
          name: 'placement',
          title: 'Quote position',
          type: 'string',
          description:
            'Leave empty to keep the quote under the text. In the other column puts the heading on the left and the quote on the right from tablet; it needs a block without an image or video.',
          options: {
            list: toSanityList(STANDALONE_TWO_COLUMN_QUOTE_PLACEMENTS),
            layout: 'dropdown',
          },
        }),
        defineField({
          name: 'lineColor',
          title: 'Line colour',
          type: 'string',
          description: 'Leave empty for red. Blue is the line on the industries index.',
          options: {
            list: toSanityList(STANDALONE_TWO_COLUMN_QUOTE_LINE_COLORS),
            layout: 'dropdown',
          },
        }),
        defineField({
          name: 'imageStyle',
          title: 'Image style',
          type: 'string',
          description:
            'Leave empty for a customer logo. Round portrait is a photo of the person, shown above the quote and cropped to a circle around the hotspot.',
          options: {
            list: toSanityList(STANDALONE_TWO_COLUMN_QUOTE_IMAGE_STYLES),
            layout: 'dropdown',
          },
          hidden: ({parent}) => !parent?.quoterLogo?.asset,
        }),
        defineField({
          name: 'quoterLogo',
          title: 'Logo or portrait',
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt text',
              type: 'string',
            }),
          ],
        }),
      ],
      hidden: ({parent}) => isColumnLoop(parent),
    }),
    defineField({
      name: 'reviewBadges',
      title: 'Review badges',
      type: 'object',
      group: 'content',
      description:
        'Optional strip of review awards (G2, Capterra...) under the buttons. Pick the global Review Badges set, or add badges for this page only. Leave both empty to hide.',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({
          name: 'badgeSet',
          title: 'Badges (global set)',
          type: 'reference',
          to: [{type: 'reviewBadgesGlobal'}],
        }),
        defineField({
          name: 'customBadges',
          title: 'Badges for this page only',
          type: 'array',
          description: 'Optional. When filled in, these replace the global set here. They are not updated when the global badges change.',
          validation: (Rule) => Rule.max(STANDALONE_TWO_COLUMN_CUSTOM_BADGES_MAX),
          of: [reviewBadgeMember()],
        }),
        defineField({
          name: 'label',
          title: 'Caption',
          type: 'string',
          description: 'Short line above the badges, e.g. "Check out our consistently high industry ratings:".',
        }),
      ],
      hidden: ({parent}) => isColumnLoop(parent),
    }),
    defineField({
      name: 'buttons',
      title: 'Buttons',
      type: 'array',
      group: 'content',
      description: 'Optional. Up to two buttons.',
      validation: (Rule) => Rule.max(2),
      of: [standaloneTwoColumnButtonMember({styles: STANDALONE_TWO_COLUMN_SECTION_BUTTON_STYLES})],
      hidden: ({parent}) => isColumnLoop(parent),
    }),
  ]
}

/** Hero spacing only makes sense on the page hero (H1); hidden elsewhere unless already set. */
function hidesHeroSpacing(
  parent: {layout?: string; rowMode?: string; heading?: {level?: string}; heroSpacing?: string} | undefined,
) {
  return isColumnLoop(parent) || (parent?.heading?.level !== 'h1' && !parent?.heroSpacing)
}

export default defineType({
  name: 'standaloneTwoColumnBlock',
  title: 'Standalone Two Column Block',
  type: 'object',
  icon: ImageIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'media', title: 'Media'},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    defineField({
      name: 'theme',
      title: 'Theme',
      type: 'string',
      group: 'layout',
      description:
        'Light theme uses dark text on a light background. Dark theme uses light text on a dark background. Colour options below follow the theme.',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_THEMES),
        layout: 'radio',
      },
      initialValue: STANDALONE_TWO_COLUMN_DEFAULTS.theme,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_BLOCK_BACKGROUNDS),
        layout: 'radio',
      },
      initialValue: STANDALONE_TWO_COLUMN_DEFAULTS.background,
      validation: (Rule) => Rule.required(),
      components: {input: ThemeAwareTwoColumnBlockBackgroundInput},
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Background image',
      type: 'image',
      group: 'layout',
      description:
        'Optional decorative image behind the section, on top of the background colour. The block stays two columns. Decorative only: it has no alt text.',
      options: {hotspot: true},
    }),
    defineField({
      name: 'backgroundPosition',
      title: 'Background image position',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_BACKGROUND_POSITIONS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: STANDALONE_TWO_COLUMN_DEFAULTS.backgroundPosition,
      hidden: ({parent}) => !parent?.backgroundImage?.asset,
    }),
    defineField({
      name: 'backgroundSize',
      title: 'Background image size',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_BACKGROUND_SIZES),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: STANDALONE_TWO_COLUMN_DEFAULTS.backgroundSize,
      hidden: ({parent}) => !parent?.backgroundImage?.asset,
    }),
    defineField({
      name: 'textColor',
      title: 'Text colour',
      type: 'string',
      group: 'layout',
      description: 'Applies to the heading, body, quote, and column loop. Options follow the theme.',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_TEXT_COLORS),
        layout: 'radio',
      },
      initialValue: STANDALONE_TWO_COLUMN_DEFAULTS.textColor,
      components: {input: ThemeAwareTextColorInput},
    }),
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_LAYOUTS),
        layout: 'radio',
      },
      initialValue: STANDALONE_TWO_COLUMN_DEFAULTS.layout,
    }),
    defineField({
      name: 'heroSpacing',
      title: 'Hero spacing',
      type: 'string',
      group: 'layout',
      description:
        'For the page hero (H1). Leave empty for the usual spacing. Roomy and Compact match the live industry sub-page heroes. Open leaves more space above the button (some live competitor pages).',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_HERO_SPACINGS),
        layout: 'dropdown',
      },
      hidden: ({parent}) => hidesHeroSpacing(parent),
    }),
    defineField({
      name: 'phoneMedia',
      title: 'Media on phones',
      type: 'string',
      group: 'layout',
      description:
        'Leave empty to keep the media within the side padding. Edge to edge lets it fill the width of the phone screen.',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_PHONE_MEDIA),
        layout: 'dropdown',
      },
      hidden: ({parent}) => isColumnLoop(parent) || parent?.hideMediaOnPhones === true,
    }),
    defineField({
      name: 'fullWidthButtonsOnPhones',
      title: 'Full-width buttons on phones',
      type: 'boolean',
      group: 'layout',
      description: 'Off by default. Makes the buttons as wide as the text on phones. Does not apply to "More rows".',
      hidden: ({parent}) => isColumnLoop(parent),
    }),
    defineField({
      name: 'rowMode',
      title: 'Rows',
      type: 'string',
      group: 'layout',
      description: 'Single is one section. Column loop repeats a slimmer title + text + image row.',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_ROW_MODES),
        layout: 'radio',
      },
      initialValue: STANDALONE_TWO_COLUMN_DEFAULTS.rowMode,
      hidden: ({parent}) => parent?.layout !== 'biggerLeft',
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      description:
        'Default suits a standalone section. Small or None lets this row sit close to the section above (for example, stacked feature rows on the same background).',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_SECTION_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: STANDALONE_TWO_COLUMN_DEFAULTS.padding,
    }),
    defineField({
      name: 'paddingBottom',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      description:
        'Use None when the next section continues the same background (for example, a hero followed by the logo wall).',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_SECTION_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: STANDALONE_TWO_COLUMN_DEFAULTS.padding,
    }),
    defineField({
      name: 'rowGap',
      title: 'Space between rows',
      type: 'string',
      group: 'layout',
      description: 'Only for a block with "More rows". Leave empty for the usual space (80px). Lines: a thin line above, between and below the rows, with pictures up to 236px wide.',
      options: {
        list: toSanityList(STANDALONE_TWO_COLUMN_ROW_GAPS),
        layout: 'dropdown',
      },
      hidden: ({parent}) => isColumnLoop(parent) || !parent?.moreRows?.length,
    }),
    ...rowFields(),
    defineField({
      name: 'columnLoop',
      title: 'Column loop',
      type: 'array',
      group: 'content',
      description: 'Each item is a title, text, and image in the bigger-left split.',
      hidden: ({parent}) => !isColumnLoop(parent),
      of: [
        {
          type: 'object',
          name: 'standaloneTwoColumnLoopItem',
          title: 'Row',
          fields: [
            defineField({
              name: 'heading',
              title: 'Heading',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'body',
              title: 'Text',
              type: 'text',
              rows: 3,
            }),
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: {hotspot: true},
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Alt text',
                  type: 'string',
                }),
              ],
            }),
          ],
          preview: {
            select: {
              title: 'heading',
              media: 'image',
            },
          },
        },
      ],
    }),
    defineField({
      name: 'moreRows',
      title: 'More rows',
      type: 'array',
      group: 'content',
      description:
        'Optional. Extra rows that continue this block on the same background, theme and layout (no gap between sections). Each row has its own text and media. Use separate blocks instead when a row needs a different background.',
      hidden: ({parent}) => isColumnLoop(parent),
      of: [defineArrayMember({type: 'standaloneTwoColumnRow'})],
    }),
  ],
  preview: {
    select: {
      heading: 'heading.text',
      headingLevel: 'heading.level',
      eyebrow: 'eyebrow.text',
      firstLoop: 'columnLoop.0.heading',
      layout: 'layout',
      rowMode: 'rowMode',
      theme: 'theme',
      background: 'background',
    },
    prepare({heading, headingLevel, eyebrow, firstLoop, layout, rowMode, theme, background}) {
      const isLoop = layout === 'biggerLeft' && rowMode === 'loop'
      const split = LAYOUT_LABELS[layout] ?? LAYOUT_LABELS.equal
      const mode = isLoop ? 'column loop' : split
      const level = !isLoop && headingLevel === 'h1' ? 'H1 · ' : ''
      return {
        title: (isLoop ? firstLoop : heading) || eyebrow || 'Standalone Two Column Block',
        subtitle: `${level}${theme || 'light'} · ${background || 'white'} · ${mode}`,
      }
    },
  },
})

/**
 * One extra row inside a Standalone Two Column Block ("More rows"). Takes the
 * block's background, theme, text colour and layout; owns only its content.
 */
export const standaloneTwoColumnRow = defineType({
  name: 'standaloneTwoColumnRow',
  title: 'Row',
  type: 'object',
  icon: ImageIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'media', title: 'Media'},
    {name: 'layout', title: 'Layout'},
  ],
  fields: rowFields(),
  preview: {
    select: {heading: 'heading.text', eyebrow: 'eyebrow.text', media: 'image'},
    prepare({heading, eyebrow, media}) {
      return {title: heading || eyebrow || 'Row', subtitle: 'More rows', media}
    },
  },
})
