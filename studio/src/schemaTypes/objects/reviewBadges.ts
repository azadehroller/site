import {defineType, defineField} from 'sanity'
import {StarIcon} from '@sanity/icons/Star'
import {
  REVIEW_BADGES_ALIGNMENTS,
  REVIEW_BADGES_BACKGROUNDS,
  REVIEW_BADGES_DEFAULTS,
  REVIEW_BADGES_EYEBROW_COLORS,
  REVIEW_BADGES_HEADING_LEVELS,
  REVIEW_BADGES_LAYOUTS,
  REVIEW_BADGES_LIMITS,
  REVIEW_BADGES_PADDINGS,
  REVIEW_BADGES_TEXT_COLORS,
  REVIEW_BADGES_THEMES,
  toSanityList,
} from '../../../../astro-app/src/components/reviewBadges/options'
import {
  ThemeAwareEyebrowColorInput,
  ThemeAwareTextColorInput,
  ThemeAwareTwoColumnBackgroundInput,
} from '../../components/ThemeAwareOptionsInput'

/**
 * Review Badges: third-party review awards with a short intro ("See what
 * other operators have to say"). The badges come from a global Review Badges
 * document, so they are edited once for the whole site. A standalone page
 * section (not inside a Columns block). Colours and spacing use the same
 * constrained lists as the other new blocks.
 */
export default defineType({
  name: 'reviewBadges',
  title: 'Review Badges',
  type: 'object',
  icon: StarIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    defineField({
      name: 'badgeSet',
      title: 'Badges',
      type: 'reference',
      to: [{type: 'reviewBadgesGlobal'}],
      group: 'content',
      description:
        'The global set of review badges. Edit the badges under Globals → Review Badges, and every page that uses them updates.',
      validation: (Rule) => Rule.required(),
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
          description: 'Short line above the heading. Shown in capitals.',
        }),
        defineField({
          name: 'color',
          title: 'Colour',
          type: 'string',
          options: {
            list: toSanityList(REVIEW_BADGES_EYEBROW_COLORS),
            layout: 'dropdown',
          },
          initialValue: REVIEW_BADGES_DEFAULTS.eyebrowColor,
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
          description: 'Leave empty only if the section above already introduces the badges.',
          validation: (Rule) => Rule.max(REVIEW_BADGES_LIMITS.headingMax),
        }),
        defineField({
          name: 'level',
          title: 'Heading level',
          type: 'string',
          description:
            'Sets the page outline, not the look. Keep H2 unless this sits inside another H2 section.',
          options: {
            list: toSanityList(REVIEW_BADGES_HEADING_LEVELS),
            layout: 'radio',
            direction: 'horizontal',
          },
          initialValue: REVIEW_BADGES_DEFAULTS.headingLevel,
        }),
      ],
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 3,
      group: 'content',
      validation: (Rule) =>
        Rule.max(REVIEW_BADGES_LIMITS.textRecommendedMax).warning(
          `Keep it under ${REVIEW_BADGES_LIMITS.textRecommendedMax} characters so the badges stay the focus.`,
        ),
    }),
    defineField({
      name: 'layout',
      title: 'Style',
      type: 'string',
      group: 'layout',
      description: 'Card puts the section in a rounded panel with a soft shadow (live homepage).',
      options: {
        list: toSanityList(REVIEW_BADGES_LAYOUTS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: REVIEW_BADGES_DEFAULTS.layout,
    }),
    defineField({
      name: 'theme',
      title: 'Theme',
      type: 'string',
      group: 'layout',
      description:
        'Light theme uses dark text on a light background, dark theme the opposite. The badge artwork is made for light backgrounds.',
      options: {
        list: toSanityList(REVIEW_BADGES_THEMES),
        layout: 'radio',
      },
      initialValue: REVIEW_BADGES_DEFAULTS.theme,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(REVIEW_BADGES_BACKGROUNDS),
        layout: 'radio',
      },
      initialValue: REVIEW_BADGES_DEFAULTS.background,
      validation: (Rule) => Rule.required(),
      components: {input: ThemeAwareTwoColumnBackgroundInput},
    }),
    defineField({
      name: 'textColor',
      title: 'Text colour',
      type: 'string',
      group: 'layout',
      description: 'Options follow the theme.',
      options: {
        list: toSanityList(REVIEW_BADGES_TEXT_COLORS),
        layout: 'radio',
      },
      initialValue: REVIEW_BADGES_DEFAULTS.textColor,
      components: {input: ThemeAwareTextColorInput},
    }),
    defineField({
      name: 'alignment',
      title: 'Alignment',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(REVIEW_BADGES_ALIGNMENTS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: REVIEW_BADGES_DEFAULTS.alignment,
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      description: 'Small or None lets the section sit close to the one above on the same background.',
      options: {
        list: toSanityList(REVIEW_BADGES_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: REVIEW_BADGES_DEFAULTS.padding,
    }),
    defineField({
      name: 'paddingBottom',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(REVIEW_BADGES_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: REVIEW_BADGES_DEFAULTS.padding,
    }),
  ],
  preview: {
    select: {
      heading: 'heading.text',
      setTitle: 'badgeSet.title',
      background: 'background',
      media: 'badgeSet.badges.0.image',
    },
    prepare({heading, setTitle, background, media}) {
      return {
        title: heading || setTitle || 'Review Badges',
        subtitle: `Review badges · ${setTitle || 'no badge set'} · ${background || REVIEW_BADGES_DEFAULTS.background}`,
        media: media || StarIcon,
      }
    },
  },
})
