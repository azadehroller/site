import type { CardsCarouselCard, CardsCarouselProps } from '@components/cardsCarousel/variants';

/*
 * Live roller.software homepage section "What brings you to ROLLER today?".
 * Copy, link labels and order are taken from the live page; images are local
 * placeholders (the Sanity draft uses the real photos).
 */

const placeholder = (alt: string) => ({
  asset: { url: '/images/placeholder.webp' },
  alt,
});

export const homepageCards: CardsCarouselCard[] = [
  {
    _key: 'cardVenues',
    image: placeholder('Smiling staff member in an apron using a point-of-sale screen at a venue front counter'),
    title: 'I want to see how venues like mine use ROLLER',
    text: 'See how venues like yours use ROLLER to streamline operations, save time, and deliver better guest experiences.',
    linkLabel: 'Learn more',
    link: { href: 'https://www.roller.software/industries' },
  },
  {
    _key: 'cardFeatures',
    image: placeholder('Staff member laughing with a parent and child as they check in at a venue front desk'),
    title: 'I want to explore features built for attractions',
    text: 'Explore how ROLLER brings bookings, POS, memberships, reporting, and more together in one powerful platform.',
    linkLabel: 'Learn more',
    link: { href: 'https://www.roller.software/features' },
  },
  {
    _key: 'cardPricing',
    image: placeholder('Hand tapping an order on a point-of-sale touchscreen'),
    title: 'I want to compare plans and pricing',
    text: 'See how our plans are designed to deliver value at every stage, helping you increase revenue while keeping operations simple.',
    linkLabel: 'Learn more',
    link: { href: 'https://www.roller.software/pricing' },
  },
];

export const homepageCardsCarouselProps: CardsCarouselProps = {
  _key: 'homeCardsCarousel',
  theme: 'dark',
  background: 'navy',
  textColor: 'white',
  paddingTop: 'default',
  paddingBottom: 'default',
  heading: { text: 'What brings you to ROLLER today?', level: 'h2' },
  cards: homepageCards,
};

export const lightCardsCarouselProps: CardsCarouselProps = {
  ...homepageCardsCarouselProps,
  _key: 'lightCardsCarousel',
  theme: 'light',
  background: 'lightBlue',
  textColor: 'navy',
  eyebrow: { text: 'Get started', color: 'red' },
};

/** Stress test: longer copy, as translated (German) text tends to run. */
export const longCopyCards: CardsCarouselCard[] = homepageCards.map((card, index) => ({
  ...card,
  _key: `long${index}`,
  title: `${card.title} – und noch viel mehr für Ihren Freizeitpark`,
  text: `${card.text} Erfahren Sie außerdem, wie Betreiber weltweit Zeit sparen.`,
  linkLabel: 'Mehr erfahren',
}));
