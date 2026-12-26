import { defineField, defineType } from 'sanity'
import {headerThemeField} from '../objects/headerThemeField'
import {seoFields, seoGroup} from '../objects/seoFields'

/**
 * Blog Author schema
 * Stores author information imported from HubSpot
 */

export default defineType({
  name: 'blogAuthor',
  title: 'Blog Author',
  type: 'document',
  icon: () => '✍️',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'settings', title: 'Settings'},
    seoGroup,
  ],
  fields: [
    defineField({
      name: 'name',
      title: 'Display Name',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      validation: (Rule) => Rule.required(),
      options: {
        source: 'name',
        maxLength: 96,
      },
    }),
    
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      group: 'content',
    }),
    
    defineField({
      name: 'bio',
      title: 'Bio',
      type: 'text',
      group: 'content',
      rows: 4,
    }),
    
    defineField({
      name: 'avatar',
      title: 'Avatar',
      type: 'object',
      group: 'content',
      fields: [
        defineField({
          name: 'url',
          title: 'Image URL',
          type: 'url',
        }),
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
        }),
      ],
    }),
    
    // Social links
    defineField({
      name: 'website',
      title: 'Website',
      type: 'url',
      group: 'content',
    }),
    
    defineField({
      name: 'twitter',
      title: 'Twitter/X',
      type: 'string',
      group: 'content',
      description: 'Twitter/X username (without @)',
    }),
    
    defineField({
      name: 'linkedin',
      title: 'LinkedIn',
      type: 'url',
      group: 'content',
    }),
    
    defineField({
      name: 'facebook',
      title: 'Facebook',
      type: 'url',
      group: 'content',
    }),
    
    headerThemeField(),

    ...seoFields,

    // HubSpot reference ID for matching
    defineField({
      name: 'hubspotId',
      title: 'HubSpot ID',
      type: 'string',
      group: 'content',
      readOnly: true,
      description: 'Original HubSpot author ID (used for data matching)',
    }),
  ],
  
  preview: {
    select: {
      title: 'name',
      subtitle: 'email',
    },
    prepare({ title, subtitle }) {
      return {
        title: title || 'Untitled Author',
        subtitle: subtitle || '',
      }
    },
  },
})

