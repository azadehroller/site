import {defineField, defineType} from 'sanity'
import {CloseCircleIcon} from '@sanity/icons/CloseCircle'
import {headerThemeField} from '../objects/headerThemeField'
import {LINK_PATTERN} from '../objects/blockFields'
import {
  SYSTEM_PAGES,
  SYSTEM_PAGE_DEFAULTS,
  SYSTEM_PAGE_LIMITS,
} from '../../../../astro-app/src/components/systemPage/options'

/**
 * System Page: the 404 page and the other error pages. One document per error
 * code with a fixed id ("systemPage-404"), opened from System Pages in the
 * desk. All share the design of the live 404 page, so only the text changes.
 */
export default defineType({
  name: 'systemPage',
  title: 'System Page',
  type: 'document',
  icon: CloseCircleIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'settings', title: 'Settings'},
  ],
  fields: [
    defineField({
      name: 'code',
      title: 'Error code',
      type: 'string',
      group: 'content',
      description: 'Shown in large figures behind the heading. Fixed for each page.',
      readOnly: true,
      options: {
        list: SYSTEM_PAGES.map(({code, title}) => ({title: `${code}: ${title}`, value: code})),
      },
    }),
    defineField({
      name: 'heading',
      title: 'Message',
      type: 'string',
      group: 'content',
      description: 'The H1 of the page. If empty, the page shows its standard message.',
      validation: (Rule) => Rule.max(SYSTEM_PAGE_LIMITS.headingMax),
    }),
    defineField({
      name: 'linkLabel',
      title: 'Link label',
      type: 'string',
      group: 'content',
      initialValue: SYSTEM_PAGE_DEFAULTS.linkLabel,
      validation: (Rule) => Rule.max(SYSTEM_PAGE_LIMITS.linkLabelMax),
    }),
    defineField({
      name: 'linkHref',
      title: 'Link',
      type: 'string',
      group: 'content',
      description: 'A path (/ is the homepage) or a full URL.',
      initialValue: SYSTEM_PAGE_DEFAULTS.linkHref,
      validation: (Rule) =>
        Rule.custom((value: string | undefined) =>
          !value || LINK_PATTERN.test(value) || value === '/'
            ? true
            : 'Use a path starting with /, https://…, mailto: or tel:.',
        ),
    }),
    headerThemeField(),
  ],
  preview: {
    select: {code: 'code', heading: 'heading'},
    prepare: ({code, heading}: {code?: string; heading?: string}) => ({
      title: `${code ?? ''} ${SYSTEM_PAGES.find((page) => page.code === code)?.title ?? 'System page'}`.trim(),
      subtitle: heading,
      media: CloseCircleIcon,
    }),
  },
})
