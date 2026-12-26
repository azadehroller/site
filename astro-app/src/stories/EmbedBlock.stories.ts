import type { Meta, StoryObj } from 'astrobook';
import EmbedBlock from '@components/EmbedBlock.astro';

const meta: Meta<typeof EmbedBlock> = {
  title: 'Embed',
  component: EmbedBlock,
};

export default meta;
type Story = StoryObj<typeof EmbedBlock>;

/** Live /the-guest-experience-show: a Wistia channel; the title is a visually hidden H1. */
export const WistiaChannel: Story = {
  args: {
    _key: 'wistiaChannel',
    provider: 'wistiaChannel',
    embedId: '2l49v3p0cj',
    title: 'The Guest Experience Show',
    titleIsPageHeading: true,
    paddingTop: 'none',
    paddingBottom: 'none',
  },
};

/** Live /demo: an interactive Consensus demo. */
export const ConsensusDemo: Story = {
  args: { _key: 'consensusDemo', provider: 'consensusDemo', embedId: 's6aa88137', title: 'ROLLER platform demonstration videos' },
};
