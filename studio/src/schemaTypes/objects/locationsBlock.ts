import {defineArrayMember, defineField, defineType} from 'sanity'
import {EarthGlobeIcon} from '@sanity/icons/EarthGlobe'
import {anchorIdField, blockImageField} from './blockFields'

/** Locations: dark section with a map, a statement and one disclosure per region. Live /people-and-culture/careers-jobs. */
export default defineType({
  name: 'locationsBlock',
  title: 'Locations',
  type: 'object',
  icon: EarthGlobeIcon,
  description: 'Where ROLLER works: a large statement and a list of regions to open, over a world map.',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Shown small and in capitals, as an H2.',
      validation: (Rule) => Rule.required().max(40),
    }),
    defineField({
      name: 'statement',
      title: 'Statement',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required().max(320),
    }),
    defineField({
      name: 'regions',
      title: 'Regions',
      type: 'array',
      validation: (Rule) => Rule.max(8),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'locationsRegion',
          title: 'Region',
          fields: [
            defineField({name: 'name', title: 'Name', type: 'string', validation: (Rule) => Rule.required().max(40)}),
            defineField({
              name: 'text',
              title: 'Places',
              type: 'text',
              rows: 2,
              description: 'e.g. "Melbourne & Sydney, Australia".',
              validation: (Rule) => Rule.required().max(200),
            }),
          ],
          preview: {select: {title: 'name', subtitle: 'text'}},
        }),
      ],
    }),
    defineField({
      name: 'mapImage',
      title: 'Map',
      type: 'image',
      description: 'Decorative, on tablets and computers. Sits in the top right corner.',
    }),
    defineField({
      name: 'mapImageSmall',
      title: 'Map for phones',
      type: 'image',
      description: 'Decorative.',
    }),
    blockImageField({
      name: 'awardsImage',
      title: 'Award badges',
      description: 'One picture with all badges. Hangs from the top right corner.',
      altHelp: 'Name the awards in the picture.',
      altRequired: true,
    }),
    anchorIdField(),
  ],
  preview: {
    select: {heading: 'heading', statement: 'statement'},
    prepare: ({heading, statement}: {heading?: string; statement?: string}) => ({
      title: heading || 'Locations',
      subtitle: statement || 'Locations',
      media: EarthGlobeIcon,
    }),
  },
})
