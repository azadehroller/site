import type { TestimonialCarousel, TestimonialCarouselReference } from '@utils/sanity';

/*
 * Live roller.software/get-started testimonial carousel (December 2026). Copy,
 * order and links are verbatim from the live page (curly apostrophes in cards
 * 2 to 4, straight ones in card 5, and live's typos "Jospher" and "automated
 * so and not to worry"). Logos are the Sanity assets the global
 * testimonialCarousel document uses (Sanity CDN), copies of the live PNGs.
 * Alt text is the company name (descriptive alts, decision Q11).
 */

const cdn = 'https://cdn.sanity.io/images/rh0t6x75/production';

/** The global carousel document as the page query returns it. */
export const getStartedTestimonialCarousel: TestimonialCarousel = {
  _type: 'testimonialCarousel',
  _id: 'testimonialCarousel',
  eyebrow: 'TRUSTED PARTNER FOR ATTRACTION VENUES AROUND THE WORLD',
  testimonials: [
    {
      _key: 'testimonial-1',
      content:
        'When running a huge business, you want something that is automated so and not to worry about the small details. ROLLER reduces around 40% of the burden of managing party bookings.',
      author: 'Jospher Nadar',
      position: 'IT Operations Specialist, Chipmunks Playland and Café',
      logo: {
        asset: { url: `${cdn}/deed75e21069a0b7f7e80d737504ba9a581a89ac-384x208.png` },
        alt: 'Chipmunks Playland and Café',
      },
      link: { href: 'https://www.roller.software/blog/chipmunks-soars-to-great-heights-with-roller' },
    },
    {
      _key: 'testimonial-2',
      content:
        'ROLLER has helped us run a smoother operation. It’s made things easier, more streamlined, and more user-friendly, both for the guest and the team',
      author: 'Jen Rice',
      position: 'General Manager, Empire Recreation Management',
      logo: {
        asset: { url: `${cdn}/957121c72a62a948d9118412002b737932cf20c9-384x208.png` },
        alt: 'WhoaZone',
      },
      link: { href: 'https://www.roller.software/blog/case-study-whoazone' },
    },
    {
      _key: 'testimonial-3',
      content:
        'I’m saving 100 hours per week with ROLLER. ROLLER is very simple, straightforward, and easy to use. No one else in the market provides all the facilities that ROLLER does.',
      author: 'Anson Li',
      position: 'Founder and Owner, Jago Town',
      logo: {
        asset: { url: `${cdn}/ca03e4484bee775d9ec4ab6f7319b949a079582d-384x208.png` },
        alt: 'Jago Town',
      },
      link: { href: 'https://www.roller.software/blog/case-study-jago-town' },
    },
    {
      _key: 'testimonial-4',
      content:
        'Booking birthday parties online with ROLLER is a seamless process. There’s no reason for us to walk through it on the phone; the guest can do it all online in their own time.',
      author: 'Brian Link',
      position: 'Co-Founder & Managing Partner',
      logo: {
        asset: { url: `${cdn}/f6940fed6ebb97fdc4640460e511eb8a67327687-384x208.png` },
        alt: 'AMP UP Action Park',
      },
      link: { href: 'https://www.roller.software/blog/case-study-amp-up-action-park' },
    },
    {
      _key: 'testimonial-5',
      content:
        "Switching to ROLLER is 100% the best thing we've done for our business. It's a no-brainer - there's nothing else on the market like ROLLER.",
      author: 'Ross Anderson',
      position: 'Managing Director, Innoflate & Pinz Bowling Group',
      logo: {
        asset: { url: `${cdn}/473fcdae34fb1c1878471f6e2f89deb0af0d79c1-384x208.png` },
        alt: 'Innoflate & Pinz Bowling Group',
      },
      link: { href: 'https://www.roller.software/blog/case-study-pinz' },
    },
  ],
};

/** TestimonialCarouselBlock props: the page section and its resolved global. */
export const getStartedTestimonialCarouselProps: Pick<TestimonialCarouselReference, '_key' | 'reference'> = {
  _key: 'getStartedTestimonials',
  reference: getStartedTestimonialCarousel,
};

/** Live /industries/family-entertainment-centers "Recent customer stories": the second carousel document. */
export const fecStoriesCarousel: TestimonialCarousel = {
  _type: 'testimonialCarousel',
  _id: 'testimonialCarousel-fec-guides',
  testimonials: [
    {
      _key: "i7Story1",
      content: "“Now what used to take hours takes five minutes to do.”",
      author: "DIG World",
      logo: { asset: { url: `${cdn}/33ab6a3696cc491f3752afe960a74c02952640d6-80x44.svg` }, alt: "DIG World" },
      link: { href: "https://www.roller.software/blog/dig-world-increased-operations-efficiency-roller" },
    },
    {
      _key: "i7Story2",
      content: "“It’s quick and easy for me to access ROLLER systems from anywhere to make changes on the go. I can be on an airplane wifi and log in - it's just that simple.”",
      author: "Altitude",
      logo: { asset: { url: `${cdn}/bf5d95d620b30e9a7e83487a38cd8ae9a8dedac5-80x44.svg` }, alt: "Altitude" },
      link: { href: "https://www.roller.software/blog/proven-strategies-to-elevate-visitor-experience" },
    },
    {
      _key: "i7Story3",
      content: "“It’s five times faster than if we didn’t have a digital platform to work off.”",
      author: "Thrillz",
      logo: { asset: { url: `${cdn}/30f3288da3e92e59c2530441fea4addd136a19ab-480x164.png` }, alt: "Thrillz" },
      link: { href: "https://www.roller.software/blog/thrillz" },
    },
  ],
};

export const fecStoriesProps: TestimonialCarouselReference = {
  _type: 'testimonialCarouselReference',
  _key: 'fecStories',
  design: 'stories',
  heading: 'Recent customer stories',
  reference: fecStoriesCarousel,
  closingCard: {
    text: 'Discover how businesses like yours are thriving.',
    linkLabel: 'Visit our blog to get inspired!',
    href: '/blog/tag/trampoline-parks',
    openInNewTab: true,
    noFollow: true,
  },
};
