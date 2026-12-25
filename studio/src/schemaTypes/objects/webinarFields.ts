import {defineField, type FieldDefinition, type ImageRule} from 'sanity'
import {
  FORM_BUTTON_ACTIONS,
  FORM_BUTTON_STYLES,
  WEBINAR_DEFAULTS,
  toSanityList,
} from '../../../../astro-app/src/components/webinar/options'

const HREF_PATTERN = /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i

/** Image with alt text. Alt is asked for as soon as an image is set. */
export function imageWithAltField(options: {
  name: string
  title: string
  description?: string
  group?: string
  hidden?: (context: {parent?: {design?: string}}) => boolean
}) {
  const {hidden} = options
  const altError = (image: {asset?: unknown; alt?: string} | undefined) =>
    image?.asset && !image.alt?.trim() ? 'Add alt text for this image' : undefined

  return defineField({
    ...options,
    type: 'image',
    options: {hotspot: true},
    // A field that can be hidden is checked here, where that is known: a hidden image must not block publishing.
    ...(hidden && {
      validation: (Rule: ImageRule) =>
        Rule.custom((value, context) => {
          if (hidden({parent: context.parent as {design?: string} | undefined})) return true
          const message = altError(value)
          return message ? {message, path: ['alt']} : true
        }),
    }),
    fields: [
      defineField({
        name: 'alt',
        title: 'Alt text',
        type: 'string',
        description: 'Describe the image for people who cannot see it.',
        validation: (Rule) =>
          Rule.custom((_alt, context) =>
            hidden ? true : (altError(context.parent as {asset?: unknown; alt?: string} | undefined) ?? true),
          ),
      }),
    ],
  })
}

/** Page to open once a form is sent. */
export function redirectToField(description: string) {
  return defineField({
    name: 'redirectTo',
    title: 'Page after the form is sent',
    type: 'string',
    description,
    validation: (Rule) =>
      Rule.custom((value) =>
        !value || /^\/(?![/\\])/.test(value) ? true : 'Start with "/", e.g. "/party-parent"',
      ),
  })
}

/**
 * A button that opens a HubSpot form in a popup, or a link. The report hero
 * passes its own colours and "after the form is sent" field, which takes the
 * place of the redirect page and the video.
 */
export function formButtonField({
  group,
  styles = FORM_BUTTON_STYLES,
  afterSubmit,
}: {
  group?: string
  styles?: readonly {title: string; value: string}[]
  afterSubmit?: FieldDefinition
} = {}) {
  return defineField({
    name: 'button',
    title: 'Button',
    type: 'object',
    group,
    options: {collapsible: true, collapsed: false},
    fields: [
      defineField({
        name: 'label',
        title: 'Label',
        type: 'string',
        description: 'Leave empty for no button.',
      }),
      defineField({
        name: 'style',
        title: 'Colour',
        type: 'string',
        options: {
          list: toSanityList(styles),
          layout: 'radio',
          direction: 'horizontal',
        },
        initialValue: WEBINAR_DEFAULTS.buttonStyle,
      }),
      defineField({
        name: 'action',
        title: 'What it does',
        type: 'string',
        options: {list: toSanityList(FORM_BUTTON_ACTIONS), layout: 'radio'},
        initialValue: WEBINAR_DEFAULTS.buttonAction,
      }),
      defineField({
        name: 'href',
        title: 'Link',
        type: 'string',
        description: 'A page ("/party-parent"), a URL, or "#" and the anchor ID of a Form Section.',
        hidden: ({parent}) => parent?.action !== 'link',
        validation: (Rule) =>
          Rule.custom((value, context) => {
            const parent = context.parent as {label?: string; action?: string} | undefined
            if (!parent?.label || parent.action !== 'link') return true
            if (!value) return 'Add a link'
            return HREF_PATTERN.test(value) ? true : 'Start with "/", "#" or "https://"'
          }),
      }),
      defineField({
        name: 'form',
        title: 'HubSpot form',
        type: 'reference',
        to: [{type: 'hubspotForm'}],
        description:
          'Opens in a popup. The form only shows on the live site; local, staging and preview sites show a placeholder.',
        hidden: ({parent}) => parent?.action === 'link',
        validation: (Rule) =>
          Rule.custom((value, context) => {
            const parent = context.parent as {label?: string; action?: string} | undefined
            return parent?.label && parent.action !== 'link' && !value ? 'Choose a form' : true
          }),
      }),
      ...(afterSubmit
        ? [afterSubmit]
        : [
            {
              ...redirectToField(
                'e.g. "/party-parent". Empty: the message set in HubSpot shows. Not used when a video is set below.',
              ),
              hidden: ({parent}: {parent?: {action?: string}}) => parent?.action === 'link',
            },
            defineField({
              name: 'videoId',
              title: 'Video after the form is sent',
              type: 'string',
              description:
                'Optional Wistia video ID, e.g. "exx4m2hvh4". Plays in a popup on the same page.',
              hidden: ({parent}) => parent?.action === 'link',
              validation: (Rule) => Rule.regex(/^[a-z0-9]+$/i, {name: 'Wistia video ID'}),
            }),
          ]),
    ],
  })
}
