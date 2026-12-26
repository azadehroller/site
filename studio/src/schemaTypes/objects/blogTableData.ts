import {defineType, defineField} from 'sanity'
import {blogRichText, richTextPreview} from './blogRichText'
import {blogStyleField, isPlainCss} from './blogStyleField'

/**
 * Blog Table Data - User-friendly structured table for blog posts
 * Replaces raw HTML tables with a clean, editable data structure
 */

export default defineType({
  name: 'blogTableData',
  title: 'Table (Structured)',
  type: 'object',
  icon: () => '📊',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'Name of this table. Shown in the editor and read out by screen readers.',
    }),
    defineField({
      name: 'headers',
      title: 'Column Headers',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Column header names (e.g., "Metric", "Definition", "Why it matters"). Leave empty for a table without a heading row.',
    }),
    defineField({
      name: 'rows',
      title: 'Table Rows',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'tableRow',
          title: 'Row',
          fields: [
            {
              name: 'cells',
              title: 'Cells',
              type: 'array',
              of: [
                {
                  type: 'object',
                  name: 'tableCell',
                  title: 'Cell',
                  fields: [{name: 'content', title: 'Content', type: 'array', of: [blogRichText()]}, blogStyleField()],
                  preview: {
                    select: {content: 'content'},
                    prepare: ({content}) => ({title: richTextPreview(content) || 'Empty cell'}),
                  },
                },
              ],
              description: 'Cell values for this row (match column count)',
            },
          ],
          preview: {
            select: {
              cells: 'cells',
            },
            prepare({cells}) {
              const firstCell = richTextPreview(cells?.[0]?.content) || 'Empty row'
              return {
                title: firstCell.length > 50 ? firstCell.substring(0, 50) + '...' : firstCell,
                subtitle: `${cells?.length || 0} cells`,
              }
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'showStripes',
      title: 'Show Striped Rows',
      type: 'boolean',
      description: 'Alternate row background colors for better readability',
      initialValue: true,
    }),
    defineField({
      name: 'responsive',
      title: 'Responsive',
      type: 'boolean',
      description: 'Make table scrollable on mobile devices',
      initialValue: true,
    }),
    blogStyleField(),
    defineField({
      name: 'headerCss',
      title: 'Kept heading styles',
      type: 'array',
      of: [{type: 'string', validation: (rule) => rule.custom(isPlainCss)}],
      description: 'CSS kept from HubSpot, one line per column heading. Clear it to use the normal blog style.',
      hidden: ({value}) => !value?.length,
    }),
  ],
  preview: {
    select: {
      label: 'label',
      rows: 'rows',
    },
    prepare({label, rows}) {
      const headerCount = rows?.[0]?.cells?.length || 0
      const rowCount = rows?.length || 0
      return {
        title: label || '📊 Table',
        subtitle: `${headerCount} columns × ${rowCount} rows`,
      }
    },
  },
})
