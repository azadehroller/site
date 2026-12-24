import {defineType, defineField} from 'sanity'

/**
 * Video Hero - page hero with a silent background loop and an optional "Watch" modal (ADD-01, BLK-01)
 * Live module: video-hero (verified on /customers/stories/area-51 and /customers/stories/we-rock-the-spectrum)
 *
 * Live structure:
 * - Poster image (decorative, loaded first) under a muted, looped, autoplaying background video (MP4 + WebM)
 * - Dark overlay, then the H1 and a supporting paragraph
 * - A "Watch their story" button that opens the full Wistia video in a modal dialog
 * - Focal point (x/y percentages) that keeps the important part of the media in view
 *
 * The heading is the page H1 (one per page).
 */

const PERCENT_PATTERN = /^(100|\d{1,2})(\.\d+)?$/

export default defineType({
  name: 'videoHero',
  title: 'Video Hero',
  type: 'object',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'media', title: 'Media'},
    {name: 'styles', title: 'Styles'},
  ],
  fields: [
    // Content
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'headingComposition',
      group: 'content',
      description:
        'The hero heading and supporting text. This is the page H1: keep Heading Type set to H1 and use one hero per page. Clear the eyebrow if the hero has none.',
      initialValue: {
        headingType: 'h1',
        theme: 'light',
      },
      validation: (Rule) =>
        Rule.custom((value) => {
          const heading = value as {title?: string; headingType?: string} | undefined
          if (!heading?.title) return 'The hero needs a heading'
          if (heading.headingType !== 'h1') {
            return 'The hero heading is the page H1: set Heading Type to H1'
          }
          return true
        }),
    }),
    defineField({
      name: 'headingBreakAfter',
      title: 'New Line After',
      type: 'string',
      group: 'content',
      description:
        'Optional. The first words of the heading, exactly as written; the rest starts on a new line. For example "Introducing the".',
      validation: (Rule) =>
        Rule.custom((value: string | undefined, context) => {
          const title = (context.parent as {heading?: {title?: string}} | undefined)?.heading?.title
          return !value || title?.startsWith(value) ? true : 'The heading does not start with these words'
        }),
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      group: 'content',
      description: 'Optional logo or logo lockup above the heading. White, on a transparent background.',
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          description: 'What the logo shows, for example "QubicaAMF and ROLLER".',
          validation: (Rule) =>
            Rule.custom((alt, context) =>
              (context.parent as {asset?: unknown} | undefined)?.asset && !alt ? 'Add alt text for the logo' : true,
            ),
        }),
      ],
    }),
    defineField({
      name: 'showWatchButton',
      title: 'Show Watch Button',
      type: 'boolean',
      group: 'content',
      description: 'Shows a button that opens the full video in a modal.',
      initialValue: true,
    }),
    defineField({
      name: 'watchLabel',
      title: 'Watch Button Label',
      type: 'string',
      group: 'content',
      description: 'For example "Watch their story" or "Watch the video". Also names the video dialog.',
      initialValue: 'Watch their story',
      hidden: ({parent}) => parent?.showWatchButton === false,
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const parent = context.parent as {showWatchButton?: boolean} | undefined
          if (parent?.showWatchButton !== false && !value) {
            return 'Add a label for the watch button, or turn the button off'
          }
          return true
        }),
    }),
    defineField({
      name: 'videoId',
      title: 'Full Video ID (Wistia)',
      type: 'string',
      group: 'content',
      description:
        'The Wistia video ID of the full video opened by the watch button (same format as Image Video Modal), for example "bzawajavd7".',
      hidden: ({parent}) => parent?.showWatchButton === false,
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const parent = context.parent as {showWatchButton?: boolean} | undefined
          if (parent?.showWatchButton !== false && !value) {
            return 'Add the Wistia video ID, or turn the watch button off'
          }
          return true
        }),
    }),
    defineField({
      name: 'buttons',
      title: 'Buttons',
      type: 'array',
      group: 'content',
      description:
        'Optional extra actions before the watch button, for example "Get started". The first is white, the second outlined; button styles set here have no effect.',
      of: [{type: 'btn'}],
      validation: (Rule) => Rule.max(2),
    }),

    // Media
    defineField({
      name: 'backgroundVideo',
      title: 'Background Video (MP4)',
      type: 'file',
      group: 'media',
      description:
        'Short, silent loop that plays behind the heading. It is muted, looped and hidden from screen readers.',
      options: {
        accept: 'video/mp4',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'backgroundVideoWebm',
      title: 'Background Video (WebM)',
      type: 'file',
      group: 'media',
      description: 'Optional smaller WebM version of the same loop. Browsers that support it load it first.',
      options: {
        accept: 'video/webm',
      },
    }),
    defineField({
      name: 'posterImage',
      title: 'Poster Image',
      type: 'image',
      group: 'media',
      description:
        'Shown before the video loads, on slow connections and when motion is reduced. This is the first large image on the page.',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'decorative',
      title: 'Decorative Poster',
      type: 'boolean',
      group: 'media',
      description:
        'Tick only if the poster adds no information (the live heroes use a decorative poster). Alt text is then hidden and not needed.',
      initialValue: false,
      hidden: ({parent}) => !parent?.posterImage,
    }),
    defineField({
      name: 'posterAlt',
      title: 'Poster Alt Text',
      type: 'string',
      group: 'media',
      description: 'Describe the image.',
      hidden: ({parent}) => !parent?.posterImage || parent?.decorative === true,
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const parent = context.parent as {posterImage?: unknown; decorative?: boolean} | undefined
          if (parent?.posterImage && parent?.decorative !== true && !value) {
            return 'Alt text is required unless the poster is marked decorative'
          }
          return true
        }),
    }),
    defineField({
      name: 'focalPoint',
      title: 'Focal Point',
      type: 'object',
      group: 'media',
      description:
        'Which part of the video and poster stays in view on small screens, as percentages from the top left. Leave empty for the centre.',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({
          name: 'x',
          title: 'Horizontal (%)',
          type: 'string',
          description: '0 to 100, for example "29".',
          validation: (Rule) =>
            Rule.custom((value) => {
              if (value && !PERCENT_PATTERN.test(value)) return 'Enter a number from 0 to 100'
              return true
            }),
        }),
        defineField({
          name: 'y',
          title: 'Vertical (%)',
          type: 'string',
          description: '0 to 100, for example "50".',
          validation: (Rule) =>
            Rule.custom((value) => {
              if (value && !PERCENT_PATTERN.test(value)) return 'Enter a number from 0 to 100'
              return true
            }),
        }),
      ],
    }),

    // Styles
    defineField({
      name: 'theme',
      title: 'Theme',
      type: 'string',
      group: 'styles',
      // The site always shows light text on the dark overlay.
      hidden: true,
      options: {
        list: [
          {title: 'On Light (dark text)', value: 'dark'},
          {title: 'On Dark (light text)', value: 'light'},
        ],
        layout: 'radio',
      },
      initialValue: 'light',
    }),
  ],
  preview: {
    select: {
      headingTitle: 'heading.title',
      videoId: 'videoId',
      showWatchButton: 'showWatchButton',
      media: 'posterImage',
    },
    prepare({headingTitle, videoId, showWatchButton, media}) {
      const watch = showWatchButton === false ? 'No watch button' : `Wistia: ${videoId || 'no ID set'}`
      return {
        title: headingTitle || 'Video Hero',
        subtitle: `Video Hero • ${watch}`,
        media,
      }
    },
  },
})
