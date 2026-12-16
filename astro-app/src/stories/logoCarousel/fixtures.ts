import type { LogoCarouselLogo, LogoCarouselLogoSet, LogoCarouselProps } from '@components/logoCarousel/variants';

/*
 * The global Logo Set document `logoSetGlobalDark` (Globals → Logo Set, dark
 * background) as the GROQ projection returns it: same logos, order, alt text
 * and Sanity image assets as the dataset (images load from the Sanity CDN).
 * See the hand-off notes for how these lists differ from the live site.
 */

const logo = (key: string, alt: string, id: string, width: number, height: number): LogoCarouselLogo => ({
  _key: key,
  alt,
  image: {
    asset: {
      _id: id,
      url: `https://cdn.sanity.io/images/rh0t6x75/production/${id.replace(/^image-/, '').replace(/-(png|jpg|webp|svg)$/, '.$1')}`,
      metadata: { dimensions: { width, height } },
    },
  },
});

export const globalLogoSet: LogoCarouselLogoSet = {
  _id: 'logoSetGlobalDark',
  _type: 'logoSetGlobal',
  title: 'Trusted by over 3,000 venues worldwide',
  logos: {
    amer: [
      logo('dd160a2d62ed', 'Altitude', 'image-b3ba774412aaefb162672b97b98646dd5a11ac41-384x208-png', 384, 208),
      logo('1a311eaf1409', 'American Dream', 'image-5cad199cdc12de839df52dffebbeef6d9e83197f-384x208-png', 384, 208),
      logo('5ed3eddf1e00', 'Elevate Trampoline Park', 'image-97e58454ac41fdcc4e80a6a09fe73ac41a4a564d-192x104-png', 192, 104),
      logo('5f00380bae6e', 'Lost Island', 'image-e9675701335c5da764a8856851740c1ffdd93e85-384x208-png', 384, 208),
      logo('1af5ad156c6c', 'Sky Zone', 'image-92a315642fe118c897453e9a391d39521c82e98d-192x104-png', 192, 104),
      logo('3645cb5bf712', 'Metro Lagoons', 'image-f5aeb71c4631a6c82bdc6e94df10c4e82cb91e88-192x104-png', 192, 104),
    ],
    apac: [
      logo('cd4e17d3b4c2', 'Adventure Park', 'image-8f46891deea9bdcdabdaa992f20b8f15f7cbb5d1-192x104-png', 192, 104),
      logo('6f1996aa7b14', 'Chipmunks Playland & Cafe', 'image-e347228c695a99119e5b7fc1412a1139378b0e9e-384x208-png', 384, 208),
      logo('b7fb6d257df7', 'Entertainment Park', 'image-59775d779f6f239816842ffba95edb05f68f3f3b-384x208-png', 384, 208),
      logo('ebdb6e45419b', 'Flip Out', 'image-a83af8eddb840e87fdfe89b43a7258efade53298-194x106-png', 194, 106),
      logo('37325dd3ddba', 'Skyline', 'image-9cd8c7fb6b87544e33fe741bf275a42f0ad4d123-192x104-png', 192, 104),
      logo('dfef96c9e4d0', 'GC Wake and Aqua Park', 'image-2f3d460dee94987aef71eb00ac71a70ea3e2256f-384x208-png', 384, 208),
    ],
    emea: [
      logo('6cbb0ce4d501', 'Bounce Valley', 'image-25816b299798ba33c0714ae65757402b207635b9-194x106-png', 194, 106),
      logo('58797ca4d5d1', 'Jump-in', 'image-b7820e9635296f22054b9e179b67c8d8462b439c-384x208-png', 384, 208),
      logo('68ae85db780a', 'Jumpsquare', 'image-fa14c579cfc7a2298077d16a5509a7ba94ad4c32-384x208-png', 384, 208),
      logo('1a091fc9fa13', 'Monkey Town', 'image-d612a9064c3e3242690b8493c0602d300b873802-194x106-png', 194, 106),
      logo('25685822a7f4', 'Superfly', 'image-e1b3f52f42ed703fd54219e5116fdd5566b5f4a7-384x208-png', 384, 208),
      logo('3dadc5ba3237', 'Urban Planet', 'image-fc0fd73c7f82d9606dcd9adb4f6babf98bfcf592-384x208-png', 384, 208),
    ],
    uk: [
      logo('379a76f0c6ea', 'Flip Out', 'image-a83af8eddb840e87fdfe89b43a7258efade53298-194x106-png', 194, 106),
      logo('e23eda3c498b', 'Escape Hunt', 'image-04fe75b9ea5ff2a7dbd6ea1e86e428f024dd0154-192x104-png', 192, 104),
      logo('c83a4ef19f8a', 'Boom Battle Bar', 'image-aeed3d4dba88dc054da526a5b135da213758a5b7-192x104-png', 192, 104),
      logo('97d5c4d8633a', 'Ninja Warrior', 'image-8d236844fb43ce17bdded70c55cb9d8f4a98a2d1-384x208-png', 384, 208),
      logo('ebc4e0232c2e', 'Rush Trampoline Park', 'image-970b04a62b8e7d754179cbe2765fbcf18861bd80-192x104-png', 192, 104),
      logo('26b9a85aace0', 'Wonder World', 'image-27f1ade892f12c41832b693919d1271e3e6607d7-194x106-png', 194, 106),
    ],
  },
};

/** Live homepage logo wall: navy, left-aligned H2, sits under the hero. */
export const homepageLogoCarouselProps: LogoCarouselProps = {
  _key: 'homeLogoCarousel',
  theme: 'dark',
  background: 'navy',
  textColor: 'white',
  paddingTop: 'default',
  paddingBottom: 'none',
  alignment: 'left',
  region: 'auto',
  heading: { text: 'Trusted by over 3,500+ venues worldwide', level: 'h2' },
  logoSet: globalLogoSet,
};

export const lightLogoCarouselProps: LogoCarouselProps = {
  ...homepageLogoCarouselProps,
  _key: 'lightLogoCarousel',
  theme: 'light',
  background: 'white',
  textColor: 'navy',
  paddingBottom: 'default',
  // The fixture logos are white artwork (dark set): show them as silhouettes.
  logoColour: 'mono',
};
