import {defineField} from 'sanity'

/**
 * Reusable SEO fields for page documents
 * These fields should be added to the 'seo' group in each page schema
 */

const seoTitleField = defineField({
  name: 'seoTitle',
  title: 'SEO Title',
  type: 'string',
  group: 'seo',
  description: 'Override the page title for search engines (recommended: 50-60 characters)',
  validation: (Rule) => Rule.max(70).warning('SEO titles should be under 70 characters'),
})

/**
 * SEO title that must be filled before the document can be published. A
 * validation error does not stop editing or saving a draft (the field is
 * flagged); it only disables Publish. Used where the page H1 no longer carries
 * the search keyword, so the title tag has to (industry pages, decision D3).
 */
const requiredSeoTitleField = defineField({
  ...seoTitleField,
  description:
    'Required before publishing. The title tag for search engines: keep the search keyword here (for example "Go-Karting Software | Online Booking, POS & Guest Management"), because the H1 on the page is the sales headline (recommended: 50-60 characters).',
  validation: (Rule) => [
    Rule.required()
      .custom((value) =>
        typeof value !== 'string' || value.trim().length > 0 ? true : 'Add an SEO title before publishing',
      )
      .error('Add an SEO title before publishing'),
    Rule.max(70).warning('SEO titles should be under 70 characters'),
  ],
})

const seoOtherFields = [
  defineField({
    name: 'seoDescription',
    title: 'SEO Description',
    type: 'text',
    group: 'seo',
    rows: 3,
    description: 'Meta description for search engines (recommended: 150-160 characters)',
    validation: (Rule) => Rule.max(320).warning('Meta descriptions should be under 160 characters for best results'),
  }),
  defineField({
    name: 'seoImage',
    title: 'Featured Image',
    type: 'image',
    group: 'seo',
    description:
      'Optional. Shown when the page is shared (LinkedIn, Facebook, X, Slack) and to search engines. Empty: the default ROLLER image is used. Recommended size: 1200 x 630 pixels, PNG or JPG (an SVG is ignored).',
    options: {
      hotspot: true,
    },
    fields: [
      defineField({
        name: 'alt',
        title: 'Alt Text',
        type: 'string',
        description: 'Alternative text for accessibility',
      }),
    ],
  }),
  defineField({
    name: 'noIndex',
    title: 'Hide from Search Engines',
    type: 'boolean',
    group: 'seo',
    description: 'If enabled, this page will not be indexed by search engines',
    initialValue: false,
  }),
  defineField({
    name: 'canonicalUrl',
    title: 'Canonical URL',
    type: 'url',
    group: 'seo',
    description: 'Optional: Specify if this content exists elsewhere and should point to that URL',
  }),
]

export const seoFields = [seoTitleField, ...seoOtherFields]

/** The same SEO fields with the SEO title required before publishing. */
export const seoFieldsWithRequiredTitle = [requiredSeoTitleField, ...seoOtherFields]

/**
 * SEO group definition to add to document schemas
 */
export const seoGroup = {
  name: 'seo',
  title: 'SEO',
}
