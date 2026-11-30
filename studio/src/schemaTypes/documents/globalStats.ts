import {defineField, defineType} from 'sanity'

/**
 * Global Stats
 * One singleton, edited under Globals. English, German, and French each have
 * their own tab with the full section. Pages do not store this copy — they
 * only choose which language to show.
 */

interface GlobalStatsSeed {
  eyebrow: string
  heading: string
  text: string
  stats: {value: string; label: string}[]
}

const englishSeed: GlobalStatsSeed = {
  eyebrow: 'All-in-one venue management software',
  heading: 'We support your business every step of the way',
  text: "Whether you manage one venue or 100, you need a solution built to help you succeed. That's where ROLLER comes in.",
  stats: [
    {value: '300', label: 'employees'},
    {value: '3,000', label: 'venues'},
    {value: '24/7', label: 'global support'},
    {value: '8M', label: 'bookings per month'},
    {value: '165M', label: 'guest visits annually'},
    {value: '+4 mds €', label: 'annual transactions'},
  ],
}

const germanSeed: GlobalStatsSeed = {
  eyebrow: 'All-in-one-Managementsoftware für Freizeitattraktionen',
  heading: 'Wir unterstützen Ihr Unternehmen bei jedem Schritt',
  text: 'Ganz gleich, ob Sie einen oder 100 Standorte betreiben: Sie brauchen eine Lösung, die Ihren Erfolg unterstützt. Genau dabei hilft ROLLER.',
  stats: [
    {value: '300', label: 'Mitarbeitende'},
    {value: '3,000', label: 'Standorte'},
    {value: '24/7', label: 'weltweiter Support'},
    {value: '8 Mio.', label: 'Buchungen pro Monat'},
    {value: '165 Mio.', label: 'Gästebesuche pro Jahr'},
    {value: '+4 Mrd. EUR', label: 'jährlich abgewickeltes Transaktionsvolumen'},
  ],
}

const frenchSeed: GlobalStatsSeed = {
  eyebrow: 'Logiciel de gestion de site tout-en-un',
  heading: 'Nous accompagnons votre entreprise à chaque étape',
  text: 'Que vous gériez un site ou 100, il vous faut une solution conçue pour vous aider à réussir. C’est là qu’intervient ROLLER.',
  stats: [
    {value: '300', label: 'employés'},
    {value: '3,000', label: 'sites'},
    {value: '24/7', label: 'support mondial'},
    {value: '8M', label: 'réservations par mois'},
    {value: '165M', label: 'visites de visiteurs chaque année'},
    {value: '+4 mds €', label: 'de transactions annuelles'},
  ],
}

function statItem() {
  return {
    type: 'object' as const,
    title: 'Stat',
    fields: [
      defineField({
        name: 'value',
        title: 'Value',
        type: 'string',
        description: 'The figure, for example 300, 24/7, or 8M.',
        validation: (Rule) => Rule.required(),
      }),
      defineField({
        name: 'label',
        title: 'Label',
        type: 'string',
        description: 'The words under the figure.',
        validation: (Rule) => Rule.required(),
      }),
    ],
    preview: {
      select: {
        value: 'value',
        label: 'label',
      },
      prepare({value, label}: {value?: string; label?: string}) {
        return {
          title: [value, label].filter(Boolean).join(' ') || 'Stat',
        }
      },
    },
  }
}

function localeFields() {
  return [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      description: 'Small line above the heading. Shown in uppercase.',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Main heading.',
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 3,
      description: 'Short paragraph under the heading.',
    }),
    defineField({
      name: 'stats',
      title: 'Statistics',
      type: 'array',
      of: [statItem()],
      description: 'Up to 12 figures. Six is the usual layout: three across, then another three.',
      validation: (Rule) => Rule.max(12),
    }),
  ]
}

function localeField(name: 'english' | 'german' | 'french', title: string, group: string, seed: GlobalStatsSeed) {
  return defineField({
    name,
    title,
    type: 'object',
    group,
    options: {
      collapsible: true,
      collapsed: false,
    },
    initialValue: seed,
    fields: localeFields(),
  })
}

export const globalStats = defineType({
  name: 'globalStats',
  title: 'Global Stats',
  type: 'document',
  groups: [
    {name: 'en', title: 'English', default: true},
    {name: 'de', title: 'German'},
    {name: 'fr', title: 'French'},
  ],
  fields: [
    defineField({
      name: 'usageNote',
      title: 'How this is used',
      type: 'string',
      readOnly: true,
      initialValue:
        'Edit each language in its tab. On a page, add one Global Stats block and choose English, German, or French. Only that language is shown.',
    }),
    localeField('english', 'English', 'en', englishSeed),
    localeField('german', 'German', 'de', germanSeed),
    localeField('french', 'French', 'fr', frenchSeed),
  ],
  preview: {
    prepare() {
      return {
        title: 'Global Stats',
        subtitle: 'English, German, and French',
      }
    },
  },
})
