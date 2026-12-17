import {defineType, defineField} from 'sanity'

/**
 * Testimonial Carousel Reference
 * This object type allows referencing the global Testimonial Carousel document
 * within columns or other content areas
 */

export default defineType({
  name: 'testimonialCarouselReference',
  title: 'Testimonial Carousel',
  type: 'object',
  fields: [
    defineField({
      name: 'reference',
      title: 'Testimonial Carousel',
      type: 'reference',
      to: [{type: 'testimonialCarousel'}],
      description: 'Reference to the global Testimonial Carousel configuration',
      // Warning, not error: existing columnsBlock entries may be empty.
      validation: (Rule) => Rule.required().warning('Choose the Testimonial Carousel, or the section renders nothing.'),
    }),
  ],
  preview: {
    select: {
      eyebrow: 'reference.eyebrow',
      referenceId: 'reference._ref',
    },
    prepare({eyebrow, referenceId}: {eyebrow?: string; referenceId?: string}) {
      return {
        title: eyebrow || 'Testimonial Carousel',
        subtitle: referenceId
          ? 'Global testimonial carousel component'
          : 'No carousel chosen: renders nothing',
      }
    },
  },
})

