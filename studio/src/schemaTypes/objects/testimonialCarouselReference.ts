import {defineType, defineField} from 'sanity'
import {
  TESTIMONIAL_CAROUSEL_BACKGROUNDS,
  TESTIMONIAL_CAROUSEL_DESIGNS,
  TESTIMONIAL_CAROUSEL_LIMITS,
  TESTIMONIAL_LOOP_BACKGROUNDS,
  TESTIMONIAL_STORIES_CARD_STYLES,
  TESTIMONIAL_STORIES_PADDING_TOPS,
  toSanityList,
} from '../../../../astro-app/src/components/testimonialCarousel/options'

/**
 * Testimonial Carousel Reference
 * Places a global Testimonial Carousel document in a column (old Columns
 * block) or as a page section. The design, heading and closing card apply to
 * page sections only; unset is the moving row, as before these fields.
 */

type ReferenceParent = {design?: string} | undefined

const isStories = (parent: unknown) => (parent as ReferenceParent)?.design === 'stories'

/** Accepts /path and http(s)://, never //host. */
const LINK_PATTERN = /^(\/(?![/\\])\S*|https?:\/\/\S+)$/

export default defineType({
  name: 'testimonialCarouselReference',
  title: 'Testimonial Carousel',
  type: 'object',
  fields: [
    defineField({
      name: 'reference',
      title: 'Testimonial Carousel',
      type: 'reference',
      to: [{type: 'testimonialCarousel'}],
      description: 'The set of testimonials to show (Globals > Testimonial Carousels).',
      // Warning, not error: existing columnsBlock entries may be empty.
      validation: (Rule) => Rule.required().warning('Choose the Testimonial Carousel, or the section renders nothing.'),
    }),
    defineField({
      name: 'design',
      title: 'Design',
      type: 'string',
      description:
        'Leave empty for the moving row. Customer stories shows the logo, quote and link of each testimonial, not the author. Quotes on navy shows the same on white cards; put a navy one-column block above it for the heading. Not used inside a Columns block.',
      options: {list: toSanityList(TESTIMONIAL_CAROUSEL_DESIGNS), layout: 'dropdown'},
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      description: 'Behind the moving row. Landing pages only; leave empty for the light blue gradient.',
      hidden: ({document, parent}) => document?._type !== 'landingPage' || isStories(parent),
      options: {list: toSanityList(TESTIMONIAL_CAROUSEL_BACKGROUNDS), layout: 'dropdown'},
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Shown as an H2, e.g. "Recent customer stories".',
      hidden: ({parent}) => !isStories(parent),
      validation: (Rule) =>
        Rule.max(TESTIMONIAL_CAROUSEL_LIMITS.headingMax).custom((value, context) =>
          isStories(context.parent) && !value?.trim() ? 'Add a heading for the customer stories.' : true,
        ),
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      description: 'Leave empty for none. Default suits stories that follow a coloured section. For the moving row on event pages, Default doubles the space above.',
      hidden: ({parent, document}) =>
        !isStories(parent) &&
        (document?._type !== 'eventPage' || (parent as {loopBackground?: string} | undefined)?.loopBackground !== 'across'),
      options: {list: toSanityList(TESTIMONIAL_STORIES_PADDING_TOPS), layout: 'dropdown'},
    }),
    defineField({
      name: 'cardStyle',
      title: 'Cards',
      type: 'string',
      description: 'Leave empty for blue cards.',
      hidden: ({parent, document}) => document?._type !== 'eventPage' || !isStories(parent),
      options: {list: toSanityList(TESTIMONIAL_STORIES_CARD_STYLES), layout: 'dropdown'},
    }),
    defineField({
      name: 'italicQuotes',
      title: 'Quotes in italics',
      type: 'boolean',
      hidden: ({parent, document}) => document?._type !== 'eventPage' || !isStories(parent),
    }),
    defineField({
      name: 'loopBackground',
      title: 'Background colour runs',
      type: 'string',
      description: 'Leave empty for top to bottom.',
      hidden: ({parent, document}) => document?._type !== 'eventPage' || isStories(parent),
      options: {list: toSanityList(TESTIMONIAL_LOOP_BACKGROUNDS), layout: 'dropdown'},
    }),
    defineField({
      name: 'closingCard',
      title: 'Closing card',
      type: 'object',
      description: 'Optional white card after the last story, e.g. a link to the blog.',
      hidden: ({parent}) => !isStories(parent),
      options: {collapsible: true, collapsed: false},
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const card = value as {text?: string; linkLabel?: string; href?: string} | undefined
          if (!isStories(context.parent) || !card) return true
          const filled = [card.text, card.linkLabel, card.href].filter(Boolean).length
          return filled === 0 || filled === 3 ? true : 'The closing card needs a text, a link label and a link.'
        }),
      fields: [
        defineField({
          name: 'text',
          title: 'Text',
          type: 'string',
          validation: (Rule) => Rule.max(TESTIMONIAL_CAROUSEL_LIMITS.closingTextMax),
        }),
        defineField({
          name: 'linkLabel',
          title: 'Link label',
          type: 'string',
          description: 'Say where it goes, e.g. "Visit our blog to get inspired!".',
          validation: (Rule) => Rule.max(TESTIMONIAL_CAROUSEL_LIMITS.closingLabelMax),
        }),
        defineField({
          name: 'href',
          title: 'Link',
          type: 'string',
          description: 'A path (/blog, no trailing slash) or a full URL.',
          validation: (Rule) =>
            Rule.custom((value: string | undefined) =>
              !value || LINK_PATTERN.test(value) ? true : 'Use a path starting with / or https://….',
            ),
        }),
        defineField({name: 'openInNewTab', title: 'Open in new tab', type: 'boolean', initialValue: false}),
        defineField({name: 'noFollow', title: 'No follow', type: 'boolean', initialValue: false}),
      ],
    }),
  ],
  preview: {
    select: {
      heading: 'heading',
      name: 'reference.title',
      eyebrow: 'reference.eyebrow',
      referenceId: 'reference._ref',
    },
    prepare({
      heading,
      name,
      eyebrow,
      referenceId,
    }: {
      heading?: string
      name?: string
      eyebrow?: string
      referenceId?: string
    }) {
      return {
        title: heading || eyebrow || name || 'Testimonial Carousel',
        subtitle: referenceId
          ? 'Global testimonial carousel component'
          : 'No carousel chosen: renders nothing',
      }
    },
  },
})
