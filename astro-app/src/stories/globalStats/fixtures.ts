import type { GlobalStatsIcon, GlobalStatsLocale } from '../../sanity/types';

export const englishGlobalStats: GlobalStatsLocale = {
  eyebrow: 'All-in-one venue management software',
  heading: 'We support your business every step of the way',
  text: "Whether you manage one venue or 100, you need a solution built to help you succeed. That's where ROLLER comes in.",
  stats: [
    { value: '300', label: 'employees' },
    { value: '3,000', label: 'venues' },
    { value: '24/7', label: 'global support' },
    { value: '8M', label: 'bookings per month' },
    { value: '165M', label: 'guest visits annually' },
    { value: '+4 mds €', label: 'annual transactions' },
  ],
};

export const germanGlobalStats: GlobalStatsLocale = {
  eyebrow: 'All-in-one-Managementsoftware für Freizeitattraktionen',
  heading: 'Wir unterstützen Ihr Unternehmen bei jedem Schritt',
  text: 'Ganz gleich, ob Sie einen oder 100 Standorte betreiben: Sie brauchen eine Lösung, die Ihren Erfolg unterstützt. Genau dabei hilft ROLLER.',
  stats: [
    { value: '300', label: 'Mitarbeitende' },
    { value: '3,000', label: 'Standorte' },
    { value: '24/7', label: 'weltweiter Support' },
    { value: '8 Mio.', label: 'Buchungen pro Monat' },
    { value: '165 Mio.', label: 'Gästebesuche pro Jahr' },
    { value: '+4 Mrd. EUR', label: 'jährlich abgewickeltes Transaktionsvolumen' },
  ],
};

export const frenchGlobalStats: GlobalStatsLocale = {
  eyebrow: 'Logiciel de gestion de site tout-en-un',
  heading: 'Nous accompagnons votre entreprise à chaque étape',
  text: 'Que vous gériez un site ou 100, il vous faut une solution conçue pour vous aider à réussir. C’est là qu’intervient ROLLER.',
  stats: [
    { value: '300', label: 'employés' },
    { value: '3,000', label: 'sites' },
    { value: '24/7', label: 'support mondial' },
    { value: '8M', label: 'réservations par mois' },
    { value: '165M', label: 'visites de visiteurs chaque année' },
    { value: '+4 mds €', label: 'de transactions annuelles' },
  ],
};

/**
 * Live roller.software homepage, English (December 2026): the copy written to
 * the `drafts.globalStats` document. Differs from the seed above (heading,
 * text, 3,500+ customers, $5B).
 */
export const homepageLiveGlobalStats: GlobalStatsLocale = {
  eyebrow: 'All-in-one venue management software',
  heading: 'Supporting your business every step of the way',
  text: 'Whether you manage one venue or 100, you need a solution built to help you succeed. At ROLLER, we help operators do just that.',
  stats: [
    { value: '300', label: 'team members' },
    { value: '3,500+', label: 'customers' },
    { value: '24/7', label: 'global support' },
    { value: '8M', label: 'bookings per month' },
    { value: '165M', label: 'guest served annually' },
    { value: '$5B', label: 'transactions processed annually' },
  ],
};

/*
 * Stat icons as the GROQ projection returns them: the six SVGs from the live
 * homepage module, uploaded to the dataset and set on drafts.globalStats
 * (English). Served from the Sanity CDN. Only the card design shows them.
 */
const icon = (id: string, size: number): GlobalStatsIcon => ({
  asset: {
    _id: id,
    url: `https://cdn.sanity.io/images/rh0t6x75/production/${id.replace(/^image-/, '').replace(/-svg$/, '.svg')}`,
    extension: 'svg',
    metadata: { dimensions: { width: size, height: size } },
  },
});

export const globalStatsIcons = {
  teamMembers: icon('image-2053928f6302b8c6c08ac12fef8a739b2d2588d9-48x48-svg', 48),
  customers: icon('image-a294756e97b8734d0c2ae31a96dc506803e554f4-48x48-svg', 48),
  globalSupport: icon('image-4c608d1abf4e77e0f3ae056b3f162894b5dcbf55-48x48-svg', 48),
  bookings: icon('image-2ad10d0adfddbed2bfa0c0a46ac069c63e6e90bd-48x48-svg', 48),
  guests: icon('image-a9c823da7cf0dd1b9100dc25559933a200c159e2-48x48-svg', 48),
  transactions: icon('image-d60f4ec86d1c916cbf98888adb4978bf5d4d7c99-49x49-svg', 49),
} satisfies Record<string, GlobalStatsIcon>;

const iconOrder = [
  globalStatsIcons.teamMembers,
  globalStatsIcons.customers,
  globalStatsIcons.globalSupport,
  globalStatsIcons.bookings,
  globalStatsIcons.guests,
  globalStatsIcons.transactions,
];

/** Same copy as homepageLiveGlobalStats, plus the icons: the content of drafts.globalStats. */
export const homepageLiveGlobalStatsWithIcons: GlobalStatsLocale = {
  ...homepageLiveGlobalStats,
  stats: (homepageLiveGlobalStats.stats ?? []).map((stat, index) => ({ ...stat, icon: iconOrder[index] })),
};
