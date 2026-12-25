import {defineField, defineType} from 'sanity'
import {DocumentPdfIcon} from '@sanity/icons/DocumentPdf'
import {
  GATED_CONTENT_ALIGNMENTS,
  GATED_CONTENT_BACKGROUNDS,
  GATED_CONTENT_DEFAULTS,
  GATED_CONTENT_FORM_WIDTHS,
  GATED_CONTENT_IMAGE_SIZES,
  GATED_CONTENT_LAYOUTS,
  GATED_CONTENT_LIMITS,
  GATED_CONTENT_LIST_SPACING,
  GATED_CONTENT_SPACE_ABOVE,
  GATED_CONTENT_SPACE_BELOW,
  GATED_CONTENT_SUBMIT_COLORS,
  GATED_CONTENT_SUBMIT_WIDTHS,
  toSanityList,
} from '../../../../astro-app/src/components/gatedContent/options'
import {anchorIdField} from './blockFields'
import {afterSubmitField, reportEyebrowColorField, reportH1Field} from './reportFields'
import {standaloneTwoColumnBodyMember} from './standaloneTwoColumnBlock'
import {imageWithAltField} from './webinarFields'

type Context = {parent?: {layout?: string}}
const isStacked = ({parent}: Context) => parent?.layout === 'stacked'
const isNotStacked = (context: Context) => !isStacked(context)

/**
 * Gated Content: text about a report and the HubSpot form that unlocks it.
 * The whole of a short report page, or the form section of a long one.
 */
export default defineType({
  name: 'gatedContentBlock',
  title: 'Gated Content (report form)',
  type: 'object',
  icon: DocumentPdfIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'form', title: 'Form'},
    {name: 'layout', title: 'Layout'},
  ],
  fields: [
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      group: ['content', 'layout'],
      options: {list: toSanityList(GATED_CONTENT_LAYOUTS), layout: 'radio'},
      initialValue: GATED_CONTENT_DEFAULTS.layout,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      group: 'content',
      description: 'Optional short line above the heading, shown in capitals.',
      validation: (Rule) => Rule.max(GATED_CONTENT_LIMITS.eyebrowMax),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Text',
      type: 'array',
      group: 'content',
      of: [standaloneTwoColumnBodyMember({headings: false})],
    }),
    imageWithAltField({
      name: 'image',
      title: 'Cover image',
      group: 'content',
      description:
        'The picture of the report, under the text (next to it when the heading is on top).',
      hidden: (context) => isStacked(context as Context),
    }),
    imageWithAltField({
      name: 'topImage',
      title: 'Image above the text',
      group: 'content',
      description: 'Optional wide picture at the top of the section.',
      hidden: (context) => isNotStacked(context as Context),
    }),
    defineField({
      name: 'form',
      title: 'HubSpot form',
      type: 'reference',
      to: [{type: 'hubspotForm'}],
      group: 'form',
      description:
        'The form only shows on the live site; local, staging and preview sites show a placeholder.',
      validation: (Rule) => Rule.required(),
    }),
    afterSubmitField({group: 'form'}),
    defineField({
      name: 'submitColor',
      title: 'Colour of the submit button',
      type: 'string',
      group: 'form',
      description: 'The text of the button is set in HubSpot.',
      options: {
        list: toSanityList(GATED_CONTENT_SUBMIT_COLORS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: GATED_CONTENT_DEFAULTS.submitColor,
    }),
    defineField({
      name: 'submitWidth',
      title: 'Width of the submit button',
      type: 'string',
      group: 'form',
      options: {list: toSanityList(GATED_CONTENT_SUBMIT_WIDTHS), layout: 'radio'},
      initialValue: GATED_CONTENT_DEFAULTS.submitWidth,
    }),
    defineField({
      name: 'formWidth',
      title: 'Width of the form',
      type: 'string',
      group: 'form',
      options: {
        list: toSanityList(GATED_CONTENT_FORM_WIDTHS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: GATED_CONTENT_DEFAULTS.formWidth,
      hidden: isNotStacked,
    }),
    reportEyebrowColorField(),
    reportH1Field({initialValue: GATED_CONTENT_DEFAULTS.h1}),
    defineField({
      name: 'imageSize',
      title: 'Size of the cover image',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(GATED_CONTENT_IMAGE_SIZES),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: GATED_CONTENT_DEFAULTS.imageSize,
      hidden: isStacked,
    }),
    defineField({
      name: 'listSpacing',
      title: 'Bullet list',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(GATED_CONTENT_LIST_SPACING),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: GATED_CONTENT_DEFAULTS.listSpacing,
    }),
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      group: 'layout',
      description: 'The dark backgrounds turn the text white. Choose an eyebrow colour that suits.',
      options: {list: toSanityList(GATED_CONTENT_BACKGROUNDS), layout: 'radio'},
      initialValue: GATED_CONTENT_DEFAULTS.background,
      hidden: isNotStacked,
    }),
    defineField({
      name: 'align',
      title: 'Text alignment',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(GATED_CONTENT_ALIGNMENTS),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: GATED_CONTENT_DEFAULTS.align,
      hidden: isNotStacked,
    }),
    defineField({
      name: 'spaceAbove',
      title: 'Space above',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(GATED_CONTENT_SPACE_ABOVE),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: GATED_CONTENT_DEFAULTS.spaceAbove,
      hidden: isNotStacked,
    }),
    defineField({
      name: 'spaceBelow',
      title: 'Space below',
      type: 'string',
      group: 'layout',
      options: {
        list: toSanityList(GATED_CONTENT_SPACE_BELOW),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: GATED_CONTENT_DEFAULTS.spaceBelow,
      hidden: isNotStacked,
    }),
    anchorIdField('layout'),
  ],
  preview: {
    select: {title: 'heading', eyebrow: 'eyebrow', media: 'image'},
    prepare: ({title, eyebrow, media}) => ({
      title: title || 'Gated Content',
      subtitle: ['Report form', eyebrow].filter(Boolean).join(' · '),
      media: media || DocumentPdfIcon,
    }),
  },
})
