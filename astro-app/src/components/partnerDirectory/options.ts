/**
 * Single source of truth for the Partner Directory: tiers, filters and sort
 * orders. Used by the block, by the Studio schemas and by the filter script.
 *
 * Filter names, options, their order and their values are those of live
 * /integrations (PartnerPage). `param` and `value` also appear in addresses
 * (/integrations?f_categories=channel-management), which other pages link to,
 * so do not rename them.
 */
import { toSanityList } from '../standaloneTwoColumn/options';

export { toSanityList };

/** Highest tier first: the order of the "Tier" sort. */
export const PARTNER_TIERS = [
  { title: 'Premier Partner', value: 'premier' },
  { title: 'ROLLER Partner', value: 'roller' },
] as const;

export type PartnerFilterField =
  | 'regions'
  | 'categories'
  | 'supportedBy'
  | 'status'
  | 'helpWith'
  | 'availability'
  | 'apiAddOn';

export interface PartnerFilter {
  /** Field of the `integrationPartner` document. */
  field: PartnerFilterField;
  /** Address parameter, after `f_`. */
  param: string;
  title: string;
  /** Visitors can pick several options, and a partner can have several. */
  multiple: boolean;
  options: readonly { title: string; value: string }[];
}

export const PARTNER_FILTERS: readonly PartnerFilter[] = [
  {
    field: 'regions',
    param: 'supported-regions',
    title: 'Supported Regions',
    multiple: true,
    options: [
      { title: 'Australia & New Zealand', value: 'australia-new-zealand' },
      { title: 'Europe', value: 'europe' },
      { title: 'North America', value: 'north-america' },
      { title: 'United Kingdom', value: 'united-kingdom' },
      { title: 'Asia Pacific', value: 'asia-pacific' },
      { title: 'Central & South America', value: 'central-south-america' },
      { title: 'Middle East', value: 'middle-east' },
    ],
  },
  {
    field: 'categories',
    param: 'categories',
    title: 'Categories',
    multiple: true,
    options: [
      { title: 'Access control', value: 'access-control' },
      { title: 'Accounting Software', value: 'accounting-software' },
      { title: 'App Development', value: 'app-development' },
      { title: 'Cashless Cards', value: 'cashless-cards' },
      { title: 'Channel Management', value: 'channel-management' },
      { title: 'Food & Beverage', value: 'food-beverage' },
      { title: 'Marketing & Engagement', value: 'marketing-engagement' },
      { title: 'Operational Management', value: 'operational-management' },
      { title: 'Payroll', value: 'payroll' },
      { title: 'Sales Channels', value: 'sales-channels' },
      { title: 'Staff Tools', value: 'staff-tools' },
      { title: 'Reporting', value: 'reporting' },
    ],
  },
  {
    field: 'supportedBy',
    param: 'integration-supported-by',
    title: 'Integration Supported By',
    multiple: false,
    options: [
      { title: 'ROLLER', value: 'roller' },
      { title: 'Partner', value: 'partner' },
      { title: '3rd-party Integrations Partner', value: '3rd-party-integrations-partner' },
    ],
  },
  {
    field: 'status',
    param: 'integration-status',
    title: 'Integration Status',
    multiple: false,
    options: [
      { title: 'Coming Soon', value: 'coming-soon' },
      { title: 'Live', value: 'live' },
      { title: 'Beta', value: 'beta' },
    ],
  },
  {
    field: 'helpWith',
    param: 'what-can-we-help-with',
    title: 'What can we help with?',
    multiple: true,
    options: [
      { title: 'Streamline operations with an integrated experience', value: 'streamline-operations-with-an-integrated-experienc' },
      { title: 'Gamify your guest experience with integrations', value: 'gamify-your-guest-experience-with-integrations' },
      { title: 'Improve F&B capabilities and reporting', value: 'improve-fb-capabilities-and-reporting' },
      { title: 'Increasing exposure with travel review & coupon websites', value: 'increasing-exposure-with-travel-review-coupon-webs' },
      { title: 'Visibility into reporting and finances through integrations', value: 'visibility-into-reporting-and-finances-through-int' },
      { title: 'Custom development solutions', value: 'custom-development-solutions' },
      { title: 'Growing my business with marketing software/services', value: 'growing-my-business-with-marketing-softwareservice' },
    ],
  },
  {
    field: 'availability',
    param: 'availability',
    title: 'Availability',
    multiple: false,
    options: [
      { title: 'Limited to Certain Plans', value: 'limited-to-certain-plans' },
      { title: 'Available on All Plans', value: 'available-on-all-plans' },
      { title: 'Requires Advanced Channel Management Add On', value: 'requires-advanced-channel-management-add-on' },
    ],
  },
  {
    field: 'apiAddOn',
    param: 'requires-api-add-on',
    title: 'Requires API Add-On',
    multiple: false,
    options: [
      { title: 'Yes', value: 'yes' },
      { title: 'No', value: 'no' },
    ],
  },
];

/** Partners with this status show it as a tag on the card, as on live. */
export const PARTNER_TAGGED_STATUS = 'coming-soon';

export const PARTNER_SORTS = [
  { title: 'Tier', value: 'tier' },
  { title: 'Name: A to Z', value: 'name' },
  { title: 'Name: Z to A', value: '-name' },
] as const;

export const PARTNER_DIRECTORY_TAB_ICONS = [
  { title: 'Person', value: 'person' },
  { title: 'Grid', value: 'grid' },
] as const;

/** Cards per page, as on live. */
export const PARTNER_DIRECTORY_PAGE_SIZE = 30;

export const PARTNER_DIRECTORY_LIMITS = {
  headingMax: 90,
  tabsMax: 4,
  tabLabelMax: 30,
  nameMax: 60,
  textMax: 255,
  searchMax: 200,
} as const;

/** The part after /integrations/partner/ on PartnerPage. */
export const PARTNER_PROFILE_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Rank of a tier in the "Tier" sort; partners without a known tier come last. */
export function partnerTierRank(value: string): number {
  const index = PARTNER_TIERS.findIndex((tier) => tier.value === value);
  return index === -1 ? PARTNER_TIERS.length : index;
}
