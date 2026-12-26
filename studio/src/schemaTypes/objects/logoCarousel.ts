import {defineType, defineField} from 'sanity'
import {ThLargeIcon} from '@sanity/icons/ThLarge'
import {
  LOGO_CAROUSEL_ALIGNMENTS,
  LOGO_CAROUSEL_BACKGROUNDS,
  LOGO_CAROUSEL_DEFAULTS,
  LOGO_CAROUSEL_HEADING_LEVELS,
  LOGO_CAROUSEL_LIMITS,
  LOGO_CAROUSEL_LOGO_COLOURS,
  LOGO_CAROUSEL_PADDINGS,
  LOGO_CAROUSEL_REGION_MODES,
  LOGO_CAROUSEL_STYLES,
  LOGO_CAROUSEL_TEXT_COLORS,
  LOGO_CAROUSEL_THEMES,
  toSanityList,
} from '../../../../astro-app/src/components/logoCarousel/options'
import {
  ThemeAwareTwoColumnBackgroundInput,
  ThemeAwareTextColorInput,
} from '../../components/ThemeAwareOptionsInput'

const REGION_LABELS: Record<string, string> = Object.fromEntries(
  LOGO_CAROUSEL_REGION_MODES.map(({title, value}) => [value, title]),
)

/**
 * Logo Carousel: the "Trusted by over 3,500+ venues worldwide" logo wall.
 * Logos come from a global Logo Set document (one list per region), so they
 * are edited once for the whole site. By default each visitor sees their
 * region's logos (AMER, APAC, EMEA or UK, from their country).
 * Colours and spacing use the same constrained lists as the other new blocks.
 */
export default defineType({
  name: 'logoCarousel',
  title: 'Logo Carousel',
  type: 'object',
  icon: ThLargeIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    defineField({
      name: 'logoSet',
      title: 'Logo set',
      type: 'reference',
      to: [{type: 'logoSetGlobal'}],
      group: 'content',
      description:
        'The global logo set to show. Its AMER, APAC, EMEA and UK lists are edited under Globals, and every page that uses it updates.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'region',
      title: 'Logos shown',
      type: 'string',
      group: 'content',
      description:
        "Visitor's region picks the list from the visitor's country (UK for the United Kingdom, AMER, APAC or EMEA for everyone else; AMER when the country is unknown or its list is empty). Use a fixed region for a page aimed at one market.",
      options: {
        list: toSanityList(LOGO_CAROUSEL_REGION_MODES),
        layout: 'radio',
      },
      initialValue: LOGO_CAROUSEL_DEFAULTS.regionMode,
      validation: (Rule) => Rule.required(),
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
          description: "Leave empty to use the logo set's own title.",
          initialValue: LOGO_CAROUSEL_DEFAULTS.headingText,
          validation: (Rule) => Rule.max(LOGO_CAROUSEL_LIMITS.headingMax),
        }),
        defineField({
          name: 'level',
          title: 'Heading level',
          type: 'string',
          description:
            'Sets the page outline, not the look. Keep H2 unless this sits inside another H2 section.',
          options: {
            list: toSanityList(LOGO_CAROUSEL_HEADING_LEVELS),
            layout: 'radio',
            direction: 'horizontal',
          },
          initialValue: LOGO_CAROUSEL_DEFAULTS.headingLevel,
        }),
      ],
    }),
    defineField({
      name: 'theme',
      title: 'Theme',
      type: 'string',
      group: 'layout',
      description:
        'Light is dark text on a light background, dark is light text on a dark background. Pick the Logo Set made for that background (Light Background or Dark Background).',
      options: {
        list: toSanityList(LOGO_CAROUSEL_THEMES),
        layout: 'radio',
      },
      initialValue: LOGO_CAROUSEL_DEFAULTS.theme,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'logoColour',
      title: 'Logo colours',
      type: 'string',
      group: 'layout',
      description:
        'Original shows each logo as uploaded (live). One colour turns them into dark silhouettes on the light theme, for white logo artwork; no effect on the dark theme.',
      options: {
        list: toSanityList(LOGO_CAROUSEL_LOGO_COLOURS),
        layout: 'radio',
      },
      initialValue: LOGO_CAROUSEL_DEFAULTS.logoColour,
    }),
    defineField({
      name: 'style',
      title: 'Size',
      type: 'string',
      group: 'layout',
      description:
        'Homepage matches the live homepage strip. Feature page matches the strip under the live feature-page heroes: lighter heading, more space above the logos and logos closer together. Event page has a bright blue heading and no space below.',
      options: {
        list: toSanityList(LOGO_CAROUSEL_STYLES),
        layout: 'radio',
      },
      initialValue: LOGO_CAROUSEL_DEFAULTS.style,
    }),
    defineField({
      name: 'inset',
      title: 'Extra side space',
      type: 'boolean',
      group: 'layout',
      description: 'Starts and ends the strip 32px further in from 768px, as on the live industry sub-pages.',
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(LOGO_CAROUSEL_BACKGROUNDS),
        layout: 'radio',
      },
      initialValue: LOGO_CAROUSEL_DEFAULTS.background,
      validation: (Rule) => Rule.required(),
      components: {input: ThemeAwareTwoColumnBackgroundInput},
    }),
    defineField({
      name: 'textColor',
      title: 'Heading colour',
      type: 'string',
      group: 'layout',
      description: 'Options follow the theme. Also colours the pause button.',
      options: {
        list: toSanityList(LOGO_CAROUSEL_TEXT_COLORS),
        layout: 'radio',
      },
      initialValue: LOGO_CAROUSEL_DEFAULTS.textColor,
      components: {input: ThemeAwareTextColorInput},
    }),
    defineField({
      name: 'alignment',
      title: 'Heading alignment',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(LOGO_CAROUSEL_ALIGNMENTS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: LOGO_CAROUSEL_DEFAULTS.alignment,
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      description: 'Small or None lets the section sit close to the one above on the same background.',
      options: {
        list: toSanityList(LOGO_CAROUSEL_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: LOGO_CAROUSEL_DEFAULTS.padding,
    }),
    defineField({
      name: 'paddingBottom',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(LOGO_CAROUSEL_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: LOGO_CAROUSEL_DEFAULTS.padding,
    }),
  ],
  preview: {
    select: {
      heading: 'heading.text',
      setTitle: 'logoSet.customTitle',
      region: 'region',
      theme: 'theme',
      background: 'background',
      media: 'logoSet.amerLogos.0.image',
    },
    prepare({heading, setTitle, region, theme, background, media}) {
      return {
        title: heading || setTitle || 'Logo Carousel',
        subtitle: `Logo carousel · ${REGION_LABELS[region] || REGION_LABELS.auto} · ${theme || 'dark'} · ${background || 'navy'}`,
        media: media || ThLargeIcon,
      }
    },
  },
})
