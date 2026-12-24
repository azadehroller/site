import type { Meta, StoryObj } from 'astrobook';
import PlanSummaryBlock from '@components/PlanSummaryBlock.astro';
import { subscriptionPlansProps } from './planSummary/fixtures';

const meta: Meta<typeof PlanSummaryBlock> = {
  title: 'Plan Summary',
  component: PlanSummaryBlock,
};

export default meta;
type Story = StoryObj<typeof PlanSummaryBlock>;

/** Live /solutions/grow-your-business: three plans side by side from 1032px, stacked below, red button. */
export const SubscriptionPlans: Story = {
  args: subscriptionPlansProps,
};

/** Two plans on light blue: two equal columns. */
export const TwoPlans: Story = {
  args: {
    ...subscriptionPlansProps,
    _key: 'twoPlans',
    background: 'lightBlue',
    plans: subscriptionPlansProps.plans?.slice(0, 2),
  },
};

/** Only the required fields, on white: no eyebrow, text, descriptions, list labels or button; lists of different lengths. */
export const MissingOptionalFields: Story = {
  args: {
    _key: 'missingFields',
    heading: 'Subscription plans',
    background: 'white',
    plans: subscriptionPlansProps.plans?.map(({ _key, name, items }, index) => ({
      _key,
      name,
      items: items?.slice(0, 5 - index),
    })),
  },
};

/** German-length copy: names, descriptions and items wrap; bullets keep their indent. */
export const LongCopy: Story = {
  args: {
    ...subscriptionPlansProps,
    _key: 'longCopy',
    heading: 'Abonnementpläne für Freizeiteinrichtungen jeder Größe',
    plans: subscriptionPlansProps.plans?.map((plan) => ({
      ...plan,
      name: `${plan.name} Unternehmenslösung`,
      description: `${plan.description} ${plan.description}`,
      itemsLabel: 'Alles aus dem vorherigen Plan, zusätzlich:',
      items: plan.items?.map((item) => `${item} mit Mehrwährungsunterstützung`),
    })),
    button: { label: 'Preise und Pläne ansehen', href: '/pricing' },
  },
};
