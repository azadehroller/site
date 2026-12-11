import type { Meta, StoryObj } from 'astrobook';
import Footer from '@components/globals/Footer.astro';
import { FOOTER_FALLBACK } from '@components/globals/footer/footerContent';

const meta: Meta<typeof Footer> = {
  title: 'Footer',
  component: Footer,
};

export default meta;
type Story = StoryObj<typeof Footer>;

/**
 * No Sanity document: the code fallback, a copy of the live footer.
 * Resize to see the phone accordion (under 768px) and the tablet grid.
 */
export const LiveContent: Story = {
  args: { data: null },
};

/** Long labels (German-length) wrap inside their columns without overflow. */
export const LongLabels: Story = {
  args: {
    data: {
      ...FOOTER_FALLBACK,
      newsletterTitle: 'Melden Sie sich für unseren Newsletter an',
      columns: FOOTER_FALLBACK.columns?.map((column) => ({
        ...column,
        title: `${column.title} und Dienstleistungen`,
        links: column.links?.map((link) => ({ ...link, label: `${link.label} für Freizeitattraktionen` })),
      })),
    },
  },
};

/** Minimal document: no newsletter, quick links or socials. */
export const Minimal: Story = {
  args: {
    data: {
      _type: 'footerGlobal',
      _id: 'footerGlobal.minimal',
      columns: FOOTER_FALLBACK.columns?.slice(0, 2),
      copyrightText: 'ROLLER',
      legalLinks: FOOTER_FALLBACK.legalLinks,
    },
  },
};
