import type { CtaBandProps } from '@components/ctaBand/variants';

/** Live roller.software/get-started closing section (S6). */
export const getStartedCtaBandProps: CtaBandProps = {
  _key: 'getStartedCtaBand',
  theme: 'softBlue',
  heading: 'Run your business all from one platform',
  text: 'Purpose-built for growing attractions businesses, ROLLER is a cloud-based solution that replaces multiple tools needed to operate effectively and deliver better guest experiences.',
  button: {
    label: 'Get started now',
    href: '#book-a-demo',
  },
};

const picture = (background: string, width: number, height: number) => ({
  asset: {
    url: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="${background}"/><circle cx="50%" cy="50%" r="80" fill="#fff" opacity=".4"/></svg>`)}`,
    metadata: { dimensions: { width, height } },
  },
  alt: '',
});

/** Live /blog/industries/trampoline-parks: picture on the right, two buttons. */
export const guideCtaBandProps: CtaBandProps = {
  _key: 'guideCtaBand',
  theme: 'darkBlue',
  heading: 'Ready to explore how ROLLER can help your trampoline park?',
  button: { label: 'ROLLER for trampoline parks', href: '/industries/trampoline-parks-software' },
  secondButton: { label: 'See all features', href: '/features' },
  image: picture('#3A80F8', 1440, 640),
};

/** Live /blog/industries/roller-skating-rinks: picture on the left, eyebrow. */
export const reportCtaBandProps: CtaBandProps = {
  _key: 'reportCtaBand',
  theme: 'darkBlue',
  eyebrow: 'Data, trends, and strategies',
  heading: '2026 Attractions Industries Benchmark Report',
  button: { label: 'Get your free copy', href: '/2026-benchmark-report' },
  image: picture('#FF290C', 1440, 640),
  phoneImage: picture('#0960F6', 780, 646),
  imageSide: 'left',
};
