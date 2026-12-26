/**
 * Footer content helpers and the code fallback.
 *
 * FOOTER_FALLBACK mirrors the live www.roller.software footer (labels, order,
 * new-tab behaviour). It is used only when Sanity has no Footer document, so a
 * missing document never leaves the site without a footer. When the document
 * exists, Sanity is the source of truth, field by field.
 *
 * Hrefs follow the IA decisions: pages on this site are root-relative with no
 * trailing slash (live uses absolute URLs, some with a trailing slash); other
 * sites stay absolute. Keep studio/scripts/seed-footer.ts in step with this.
 */
import type {
  FooterColumn,
  FooterGlobal,
  FooterLink,
  FooterSalesContact,
  QuickLink,
  SocialLink,
  SocialPlatform,
} from '../../../sanity/types';
import { cleanStega } from '@utils/stega';
import { safeHref } from '@utils/safeHref';

export const ICON_PRICING = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path fill="currentColor" fill-rule="evenodd" d="M1.333 8A6.67 6.67 0 0 1 8 1.333 6.67 6.67 0 0 1 14.667 8 6.669 6.669 0 0 1 8 14.667 6.669 6.669 0 0 1 1.333 8Zm7.607 5.333V12.06c1.16-.22 2.074-.887 2.08-2.107 0-1.68-1.44-2.26-2.787-2.606-1.346-.347-1.78-.714-1.78-1.274 0-.64.6-1.093 1.6-1.093 1.054 0 1.447.507 1.48 1.247h1.307c-.04-1.02-.66-1.96-1.9-2.26v-1.3H7.16v1.286c-1.147.247-2.073.994-2.073 2.14 0 1.367 1.133 2.047 2.787 2.447 1.486.353 1.78.873 1.78 1.427 0 .406-.294 1.06-1.6 1.06-1.22 0-1.7-.547-1.767-1.247H4.98c.073 1.293 1.04 2.027 2.18 2.267v1.286h1.78Z" clip-rule="evenodd"/></svg>`;

export const ICON_GET_STARTED = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path fill="currentColor" fill-rule="evenodd" d="M14.667 10.666c0 .734-.6 1.334-1.334 1.334H16v1.333H0V12h2.667c-.734 0-1.334-.6-1.334-1.334V4c0-.733.6-1.333 1.334-1.333h10.666c.734 0 1.334.6 1.334 1.333v6.666ZM13.333 4H2.667v6.666h10.666V4Z" clip-rule="evenodd"/></svg>`;

const ICON_DEMO = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path fill="currentColor" fill-rule="evenodd" d="M8 1.333A6.667 6.667 0 1 0 8 14.667 6.667 6.667 0 0 0 8 1.333ZM6.4 5.2v5.6L11.2 8 6.4 5.2Z" clip-rule="evenodd"/></svg>`;

/** Phone icon: Contact Support, and the region "Contact Sales" link (live clones Contact Support). */
export const FOOTER_PHONE_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path fill="currentColor" d="M4.413 7.193a10.1 10.1 0 0 0 4.394 4.394l1.466-1.467c.18-.18.447-.24.68-.16.747.247 1.554.38 2.38.38.367 0 .667.3.667.667v2.326c0 .367-.3.667-.667.667C7.073 14 2 8.927 2 2.667 2 2.3 2.3 2 2.667 2H5c.367 0 .667.3.667.667 0 .833.133 1.633.38 2.38a.669.669 0 0 1-.167.68L4.413 7.193Z"/></svg>`;

export const link = (label: string, url: string, isExternal = false): FooterLink => ({ label, url, isExternal });

/** Footer wording and form that are not in Sanity. French: footerFrench.ts. */
export interface FooterLabels {
  newsletterFormId: string;
  emailField: string;
  navigation: string;
  legal: string;
  cookies: string;
  newTab: string;
  follow: string;
}

export const FOOTER_LABELS: FooterLabels = {
  newsletterFormId: 'efa7bd0a-929a-4ea4-8480-1c6f77843cf2',
  emailField: 'Email address',
  navigation: 'Footer',
  legal: 'Legal',
  cookies: 'Cookie Settings',
  newTab: '(opens in a new tab)',
  follow: 'Follow us on',
};

export const FOOTER_FALLBACK: FooterGlobal = {
  _type: 'footerGlobal',
  _id: 'footerGlobal.fallback',
  newsletterTitle: 'Sign up for our newsletter',
  newsletterDescription:
    'Receive free education, industry tips, and the latest product updates to help you grow your venue.',
  quickLinks: [
    { label: 'Pricing', url: '/pricing', icon: ICON_PRICING },
    { label: 'Get started', url: '/get-started', icon: ICON_GET_STARTED },
    // Live opens the Consensus demo in a pop-up; /demo has the same demo on the page.
    { label: 'See a demo', url: '/demo', icon: ICON_DEMO },
    {
      label: 'Contact Support',
      url: 'https://mysupport.roller.software/docs/contact-roller-support',
      icon: FOOTER_PHONE_ICON,
    },
  ],
  salesContactLabel: 'Contact Sales',
  salesContacts: [
    { country: 'US', phoneNumber: '+18334514741' },
    { country: 'GB', phoneNumber: '+447426441542' },
    { country: 'AU', phoneNumber: '+61468014312' },
  ],
  columns: [
    {
      title: 'Features',
      links: [
        link('Online Ticketing System', '/features/online-ticket-system'),
        link('Point of Sale', '/features/pos'),
        link('CRM', '/features/crm-experience'),
        link('Parties and Group Bookings', '/features/party-booking-software'),
        link('Guest Feedback', '/features/guest-feedback-software'),
        link('Memberships', '/features/membership-management-software'),
        link('Waivers', '/features/digital-waiver-software'),
        link('Self Serve Kiosks', '/features/self-service-ticketing-kiosk'),
        link('Reporting', '/features/point-of-sale-reports'),
        link('Integrations and API', '/features/api-integrations'),
        link('ROLLER Payments', '/features/payment-processing-software'),
        link('Gift Cards', '/features/giftcard'),
        link('HQ', '/features/multi-venue-management'),
        link('Hardware', 'https://hardware.roller.software', true),
      ],
    },
    {
      title: 'Industries',
      links: [
        link('Trampoline Parks', '/industries/trampoline-parks-software'),
        link('Family Entertainment Centers', '/industries/family-entertainment-center-software'),
        link('Amusement and Theme Parks', '/industries/amusement-and-theme-parks-software'),
        link('Water Parks', '/industries/water-parks-management-software'),
        link('Museums', '/industries/museums-software'),
        link('Zoos and Aquariums', '/industries/zoos-management-software'),
        link('Wake and Aqua Parks', '/industries/wake-and-aqua-parks-management-software'),
        link('Rock Climbing', '/industries/climbing-gyms-software'),
        link('Playcenters and Softplay', '/industries/playground-software'),
        link('Roller Skating', '/industries/skating-rink-software'),
      ],
    },
    {
      title: 'Company',
      links: [
        link('About Us', '/about-us'),
        link('Careers', '/people-and-culture/careers-jobs'),
        link('Our Values', '/about-us/values'),
        link('Partner with ROLLER', '/partner-program'),
        link('Integration Partner Directory', '/integrations'),
        link('Service Partner Directory', '/partners'),
        link('Security', '/security'),
        // Live links www.roller.software/hubfs/…, which only HubSpot serves;
        // this is the same file on HubSpot's file CDN, so it survives the move.
        link(
          'Modern Slavery Statements',
          'https://3375779.fs1.hubspotusercontent-na1.net/hubfs/3375779/PDFs/ROLLER%20Modern%20Slavery%20Statement%20FY2025.pdf',
          true,
        ),
      ],
    },
    {
      title: 'Resources',
      links: [
        link('Blog', '/blog'),
        link('ROLLER Academy', 'https://academy.roller.software/', true),
        link('Demo Videos', '/demo'),
        link('The Guest Experience Show', '/the-guest-experience-show'),
        link('Customer Stories', '/blog/tag/customer-stories'),
      ],
    },
    {
      title: 'Support',
      links: [
        link('Contact Support', '/support'),
        link('Help Center', 'https://mysupport.roller.software'),
        link('API Documentation', 'https://docs.roller.app/'),
      ],
    },
  ],
  copyrightText: 'ROLLER',
  legalLinks: [link('Terms of Service', '/master-terms'), link('Privacy Policy', '/privacy-policy')],
  socialText: 'Get to know us',
  socialLinks: [
    { platform: 'linkedin', url: 'https://www.linkedin.com/company/roller/' },
    { platform: 'youtube', url: 'https://www.youtube.com/channel/UC7k0OBldm_7etXYmUrJopvA' },
    { platform: 'facebook', url: 'https://www.facebook.com/ROLLERSOFTWARE/' },
    { platform: 'instagram', url: 'https://www.instagram.com/rollersoftware' },
  ],
  showFloatingButton: true,
  floatingButtonUrl: '/get-started',
  floatingButtonPrimaryText: '+61 468 014 312',
  floatingButtonSecondaryText: 'Speak with Sales',
};

/** Links whose href is missing or uses a disallowed scheme are dropped. */
export function safeLinks<T extends FooterLink>(links: readonly T[] | null | undefined): T[] {
  return (links ?? []).flatMap((item) => {
    const url = safeHref(item.url);
    return url && item.label ? [{ ...item, url }] : [];
  });
}

export function safeColumns(columns: readonly FooterColumn[] | null | undefined): FooterColumn[] {
  return (columns ?? []).flatMap((column) => {
    const links = safeLinks(column.links);
    return column.title && links.length > 0 ? [{ ...column, links }] : [];
  });
}

export function safeSocialLinks(links: readonly SocialLink[] | null | undefined): SocialLink[] {
  return (links ?? []).flatMap((item) => {
    const url = safeHref(item.url, ['http:', 'https:']);
    // Stega (visual editing) appends invisible characters to strings.
    const platform = cleanStega(item.platform) as SocialPlatform;
    return url && platform ? [{ ...item, url, platform }] : [];
  });
}

/**
 * The "Contact Sales" quick link for the visitor's country, or undefined.
 * `countryCode` must come from getCacheSafeGeo so a cached page never carries
 * another visitor's region (it is "XX" unless the page opted in).
 */
export function salesQuickLink(
  contacts: readonly FooterSalesContact[] | null | undefined,
  label: string | null | undefined,
  countryCode: string,
): QuickLink | undefined {
  const contact = (contacts ?? []).find((item) => cleanStega(item.country) === countryCode);
  const digits = cleanStega(contact?.phoneNumber).replace(/[^+\d]/g, '');
  if (!contact || !digits) return undefined;
  return { label: label || 'Contact Sales', url: `tel:${digits}`, icon: FOOTER_PHONE_ICON };
}

export const SOCIAL_PLATFORM_NAMES: Record<SocialPlatform, string> = {
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
  facebook: 'Facebook',
  twitter: 'X',
  instagram: 'Instagram',
};
