import type { Meta, StoryObj } from 'astrobook';
import FaqBlock from '@components/FaqBlock.astro';
import { adventureParksFaqBlockProps, getStartedFaqBlockProps, paragraph, richAnswer } from './faqBlock/fixtures';

const meta: Meta<typeof FaqBlock> = {
  title: 'FAQ Block',
  component: FaqBlock,
};

export default meta;
type Story = StoryObj<typeof FaqBlock>;

/**
 * Live Get Started section: centred H2 and four questions, all closed, on
 * light blue. Native details/summary, no script: Tab to a question, press
 * Enter or Space to open it. Find-in-page also opens a closed answer.
 */
export const GetStartedFaq: Story = {
  args: getStartedFaqBlockProps,
};

/** "Open the first question" on: the first answer shows on load (minus icon). */
export const FirstQuestionOpen: Story = {
  args: {
    ...getStartedFaqBlockProps,
    _key: 'firstQuestionOpen',
    openFirst: true,
  },
};

/** Optional red eyebrow above the heading ("NEED SOME HELP?" on the feature pages). */
export const WithEyebrow: Story = {
  args: {
    ...getStartedFaqBlockProps,
    _key: 'withEyebrow',
    eyebrow: 'Need some help?',
  },
};

/** Dark theme on navy: white text, rules, icons and focus ring. */
export const DarkNavy: Story = {
  args: {
    ...getStartedFaqBlockProps,
    _key: 'darkNavy',
    theme: 'dark',
    background: 'navy',
    openFirst: true,
  },
};

/** Every allowed answer format: bold, italic, a link and a bullet list. */
export const RichAnswer: Story = {
  args: {
    ...getStartedFaqBlockProps,
    _key: 'richAnswer',
    openFirst: true,
    items: [
      {
        _key: 'rich',
        question: 'Can ROLLER replace multiple systems?',
        answer: richAnswer,
      },
      ...(getStartedFaqBlockProps.items ?? []).slice(1, 2),
    ],
  },
};

/** German-length copy: long heading and questions wrap beside the fixed icon. */
export const LongCopy: Story = {
  args: {
    ...getStartedFaqBlockProps,
    _key: 'longCopy',
    heading: 'Häufig gestellte Fragen zur Buchung einer persönlichen ROLLER-Produktdemonstration',
    items: [
      {
        _key: 'long-1',
        question:
          'Was passiert, nachdem ich das Formular für die Demo-Anfrage abgeschickt habe, und wie schnell meldet sich jemand?',
        answer: [
          paragraph(
            'long-1-p1',
            'Nachdem Sie das Formular abgeschickt haben, meldet sich ein Mitglied des ROLLER-Teams, um ein kurzes Kennenlerngespräch zu vereinbaren.',
          ),
          paragraph(
            'long-1-p2',
            'Dieses 15-minütige Gespräch hilft uns, Ihre Einrichtung, Ihre Abläufe und Ihre Ziele zu verstehen.',
          ),
        ],
      },
      {
        _key: 'long-2',
        question: 'Kann ROLLER mehrere Systeme gleichzeitig ersetzen?',
        answer: [
          paragraph(
            'long-2-p1',
            'Ja. ROLLER ist eine All-in-one-Plattform, die Online-Buchungen, Kassensystem, Mitgliedschaften, Haftungsausschlüsse, Zahlungen und Berichte in einem einzigen System vereint.',
          ),
        ],
      },
    ],
  },
};

/**
 * Live /industries/adventure-parks-software: eyebrow, H2 and five questions
 * on soft blue (#EBF2FE), the FAQ background on most industry pages.
 */
export const IndustrySoftBlue: Story = {
  args: adventureParksFaqBlockProps,
};
