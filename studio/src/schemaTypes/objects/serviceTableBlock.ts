import {defineArrayMember, defineField, defineType} from 'sanity'
import {CreditCardIcon} from '@sanity/icons/CreditCard'
import {SERVICE_TABLE_LIMITS} from '../../../../astro-app/src/components/serviceTable/options'
import {LINK_PATTERN, blockLinkField, sectionSpaceFields} from './blockFields'

/**
 * Service Tables: price cards with one row per service.
 * Live: /professional-services/implementation and /professional-services/training-and-technical.
 */
export default defineType({
  name: 'serviceTableBlock',
  title: 'Service Tables',
  type: 'object',
  icon: CreditCardIcon,
  fields: [
    defineField({
      name: 'tables',
      title: 'Tables',
      type: 'array',
      description: 'Shown under each other, each as its own card.',
      validation: (Rule) =>
        Rule.required().min(SERVICE_TABLE_LIMITS.tablesMin).max(SERVICE_TABLE_LIMITS.tablesMax),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'serviceTable',
          title: 'Table',
          icon: CreditCardIcon,
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              description: 'White on the navy bar. Shown as an H2.',
              validation: (Rule) => Rule.required().max(SERVICE_TABLE_LIMITS.titleMax),
            }),
            defineField({
              name: 'rows',
              title: 'Services',
              type: 'array',
              validation: (Rule) =>
                Rule.required().min(SERVICE_TABLE_LIMITS.rowsMin).max(SERVICE_TABLE_LIMITS.rowsMax),
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'serviceTableRow',
                  title: 'Service',
                  fields: [
                    defineField({
                      name: 'name',
                      title: 'Name',
                      type: 'string',
                      validation: (Rule) => Rule.required().max(SERVICE_TABLE_LIMITS.nameMax),
                    }),
                    defineField({
                      name: 'body',
                      title: 'Text',
                      type: 'array',
                      description: 'What is included: paragraphs and bullets.',
                      of: [
                        defineArrayMember({
                          type: 'block',
                          styles: [{title: 'Normal', value: 'normal'}],
                          lists: [{title: 'Bullet', value: 'bullet'}],
                          marks: {
                            decorators: [
                              {title: 'Bold', value: 'strong'},
                              {title: 'Italic', value: 'em'},
                            ],
                            annotations: [
                              {
                                title: 'Link',
                                name: 'link',
                                type: 'object',
                                fields: [
                                  defineField({
                                    name: 'href',
                                    title: 'Link',
                                    type: 'string',
                                    validation: (Rule) =>
                                      Rule.required().regex(LINK_PATTERN, {name: 'link'}),
                                  }),
                                  defineField({
                                    name: 'openInNewTab',
                                    title: 'Open in new tab',
                                    type: 'boolean',
                                    initialValue: false,
                                  }),
                                ],
                              },
                            ],
                          },
                        }),
                      ],
                    }),
                    defineField({
                      name: 'price',
                      title: 'Price',
                      type: 'string',
                      description: 'Plain text on the right. Not shown when the service has a link.',
                      validation: (Rule) => Rule.max(SERVICE_TABLE_LIMITS.priceMax),
                    }),
                    blockLinkField({
                      name: 'link',
                      title: 'Link',
                      description: 'Shown instead of the price, e.g. "Contact us for pricing".',
                    }),
                  ],
                  preview: {
                    select: {title: 'name', price: 'price', label: 'link.label'},
                    prepare: ({title, price, label}: {title?: string; price?: string; label?: string}) => ({
                      title: title || 'Service',
                      subtitle: label || price,
                    }),
                  },
                }),
              ],
            }),
            defineField({
              name: 'note',
              title: 'Small print',
              type: 'text',
              rows: 2,
              description: 'Optional, under the services.',
              validation: (Rule) => Rule.max(SERVICE_TABLE_LIMITS.noteMax),
            }),
          ],
          preview: {
            select: {title: 'title', rows: 'rows'},
            prepare: ({title, rows}: {title?: string; rows?: unknown[]}) => ({
              title: title || 'Table',
              subtitle: `${rows?.length ?? 0} services`,
            }),
          },
        }),
      ],
    }),
    ...sectionSpaceFields(),
  ],
  preview: {
    select: {title: 'tables.0.title', tables: 'tables'},
    prepare: ({title, tables}: {title?: string; tables?: unknown[]}) => ({
      title: title || 'Service Tables',
      subtitle: `Service tables · ${tables?.length ?? 0}`,
      media: CreditCardIcon,
    }),
  },
})
