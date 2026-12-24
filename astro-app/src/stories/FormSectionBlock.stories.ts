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
