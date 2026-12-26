import {defineField} from 'sanity'
import {
  AFTER_SUBMIT_ACTIONS,
  GATED_CONTENT_DEFAULTS,
  REPORT_EYEBROW_COLORS,
  REPORT_H1,
  toSanityList,
} from '../../../../astro-app/src/components/gatedContent/options'

/** Fields shared by the report page blocks (Gated Content, Report Hero). */

/** https://… or a path on this site, already encoded (no spaces). */
const FILE_URL_PATTERN = /^(https:\/\/\S+|\/(?![/\\])\S*)$/

type AfterSubmitValue = {
  action?: string
  file?: {asset?: {_ref?: string}}
  url?: string
  message?: string
  linkUrl?: string
  linkLabel?: string
}

const isAction =
  (action: string) =>
  ({parent}: {parent?: AfterSubmitValue}) =>
    parent?.action === action
const FILE_URL_HELP =
  'Use https://… or a path starting with /. Write a space as %20 and a question mark in a file name as %3F.'

/** Problems with the fields of the chosen action; the fields of the other actions are hidden. */
function afterSubmitErrors(value: AfterSubmitValue | undefined): {message: string; path: string[]}[] {
  const errors: {message: string; path: string[]}[] = []
  const hasFile = Boolean(value?.file?.asset)
  if (value?.action === 'url' && !hasFile) {
    if (!value.url) errors.push({message: 'Upload a PDF or add a link', path: ['url']})
    else if (!FILE_URL_PATTERN.test(value.url)) errors.push({message: FILE_URL_HELP, path: ['url']})
  }
  if (value?.action === 'message') {
    if (!value.message?.trim()) errors.push({message: 'Add a message', path: ['message']})
    if ((hasFile || value.linkUrl) && !value.linkLabel) errors.push({message: 'Add the link text', path: ['linkLabel']})
    if (value.linkUrl && !FILE_URL_PATTERN.test(value.linkUrl)) errors.push({message: FILE_URL_HELP, path: ['linkUrl']})
  }
  return errors
}

/** What happens once the form is sent: HubSpot decides, open a file, or show a message with a link. */
export function afterSubmitField({
  group,
  hidden,
}: {
  group?: string
  hidden?: (context: {parent?: {action?: string}}) => boolean
} = {}) {
  return defineField({
    name: 'afterSubmit',
    title: 'After the form is sent',
    type: 'object',
    group,
    hidden,
    options: {collapsible: true, collapsed: false},
    // On the object, not its fields: only here is it known whether the whole field is hidden.
    validation: (Rule) =>
      Rule.custom((value, context) => {
        if (hidden?.({parent: context.parent as {action?: string} | undefined})) return true
        const errors = afterSubmitErrors(value as AfterSubmitValue | undefined)
        return errors.length > 0 ? errors : true
      }),
    fields: [
      defineField({
        name: 'action',
        title: 'What happens',
        type: 'string',
        options: {list: toSanityList(AFTER_SUBMIT_ACTIONS), layout: 'radio'},
        initialValue: GATED_CONTENT_DEFAULTS.afterSubmit,
      }),
      defineField({
        name: 'file',
        title: 'PDF',
        type: 'file',
        options: {accept: 'application/pdf'},
        description: 'Opened, or linked in the message, once the form is sent. Leave empty to use a link instead.',
        hidden: (context) => !isAction('url')(context) && !isAction('message')(context),
      }),
      defineField({
        name: 'url',
        title: 'Link to open',
        type: 'string',
        description: 'Only used without a PDF. A full URL, or a page on this site ("/thank-you").',
        hidden: (context) => !isAction('url')(context),
      }),
      defineField({
        name: 'message',
        title: 'Message',
        type: 'text',
        rows: 4,
        description: 'Takes the place of the form.',
        hidden: (context) => !isAction('message')(context),
      }),
      defineField({
        name: 'linkIntro',
        title: 'Words before the link',
        type: 'string',
        description: 'e.g. "Access the eBook". Shown on a new line, followed by the link.',
        hidden: (context) => !isAction('message')(context),
      }),
      defineField({
        name: 'linkLabel',
        title: 'Link text',
        type: 'string',
        hidden: (context) => !isAction('message')(context),
      }),
      defineField({
        name: 'linkUrl',
        title: 'Link',
        type: 'string',
        description: 'Only used without a PDF. A full URL, or a page on this site.',
        hidden: (context) => !isAction('message')(context),
      }),
    ],
  })
}

export function reportEyebrowColorField(group = 'layout') {
  return defineField({
    name: 'eyebrowColor',
    title: 'Eyebrow colour',
    type: 'string',
    group,
    options: {list: toSanityList(REPORT_EYEBROW_COLORS), layout: 'dropdown'},
    initialValue: GATED_CONTENT_DEFAULTS.eyebrowColor,
  })
}

export function reportH1Field({initialValue}: {initialValue: (typeof REPORT_H1)[number]['value']}) {
  return defineField({
    name: 'h1',
    title: 'Main heading of the page (H1)',
    type: 'string',
    group: 'layout',
    description: 'Every page needs exactly one H1. Live uses the eyebrow on several report pages.',
    options: {list: toSanityList(REPORT_H1), layout: 'radio'},
    initialValue,
  })
}
