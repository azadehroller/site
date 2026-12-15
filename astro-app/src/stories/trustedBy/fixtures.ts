import type { TrustedByProps } from '@components/trustedBy/variants';

/*
 * Live roller.software/get-started section "Trusted by over 3,500 venues
 * worldwide" (December 2026). Copy is verbatim from the live page (curly
 * quotation marks and the straight apostrophe in "We've" included). Images
 * are the same Sanity assets the getStartedPage draft uses (Sanity CDN),
 * copies of the live Urban-Planet@2x.png and Customer logo wall@2.png.
 */

export const urbanPlanetLogo = {
  asset: {
    _id: 'image-e10ff1647db88a83a2d7bedd9eb35689b9a5e6b9-384x208-png',
    url: 'https://cdn.sanity.io/images/rh0t6x75/production/e10ff1647db88a83a2d7bedd9eb35689b9a5e6b9-384x208.png',
    metadata: { dimensions: { width: 384, height: 208 } },
  },
  alt: 'Urban Planet Jump logo',
};

export const customerLogoWall = {
  asset: {
    _id: 'image-df0d947429eff54b3b5ce232a3bfcef917c51e22-2000x426-png',
    url: 'https://cdn.sanity.io/images/rh0t6x75/production/df0d947429eff54b3b5ce232a3bfcef917c51e22-2000x426.png',
    metadata: { dimensions: { width: 2000, height: 426 } },
  },
  alt: 'Logos of ROLLER customers',
};

export const getStartedTrustedByProps: TrustedByProps = {
  _key: 'getStartedTrustedBy',
  theme: 'light',
  background: 'lightBlue',
  paddingTop: 'default',
  paddingBottom: 'none',
  heading: 'Trusted by over 3,500 venues worldwide',
  quote: {
    quoteText:
      '“We no longer have to manually manage capacity from both POS and online bookings because everything is integrated and done automatically. We\'ve also drastically reduced the time it takes to verify a waiver, improving the overall guest experience.”',
    quoterName: 'Antonio Sañudo',
    quoterPosition: 'Head of Marketing, Urban Planet Jump',
    quoterLogo: urbanPlanetLogo,
  },
  image: customerLogoWall,
  hideImageOnPhones: true,
};
