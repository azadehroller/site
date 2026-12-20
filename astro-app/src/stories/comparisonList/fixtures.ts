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

/**
 * Live roller.software/industries/adventure-parks-software "HOW WE COMPARE"
 * (read 2026-12-20). Column headings on the industry pages reach 40
 * characters ("ROLLER's Amusement & Theme Park Software").
 */
export const adventureParksComparisonListProps: ComparisonListProps = {
  _key: 'adventureComparison',
  eyebrow: 'HOW WE COMPARE',
  heading: "The industry-leading attractions management software",
  text: "Trust ROLLER to streamline your park with intuitive design and purpose-built features, leaving clunky, disjointed platforms in the dust. From integrated bookings to our modern interface, our platform ensures efficiency and empowers seasonal staff to get up and running quickly.",
  rollerColumn: {
    heading: "ROLLER's Adventure Park Software",
    items: [
      "Modern, cloud-based solution",
      "Flexible add-ons designed to increase spend per head",
      "Easy to use for seasonal staff",
      "The truly all-in-one platform",
      "Cost effective solution, built to grow with you as you scale",
      "Purpose-built for outdoor adventure parks"
    ],
  },
  othersColumn: {
    heading: "Other Software",
    items: [
      "Clunky, dated, server-based solution",
      "Rigid functionality that caps spending per guest",
      "Requires hours and hours to train staff",
      "Difficult to use, with disjointed connection between systems",
      "High price tag, without the innovation to justify it",
      "Missing key functionality like integrated group bookings"
    ],
  },
  background: 'lightBlue',
  paddingTop: 'default',
  paddingBottom: 'default',
};
