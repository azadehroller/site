import type { Meta, StoryObj } from 'astrobook';
import TestimonialCarouselBlock from '@components/TestimonialCarouselBlock.astro';
import {
  fecStoriesCarousel,
  fecStoriesProps,
  getStartedTestimonialCarousel,
  getStartedTestimonialCarouselProps,
} from './testimonialCarousel/fixtures';

const meta: Meta<typeof TestimonialCarouselBlock> = {
  title: 'Testimonial Carousel Block',
  component: TestimonialCarouselBlock,
};

export default meta;
type Story = StoryObj<typeof TestimonialCarouselBlock>;

/**
 * Live Get Started section: eyebrow and five linked cards on the blue
 * gradient, scrolling on a loop. With reduced motion the row scrolls sideways
 * instead (turn on "Reduce motion" in the OS to check).
 */
export const GetStartedTestimonials: Story = {
  args: getStartedTestimonialCarouselProps,
};

/** Card without a link: a plain box, no arrow icon. No eyebrow. */
export const WithoutLinkOrEyebrow: Story = {
  args: {
    ...getStartedTestimonialCarouselProps,
    _key: 'withoutLinkOrEyebrow',
    reference: {
      ...getStartedTestimonialCarousel,
      eyebrow: undefined,
      testimonials: getStartedTestimonialCarousel.testimonials?.map((item) => ({
        ...item,
        link: undefined,
      })),
    },
  },
};

/** German-length copy: longer quote and role wrap inside the fixed card width. */
export const LongCopy: Story = {
  args: {
    ...getStartedTestimonialCarouselProps,
    _key: 'longCopy',
    reference: {
      ...getStartedTestimonialCarousel,
      eyebrow: 'VERTRAUENSWÜRDIGER PARTNER FÜR FREIZEITEINRICHTUNGEN AUF DER GANZEN WELT',
      testimonials: getStartedTestimonialCarousel.testimonials?.slice(0, 2).map((item) => ({
        ...item,
        content:
          'Mit ROLLER läuft unser Betrieb deutlich reibungsloser. Alles ist einfacher, übersichtlicher und benutzerfreundlicher geworden, sowohl für unsere Gäste als auch für das gesamte Team vor Ort.',
        position: 'Geschäftsführerin und Leiterin der Gästebetreuung, Freizeitzentrum Musterstadt',
      })),
    },
  },
};

/**
 * "Customer stories" design (live /industries/family-entertainment-centers):
 * H2, blue cards and a white closing card. Below 1440px the row scrolls
 * sideways and the previous / next buttons show.
 */
export const CustomerStories: Story = {
  args: fecStoriesProps,
};

/** Two stories, one without a logo or link, no closing card: from 768px everything fits and the buttons hide. */
export const CustomerStoriesMinimal: Story = {
  args: {
    ...fecStoriesProps,
    _key: 'fecStoriesMinimal',
    closingCard: null,
    reference: {
      ...fecStoriesCarousel,
      testimonials: fecStoriesCarousel.testimonials
        ?.slice(0, 2)
        .map((item, index) =>
          index === 1
            ? { ...item, logo: undefined, link: undefined }
            : { ...item, link: { ...item.link, openInNewTab: true } },
        ),
    },
  },
};

/** Live /professional-services: quotes on navy with some words in bold, and a next button. */
export const QuotesOnNavy: Story = {
  args: {
    ...fecStoriesProps,
    _key: 'quotesOnNavy',
    design: 'quotes',
    closingCard: null,
    reference: {
      ...fecStoriesCarousel,
      testimonials: fecStoriesCarousel.testimonials?.map((item) => ({
        ...item,
        boldText: item.content?.split(' ').slice(0, 5).join(' '),
      })),
    },
  },
};
