import {defineType, defineField} from 'sanity'
import {blogRichText} from './blogRichText'
import {blogStyleField} from './blogStyleField'

/**
 * Blog Text Block - rich text content block for blog posts
 * This is a STANDALONE section that can contain text AND inline images
 * Inline images (e.g., floated images inside paragraphs) are part of this block
 */

export default defineType({
  name: 'blogTextBlock',
  title: 'Text Block',
  type: 'object',
  icon: () => '📝',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'Give this section a name (only visible in the editor)',
    }),
    defineField({
      name: 'content',
      title: 'Content',
      type: 'array',
      of: [
        blogRichText({headings: ['h2', 'h3', 'h4', 'h5', 'h6'], quote: true}),
        // Inline images (for floated images within text paragraphs)
        {
          type: 'object',
          name: 'inlineImage',
          title: 'Inline Image',
          icon: () => '📷',
          fields: [
            {
              name: 'image',
              type: 'image',
              title: 'Image',
              options: {hotspot: true},
            },
            {
              name: 'alt',
              type: 'string',
              title: 'Alt Text',
            },
            {
              name: 'width',
              type: 'number',
              title: 'Width',
              description: 'Shown width in pixels. Empty shows the full size, up to the text width.',
            },
            {
              name: 'position',
              type: 'string',
              title: 'Position',
              options: {
                list: [
                  {title: 'On its own line', value: 'none'},
                  {title: 'Left, text beside it', value: 'left'},
                  {title: 'Right, text beside it', value: 'right'},
                ],
                layout: 'radio',
              },
              initialValue: 'none',
            },
            {
              name: 'link',
              type: 'string',
              title: 'Link',
              description: 'Optional. A page address such as "/pricing", or a full https:// link. Needs alt text.',
            },
            blogStyleField(),
          ],
          preview: {
            select: {alt: 'alt', media: 'image'},
            prepare: ({alt, media}) => ({title: alt || 'Inline Image', media}),
          },
        },
      ],
      description: 'Rich text content with inline images',
    }),
  ],
  preview: {
    select: {
      label: 'label',
      content: 'content',
    },
    prepare({label, content}) {
      // Get first block's text for preview subtitle
      const firstBlock = content?.find((block: any) => block._type === 'block')
      const text = firstBlock?.children?.map((child: any) => child.text).join('') || 'Empty text block'
      return {
        title: label || '📝 Text Block',
        subtitle: text.length > 60 ? text.substring(0, 60) + '...' : text,
      }
    },
  },
})

