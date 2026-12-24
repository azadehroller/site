import {defineArrayMember, defineField, defineType, type PreviewValue} from 'sanity'
import {ImagesIcon} from '@sanity/icons/Images'
import {
  FEATURE_SLIDER_BACKGROUNDS,
  FEATURE_SLIDER_DEFAULTS,
  FEATURE_SLIDER_HEADING_SIZES,
  FEATURE_SLIDER_LIMITS,
  FEATURE_SLIDER_PADDINGS,
  FEATURE_SLIDER_SLIDES_GAPS,
  FEATURE_SLIDER_TEXT_SIZES,
  toSanityList,
} from '../../../../astro-app/src/components/featureSlider/options'

/**
 * Accepts a site path (/get-started, no // or /\ start) or a full http(s)
 * URL. Same rule the Feature Industry List uses and the component applies.
 */
const LINK_PATTERN = /^(\/(?![/\\])\S*|https?:\/\/\S+)$/

/**
 * Feature Slider: the image slider on four live feature pages (pos,
 * guest-feedback-software, mobile-food-and-beverage-ordering,
 * multi-venue-management). Eyebrow, H2 and text, then 2 or 3 wide images
 * that crossfade every 5 seconds, each with a tab under the slider (title,
 * text and an arrow link). Also on the industry sub-pages and, on dark blue,
 * the live solution pages.
 */
export default defineType({
  name: 'featureSliderBlock',
  title: 'Feature Slider',
  type: 'object',
  icon: ImagesIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      group: 'content',
      description: 'Optional short line above the heading.',
      validation: (Rule) => Rule.max(FEATURE_SLIDER_LIMITS.eyebrowMax),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      description: 'Shown as an H2.',
      validation: (Rule) => Rule.required().max(FEATURE_SLIDER_LIMITS.headingMax),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Optional. A sentence or two under the heading.',
      validation: (Rule) =>
        Rule.max(FEATURE_SLIDER_LIMITS.textRecommendedMax).warning(
          `Keep it under ${FEATURE_SLIDER_LIMITS.textRecommendedMax} characters.`,
        ),
    }),
    defineField({
      name: 'slides',
      title: 'Slides',
      type: 'array',
      group: 'content',
      description: `${FEATURE_SLIDER_LIMITS.slidesMin} or ${FEATURE_SLIDER_LIMITS.slidesMax} slides. Each shows one image; its title, text and link sit in a tab under the slider. Visitors click a tab to show its image.`,
      validation: (Rule) =>
        Rule.required().min(FEATURE_SLIDER_LIMITS.slidesMin).max(FEATURE_SLIDER_LIMITS.slidesMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'featureSlide',
          title: 'Slide',
          fields: [
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              description:
                'Wide screenshot, 1248 x 520 on live (2.4 : 1). Use the same size for every slide so the slider does not jump.',
              options: {hotspot: true},
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Alt text',
                  type: 'string',
                  description: 'What the screenshot shows, for people who cannot see it.',
                  validation: (Rule) => Rule.required(),
                }),
              ],
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              description: 'Red title in the tab. Also names the button that shows this slide.',
              validation: (Rule) => Rule.required().max(FEATURE_SLIDER_LIMITS.slideTitleMax),
            }),
            defineField({
              name: 'text',
              title: 'Text',
              type: 'text',
              rows: 3,
              description: 'Optional. Short text under the title.',
              validation: (Rule) =>
                Rule.max(FEATURE_SLIDER_LIMITS.slideTextRecommendedMax).warning(
                  `Keep it under ${FEATURE_SLIDER_LIMITS.slideTextRecommendedMax} characters.`,
                ),
            }),
            defineField({
              name: 'linkLabel',
              title: 'Link label',
              type: 'string',
              description:
                'Optional arrow link under the text, e.g. "Get started". Needs a link too.',
              validation: (Rule) =>
                Rule.max(FEATURE_SLIDER_LIMITS.linkLabelMax).custom((value, context) => {
                  const parent = context.parent as {linkHref?: string} | undefined
                  return parent?.linkHref && !value
                    ? 'Add a label for the link, or remove the link.'
                    : true
                }),
            }),
            defineField({
              name: 'linkHref',
              title: 'Link',
              type: 'string',
              description: 'A path (/get-started) or a full URL.',
              validation: (Rule) =>
                Rule.custom((value: string | undefined, context) => {
                  const parent = context.parent as {linkLabel?: string} | undefined
                  if (!value)
                    return parent?.linkLabel ? 'Add a link, or remove the link label.' : true
                  return LINK_PATTERN.test(value)
                    ? true
                    : 'Use a path starting with / or a full https:// URL.'
                }),
            }),
          ],
          preview: {
            select: {title: 'title', subtitle: 'linkLabel', media: 'image'},
            prepare({title, subtitle, media}) {
              return {title: title || 'Slide', subtitle, media}
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(FEATURE_SLIDER_BACKGROUNDS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: FEATURE_SLIDER_DEFAULTS.background,
    }),
    defineField({
      name: 'headingSize',
      title: 'Heading size',
      type: 'string',
      group: 'layout',
      description: 'Heading and eyebrow. Medium is the size on the live Enterprise and Multi-venue pages.',
      options: {
        list: toSanityList(FEATURE_SLIDER_HEADING_SIZES),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: FEATURE_SLIDER_DEFAULTS.headingSize,
    }),
    defineField({
      name: 'textSize',
      title: 'Text size',
      type: 'string',
      group: 'layout',
      description: 'Size of the text under the heading.',
      options: {
        list: toSanityList(FEATURE_SLIDER_TEXT_SIZES),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: FEATURE_SLIDER_DEFAULTS.textSize,
    }),
    defineField({
      name: 'slidesGap',
      title: 'Space above the slides',
      type: 'string',
      group: 'layout',
      description: 'Space between the heading and the image.',
      options: {
        list: toSanityList(FEATURE_SLIDER_SLIDES_GAPS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: FEATURE_SLIDER_DEFAULTS.slidesGap,
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(FEATURE_SLIDER_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: FEATURE_SLIDER_DEFAULTS.paddingTop,
    }),
    defineField({
      name: 'paddingBottom',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(FEATURE_SLIDER_PADDINGS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: FEATURE_SLIDER_DEFAULTS.paddingBottom,
    }),
  ],
  preview: {
    select: {heading: 'heading', slides: 'slides', media: 'slides.0.image'},
    prepare({
      heading,
      slides,
      media,
    }: {
      heading?: string
      slides?: unknown[]
      media?: PreviewValue['media']
    }) {
      const count = Array.isArray(slides) ? slides.length : 0
      return {
        title: heading || 'Feature Slider',
        subtitle: ['Feature slider', count ? `${count} slide${count === 1 ? '' : 's'}` : undefined]
          .filter(Boolean)
          .join(' · '),
        media: media || ImagesIcon,
      }
    },
  },
})
