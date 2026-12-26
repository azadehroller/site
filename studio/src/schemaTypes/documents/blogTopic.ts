import { defineField, defineType } from 'sanity'
import {headerThemeField} from '../objects/headerThemeField'
import {seoFields, seoGroup} from '../objects/seoFields'

/**
 * Blog Topic / Category schema
 * Stores topics imported from HubSpot for blog filtering and related articles
 */

export default defineType({
  name: 'blogTopic',
  title: 'Blog Topic',
  type: 'document',
  icon: () => '🏷️',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'settings', title: 'Settings'},
    seoGroup,
  ],
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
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
      name: 'description',
      title: 'Description',
      type: 'text',
      group: 'content',
      rows: 3,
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
      description: 'Original HubSpot topic ID (used for data matching)',
    }),
  ],
  
  preview: {
    select: {
      title: 'name',
      slug: 'slug.current',
    },
    prepare({ title, slug }) {
      return {
        title: title || 'Untitled Topic',
        subtitle: slug ? `/blog/tag/${slug}` : 'No slug',
      }
    },
  },
})

