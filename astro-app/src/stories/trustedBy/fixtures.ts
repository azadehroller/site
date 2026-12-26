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

/** Live roller.software/fr/commencer: light quote with a photo, separate logos on phones. */
export const lightQuoteTrustedByProps: TrustedByProps = {
  _key: 'frCommencerTrustedBy',
  theme: 'light',
  background: 'whiteToLightBlue',
  paddingTop: 'default',
  paddingBottom: 'none',
  heading: 'Plébiscité par plus de 3 800 sites dans le monde',
  quoteStyle: 'light',
  quote: {
    quoteText:
      '« Personnellement, je pense que ROLLER est le meilleur logiciel du marché. Vous avez un produit très robuste, sécurisé, moderne, sans bugs. »',
    quoterName: 'Hugo Perpere',
    quoterPosition: 'Fondateur et PDG, NIKITO',
  },
  avatar: { asset: { url: 'https://www.roller.software/hubfs/Profile%20image%201.svg' }, alt: '' },
  image: customerLogoWall,
  phoneLogos: [
    { _key: 'logo0', asset: { url: 'https://www.roller.software/hubfs/Clip%20N%20Climb%20International%201.svg' }, alt: "Clip'n Climb" },
    { _key: 'logo1', asset: { url: 'https://www.roller.software/hubfs/NIKITO%20%20Explorer%20la%20galaxie%20des%20activit%C3%A9s%20immersives%201.svg' }, alt: "NIKITO" },
    { _key: 'logo2', asset: { url: 'https://www.roller.software/hubfs/Group%20633055.svg' }, alt: "Rush trampoline park" },
    { _key: 'logo3', asset: { url: 'https://www.roller.software/hubfs/Ebene%201.svg' }, alt: "Jump House" },
    { _key: 'logo4', asset: { url: 'https://www.roller.software/hubfs/Museum%20of%20Illusions.svg' }, alt: "Museum of Illusions" },
    { _key: 'logo5', asset: { url: 'https://www.roller.software/hubfs/logo-palomano%20(1)%201.svg' }, alt: "Palomano" },
    { _key: 'logo6', asset: { url: 'https://www.roller.software/hubfs/YouJump%201.svg' }, alt: "YouJump" },
    { _key: 'logo7', asset: { url: 'https://www.roller.software/hubfs/Group%20633058.svg' }, alt: "Boom Battle Bar" },
  ],
};
