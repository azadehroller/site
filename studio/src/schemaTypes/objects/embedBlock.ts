import {defineField, defineType} from 'sanity'
import {PlayIcon} from '@sanity/icons/Play'
import {
  EMBED_DEFAULTS,
  EMBED_LIMITS,
  EMBED_PADDINGS,
  EMBED_PROVIDERS,
  isEmbedId,
  toSanityList,
} from '../../../../astro-app/src/components/embed/options'

const PROVIDER_LABELS: Record<string, string> = Object.fromEntries(
  EMBED_PROVIDERS.map(({title, value}) => [value, title]),
)

/** Embed: a Wistia channel or a Consensus demo as a section of its own. */
export default defineType({
  name: 'embedBlock',
  title: 'Embed',
  type: 'object',
  icon: PlayIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    defineField({
      name: 'provider',
      title: 'Service',
      type: 'string',
      group: 'content',
      options: {list: toSanityList(EMBED_PROVIDERS), layout: 'radio'},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'embedId',
      title: 'ID',
      type: 'string',
      group: 'content',
      description:
        'Only the ID, not the whole link. Wistia: the end of the channel link, e.g. "2l49v3p0cj". Consensus: the end of play.goconsensus.com/s6aa88137.',
      validation: (Rule) =>
        Rule.required().custom((value: string | undefined) =>
          !value || isEmbedId(value) ? true : 'Use only the ID: letters and numbers, no link.',
        ),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'content',
      description: 'Names the embed for screen readers, e.g. "ROLLER product demo". Not visible.',
      validation: (Rule) => Rule.required().max(EMBED_LIMITS.titleMax),
    }),
    defineField({
      name: 'titleIsPageHeading',
      title: 'Use the title as the page heading (H1)',
      type: 'boolean',
      group: 'content',
      description: 'Turn on only when no other section has the H1. It stays hidden; search engines and screen readers use it.',
      initialValue: false,
    }),
    defineField({
      name: 'paddingTop',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      options: {list: toSanityList(EMBED_PADDINGS), layout: 'radio', direction: 'horizontal'},
      initialValue: EMBED_DEFAULTS.paddingTop,
    }),
    defineField({
      name: 'paddingBottom',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      options: {list: toSanityList(EMBED_PADDINGS), layout: 'radio', direction: 'horizontal'},
      initialValue: EMBED_DEFAULTS.paddingBottom,
    }),
  ],
  preview: {
    select: {title: 'title', provider: 'provider'},
    prepare: ({title, provider}: {title?: string; provider?: string}) => ({
      title: title || 'Embed',
      subtitle: (provider && PROVIDER_LABELS[provider]) || 'Embed',
      media: PlayIcon,
    }),
  },
})
