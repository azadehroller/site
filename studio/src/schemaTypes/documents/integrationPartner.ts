import {defineArrayMember, defineField, defineType} from 'sanity'
import {PlugIcon} from '@sanity/icons/Plug'
import {
  PARTNER_DIRECTORY_LIMITS,
  PARTNER_FILTERS,
  PARTNER_PROFILE_SLUG_PATTERN,
  PARTNER_TIERS,
  toSanityList,
} from '../../../../astro-app/src/components/partnerDirectory/options'

/**
 * One card of the Partner Directory block (/integrations). The partner's
 * profile and contact pages stay on PartnerPage.
 */
export default defineType({
  name: 'integrationPartner',
  title: 'Integration Partner',
  type: 'document',
  icon: PlugIcon,
  groups: [
    {name: 'content', title: 'Card', default: true},
    {name: 'filters', title: 'Filters and search'},
  ],
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required().max(PARTNER_DIRECTORY_LIMITS.nameMax),
    }),
    defineField({
      name: 'profileSlug',
      title: 'Profile address',
      type: 'string',
      group: 'content',
      description:
        'The last part of the profile address on PartnerPage: "viator" for www.roller.software/integrations/partner/viator. The card links there.',
      validation: (Rule) =>
        Rule.required().custom((value) =>
          !value || PARTNER_PROFILE_SLUG_PATTERN.test(value)
            ? true
            : 'Only the last part of the address: lowercase letters, numbers and single hyphens.',
        ),
    }),
    defineField({
      name: 'tier',
      title: 'Tier',
      type: 'string',
      group: 'content',
      description: 'Shown at the top of the card. Premier partners come first.',
      options: {list: toSanityList(PARTNER_TIERS), layout: 'radio', direction: 'horizontal'},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'position',
      title: 'Position in its tier',
      type: 'number',
      group: 'content',
      description: 'Optional. Lower numbers come first; partners without a number follow, A to Z.',
      validation: (Rule) => Rule.integer().min(1),
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      group: 'content',
      description: 'Shown inside 160 x 64 px on white. No alt text needed: the name is next to it.',
      validation: (Rule) => Rule.required().assetRequired(),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 4,
      group: 'content',
      description: 'The card shows the first four lines.',
      validation: (Rule) => Rule.max(PARTNER_DIRECTORY_LIMITS.textMax),
    }),
    defineField({
      name: 'verified',
      title: 'Verified tick next to the name',
      type: 'boolean',
      group: 'content',
      initialValue: false,
    }),
    // One field per directory filter. Always a list of values, also when a partner has only one.
    ...PARTNER_FILTERS.map((filter) =>
      defineField({
        name: filter.field,
        title: filter.title,
        type: 'array',
        group: 'filters',
        description:
          filter.field === 'status' ? '"Coming Soon" also shows as a tag on the card.' : undefined,
        of: [defineArrayMember({type: 'string'})],
        options: {list: toSanityList(filter.options)},
        validation: (Rule) => (filter.multiple ? Rule.unique() : Rule.unique().max(1)),
      }),
    ),
    defineField({
      name: 'keywords',
      title: 'Search words',
      type: 'array',
      group: 'filters',
      description: 'Extra words the search finds this partner by. Not shown.',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
  ],
  orderings: [{title: 'Name, A to Z', name: 'nameAsc', by: [{field: 'name', direction: 'asc'}]}],
  preview: {
    select: {title: 'name', tier: 'tier', media: 'logo'},
    prepare: ({title, tier, media}) => ({
      title: title || 'Untitled partner',
      subtitle: PARTNER_TIERS.find((option) => option.value === tier)?.title,
      media: media ?? PlugIcon,
    }),
  },
})
