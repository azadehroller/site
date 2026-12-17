import type { ComparisonListProps } from '@components/comparisonList/variants';

/** Live roller.software/features/payment-processing-software "HOW WE COMPARE" (trailing spaces trimmed). */
export const paymentsComparisonListProps: ComparisonListProps = {
  _key: 'paymentsComparison',
  eyebrow: 'HOW WE COMPARE',
  heading: 'Industry-leading payments functionality',
  text: 'Payment processing software that helps venue operators grow their business, deliver a seamless guest experience, and reduce operational overhead.',
  rollerColumn: {
    heading: 'ROLLER',
    items: [
      'All major payment methods (credit cards, Buy Now Pay Later, digital wallets)',
      'Transparency over your costs and revenue growth potential',
      'Stay ahead of fraud with tools to reduce risk early and defend chargebacks in minutes directly in ROLLER',
      'Seamlessly built into ROLLER’s all-in-one platform',
      'The latest technology to help you stay ahead of the competition',
      'Easy to use for guests and staff alike',
      'Specialized anti-fraud network specifically for attractions venues',
      'Expert in-house support',
    ],
  },
  othersColumn: {
    heading: 'Other Platforms',
    items: [
      'Lost revenue potential due to lack of modern payment methods',
      'Poor visibility over fees',
      'Poor chargeback protection',
      'Disjointed and cumbersome systems',
      'Outdated infrastructure and equipment, lack of innovation',
      'Slow and dated user experience that creates friction for guests',
      'Non industry specific processors and limited fraud prediction',
      'Poor support offering',
    ],
  },
  background: 'lightBlue',
};
