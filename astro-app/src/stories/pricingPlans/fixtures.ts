/** Copy from the live page (roller.software/pricing), read 2026-12-25. */
import type { PricingPlansProps } from '@components/pricingPlans/variants';

const button = { label: 'Get started', href: '/get-started' };

export const pricingPlansProps: PricingPlansProps = {
  _type: 'pricingPlansBlock',
  _key: 'pricingPlans',
  plans: [
    {
      _key: 'lite',
      name: 'Lite',
      description: 'Essential software to sell online & in venue and manage day-to-day operations.',
      itemsLabel: 'Includes:',
      items: ['2 POS/SSK licences', 'Online checkout', 'Point of Sale', 'Party packages', 'Memberships', 'iQ'],
      button,
    },
    {
      _key: 'pro',
      name: 'Pro',
      description: 'For growing venues who want to personalize their guest interactions.',
      itemsLabel: 'Includes everything in Lite plus:',
      items: ['6 POS/SSK licences', 'Online accounts', 'Guest flags & bans', 'Multiple checkouts'],
      button,
      badge: 'Most Popular',
    },
    {
      _key: 'premium',
      name: 'Premium',
      description: 'For established venues who need more customization and integrations.',
      itemsLabel: 'Includes everything in Pro plus:',
      items: ['10 POS/SSK licences', 'Mobile F&B ordering', 'Membership agreements', 'Custom checkout domain'],
      button,
    },
    {
      _key: 'enterprise',
      name: 'Enterprise',
      description: 'Personalized support and enhanced functionality for large venues.',
      itemsLabel: 'Includes everything in Premium plus:',
      items: ['Unlimited POS/SSK licences', 'Dedicated Customer Success Manager'],
      button,
    },
  ],
  groups: [
    {
      _key: 'devices',
      rows: [
        {
          _key: 'sales-devices',
          name: 'Sales devices',
          href: '/features/self-service-ticketing-kiosk',
          help: 'Point of Sale (POS) and Self-Serve Kiosk (SSK) device connection. Hardware not included.',
          values: { plan1: '2 Devices', plan2: '6 Devices', plan3: '10 Devices' },
          valueHelp: 'Extra charge for each additional device',
          valueHelpColumns: ['plan2', 'plan3'],
        },
      ],
    },
    {
      _key: 'booking',
      title: 'Booking & capacity management',
      rows: [
        {
          _key: 'create',
          name: 'Create & edit bookings',
          help: 'Comprehensive features to create, edit and manage bookings from ROLLER apps, marketplaces and external sources.',
          values: { plan1: 'yes', plan2: 'yes', plan3: 'yes' },
        },
        {
          _key: 'domains',
          name: 'Custom checkout domains',
          values: { plan3: 'yes' },
        },
        {
          _key: 'agent',
          name: 'Guest Agent',
          href: '/features/guest-experience-agent',
          help: 'AI-powered guest support that answers enquiries, assists bookings, and delivers instant responses 24/7.',
          values: { plan1: '$', plan2: '$', plan3: '$' },
        },
      ],
    },
  ],
};
