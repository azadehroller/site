import type { Meta, StoryObj } from 'astrobook';
import TestimonialCarouselBlock from '@components/TestimonialCarouselBlock.astro';
import {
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
