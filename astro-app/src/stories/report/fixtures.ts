import type { PortableTextBlock } from '@portabletext/types';
import type { AfterSubmit, GatedContentProps } from '@components/gatedContent/variants';
import type { ReportHeroProps } from '@components/reportHero/variants';
import { storyImage, storyParagraph } from '../standaloneTwoColumn/fixtures';

export const storyForm = { name: 'Report form', portalId: '3375779', formId: 'story', region: 'na1' };

export const storyMessage: AfterSubmit = {
  action: 'message',
  message: 'Thank you. We hope you enjoy the eBook!',
  linkIntro: 'Access the eBook',
  linkLabel: 'here',
  linkUrl: 'https://example.com/ebook.pdf',
};

export function storyList(...texts: string[]): PortableTextBlock[] {
  return storyParagraph(...texts).map((block, index) => ({
    ...block,
    _key: `li${index}`,
    listItem: 'bullet',
    level: 1,
  }));
}

export const reportBody: PortableTextBlock[] = [
  ...storyParagraph('In your copy, you’ll uncover:'),
  ...storyList(
    'What guests value most when choosing a water park',
    'The biggest frustrations keeping visitors from having a perfect day',
    'How private cabanas and lodging upgrades extend guest spend',
  ),
];

export const splitProps: GatedContentProps = {
  _key: 'split',
  layout: 'split',
  eyebrow: 'WATER PARK TRENDS REPORT',
  eyebrowColor: 'red',
  h1: 'eyebrow',
  heading: 'Discover what drives families and thrill-seekers to splash into your park',
  body: reportBody,
  image: storyImage,
  form: storyForm,
  afterSubmit: { action: 'url', url: 'https://example.com/report.pdf' },
  submitColor: 'red',
};

export const stackedProps: GatedContentProps = {
  _key: 'stacked',
  layout: 'stacked',
  background: 'white',
  align: 'center',
  eyebrow: 'FIND OUT WHAT YOUR GUESTS REALLY THINK',
  eyebrowColor: 'purple',
  heading: 'Unlock the full range of insights',
  body: storyParagraph('Enter your details below and we’ll email you a copy of the report.'),
  form: storyForm,
  submitColor: 'purple',
};

export const reportHeroProps: ReportHeroProps = {
  _key: 'hero',
  background: 'navyGradient',
  eyebrow: 'DATA, TRENDS, AND STRATEGIES',
  eyebrowColor: 'red',
  heading: '2025 Attractions Industry Benchmark Report',
  headingSize: 'large',
  h1: 'eyebrow',
  body: storyParagraph('Inside, you’ll find key booking and spending trends, and strategies to help you stay ahead.'),
  button: { label: 'Get your copy', style: 'red', action: 'link', href: '#form' },
};
