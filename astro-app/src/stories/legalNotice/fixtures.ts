import type { LegalNoticeProps } from '@components/legalNotice/variants';

/** Live roller.software/features/capital "IMPORTANT INFORMATION" card. */
export const capitalLegalNoticeProps: LegalNoticeProps = {
  _key: 'capitalLegalNotice',
  eyebrow: 'IMPORTANT INFORMATION',
  heading: 'Capital is provided by Adyen N.V. and its affiliates.',
  intro: 'The availability, terms, and regulatory status of ROLLER Capital vary by market:',
  regions: [
    {
      _key: 'us',
      label: 'United States',
      text: 'Loans are issued by Adyen N.V. San Francisco Branch and are subject to credit approval.',
    },
    {
      _key: 'uk',
      label: 'United Kingdom',
      text: 'Capital is provided by Adyen N.V. London Branch. Loans provided by Adyen do not qualify as regulated credit agreements under the Consumer Credit Act.',
    },
    {
      _key: 'ca',
      label: 'Canada',
      text: 'Capital is provided by Adyen Canada Ltd.',
    },
    {
      _key: 'au',
      label: 'Australia',
      text: 'Adyen Capital is provided by Adyen Australia Pty Limited ABN 55 162 682 411. Adyen Capital is offered exclusively for business purposes and not for any personal, domestic or household use. Minimum qualifications and eligibility may change from time to time. Adyen reserves the right to withhold Adyen Capital from users who do not meet minimum qualifications.',
    },
    {
      _key: 'eu',
      label: 'European Union',
      text: 'Capital is provided by Adyen N.V. The rate charged for Capital is fixed.',
    },
  ],
  closingText:
    'By accessing ROLLER Capital, you agree to the full Terms of Service. Customers are encouraged to review the Terms of Service linked from the Capital page within ROLLER before applying.',
  paddingTop: 'none',
  paddingBottom: 'default',
};
