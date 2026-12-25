import {defineArrayMember, defineField, defineType} from 'sanity'
import {StackCompactIcon} from '@sanity/icons/StackCompact'
import {LAUNCH_LIMITS} from '../../../../astro-app/src/components/launch/options'
import {blockImageField, blockLinkField} from './blockFields'
import {launchBodyField} from './launchFields'

/** Launch Releases: one card per product launch, on the index page. */
export default defineType({
  name: 'launchReleasesBlock',
  title: 'Launch Releases',
  type: 'object',
  icon: StackCompactIcon,
  fields: [
    defineField({
      name: 'releases',
      title: 'Launches',
      type: 'array',
      description: 'Newest first.',
      validation: (Rule) => Rule.required().min(1),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'launchRelease',
          title: 'Launch',
          fields: [
            defineField({
              name: 'eyebrow',
              title: 'Date',
              type: 'string',
              description: 'e.g. "November 2026". Shows in capitals.',
              validation: (Rule) => Rule.max(LAUNCH_LIMITS.eyebrowMax),
            }),
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required().max(LAUNCH_LIMITS.titleMax),
            }),
            launchBodyField(),
            defineField({
              name: 'features',
              title: 'Main features',
              type: 'array',
              validation: (Rule) => Rule.max(LAUNCH_LIMITS.releaseFeaturesMax),
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'launchReleaseFeature',
                  title: 'Feature',
                  fields: [
                    blockImageField({
                      name: 'icon',
                      title: 'Icon',
                      description: '24 x 24 px, SVG.',
                      altHelp: 'Not shown: the icon is decoration.',
                    }),
                    defineField({
                      name: 'title',
                      title: 'Name',
                      type: 'string',
                      validation: (Rule) => Rule.required().max(60),
                    }),
                    defineField({
                      name: 'text',
                      title: 'Text',
                      type: 'string',
                      description: 'Follows the name after a dash.',
                      validation: (Rule) => Rule.max(160),
                    }),
                  ],
                  preview: {select: {title: 'title', subtitle: 'text', media: 'icon'}},
                }),
              ],
            }),
            blockLinkField({name: 'link', title: 'Button'}),
            blockImageField({
              name: 'image',
              title: 'Image',
              description: 'Tall picture on the left. Best at 608 x 990 px.',
              altHelp: 'Describe the image, or leave empty when it is decoration.',
            }),
            blockImageField({
              name: 'phoneImage',
              title: 'Image on phones and tablets',
              description: 'Wide picture on top, below 992px. Best at 1406 x 600 px.',
              altHelp: 'Not used: every size gets the alt text of the main image.',
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'eyebrow', media: 'image'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {releases: 'releases'},
    prepare: ({releases}) => ({
      title: 'Launch Releases',
      subtitle: `${Array.isArray(releases) ? releases.length : 0} launches`,
    }),
  },
})
