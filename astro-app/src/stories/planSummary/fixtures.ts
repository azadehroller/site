import type { PlanSummaryProps } from '@components/planSummary/variants';

/** Live roller.software/solutions/grow-your-business "Subscription plans", read 2026-12-24. Copy as live. */
export const subscriptionPlansProps: PlanSummaryProps = {
  _key: 'subscriptionPlans',
  eyebrow: 'PRICING',
  heading: 'Subscription plans',
  text: 'We partner with attractions venues around the world to help them sell more, save time, and deliver better experiences for their guests.',
  plans: [
    {
      _key: 'lite',
      name: 'Lite',
      description: 'Essential software to sell online & in venue and manage day-to-day operations.',
      itemsLabel: 'Includes:',
      items: ['2 POS/SSK licenses', 'Online checkout', 'Point of Sale', 'Party packages', 'Memberships'],
    },
    {
      _key: 'pro',
      name: 'PRO',
      description: 'For growing venues who need more devices and manage an inventory.',
      itemsLabel: 'Includes:',
      items: [
        '6 POS/SSK licenses',
        'Online accounts',
        'Guest flags and bans',
        'Multiple checkouts',
        'Custom permissions & security',
      ],
    },
    {
      _key: 'premium',
      name: 'PREMIUM',
      description: 'For established venues who need more customization and support.',
      itemsLabel: 'Includes:',
      items: [
        '10 POS/SSK licenses',
        'Mobile F&B ordering',
        'Advanced analytics',
        'Membership agreements',
        'Custom checkout domain',
      ],
    },
  ],
  button: { label: 'See pricing', href: '/pricing' },
  background: 'softBlue',
};
