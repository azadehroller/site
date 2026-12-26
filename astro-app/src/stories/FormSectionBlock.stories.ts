import type { Meta, StoryObj } from 'astrobook';
import FormSectionBlock from '@components/FormSectionBlock.astro';

const meta: Meta<typeof FormSectionBlock> = {
  title: 'Form Section',
  component: FormSectionBlock,
};

export default meta;
type Story = StoryObj<typeof FormSectionBlock>;

/** Live /party-parent-webinar. Outside production hosts a placeholder shows. */
export const Default: Story = {
  args: { _key: 'form', form: { name: 'Webinar sign-up', portalId: '3375779', formId: 'story' } },
};

/** Live /iaapa-expo-orlando-2026. */
export const BrightBlueWithHeading: Story = {
  args: {
    _key: 'event-form',
    heading: 'Reserve your spot to meet with one of our experts at IAAPA Expo.',
    background: 'brightBlue',
    form: { name: 'Get started', portalId: '3375779', formId: 'story' },
  },
};

/** Live /fr/commencer: heading and a line of text. */
export const BrightBlueWithText: Story = {
  args: {
    _key: 'fr-form',
    heading: 'Faites avancer tous vos sites sur la même voie',
    text: 'Parlez-nous de votre activité, et nous vous montrerons comment ROLLER développe vos opérations, accélère les réservations et ravit vos visiteurs.',
    background: 'brightBlue',
    form: { name: 'French / Commencer', portalId: '3375779', formId: 'story' },
  },
};
