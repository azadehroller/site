import type { DirectoryPartner, PartnerDirectoryProps } from '@components/partnerDirectory/variants';
import { PARTNER_FILTERS } from '@components/partnerDirectory/options';

/** Partners from live /integrations, read 2026-12-26. Live's page data has no filter values but the status tag. */
const livePartners: DirectoryPartner[] = [
  {
    "_id": "partner-amusement-connect",
    "name": "Amusement Connect",
    "profileSlug": "amusement-connect",
    "tier": "premier",
    "position": 1,
    "verified": false,
    "logo": {
      "asset": {
        "url": "https://s3-us-west-1.amazonaws.com/partnerpage.prod/media/directories/images/7c80b1f0-14bf-41ed-a3e4-045565417735/5caa193f-f79a-41b1-bd87-0f326c3d206d.png"
      }
    },
    "text": "Amusement Connect is an award-winning provider of innovative cashless game card systems, expertly designed to enhance the player experience while increasing operational efficiency and driving revenue growth. We connect people to fun, just like you."
  },
  {
    "_id": "partner-intelliplay",
    "name": "Intelliplay",
    "profileSlug": "intelliplay",
    "tier": "premier",
    "position": 2,
    "verified": true,
    "logo": {
      "asset": {
        "url": "https://s3-us-west-1.amazonaws.com/partnerpage.prod/media/directories/images/b7bccae4-ffa6-4cc8-a027-f1e76ec3d550/36550180-941d-4ada-8a07-8be6a8de3770.png"
      }
    },
    "text": "The Future of Family Entertainment Starts Here!!"
  },
  {
    "_id": "partner-aifinity",
    "name": "aifinity",
    "profileSlug": "aifinity",
    "tier": "premier",
    "position": 3,
    "verified": false,
    "logo": {
      "asset": {
        "url": "https://s3-us-west-1.amazonaws.com/partnerpage.prod/media/directories/images/e2a9082d-dd6f-418d-9a68-115fd880ddfc/c41c53c6-8f8d-494e-a6c6-3428aa9b7399.png"
      }
    },
    "text": "Seamless Check-In & Access Solutions for Sports, Leisure & Entertainment."
  },
  {
    "_id": "partner-ebg",
    "name": "EBG",
    "profileSlug": "ebg",
    "tier": "premier",
    "position": 4,
    "verified": false,
    "logo": {
      "asset": {
        "url": "https://s3-us-west-1.amazonaws.com/partnerpage.prod/media/directories/images/c89fca74-8b03-4f98-a522-dd9a243f595f/eb04dea3-486a-4481-a701-637157fd7fc1.png"
      }
    },
    "text": "Reach 50M+ corporate employees and 40K+ member-only organizations, including AAA, USAA, and T-Mobile. We operate the largest national entertainment benefits provider platform to promote your offers through closed-loop, password-protected channels.",
    "status": [
      "coming-soon"
    ]
  },
  {
    "_id": "partner-lokt",
    "name": "LOKT",
    "profileSlug": "lokt",
    "tier": "premier",
    "position": 5,
    "verified": false,
    "logo": {
      "asset": {
        "url": "https://s3-us-west-1.amazonaws.com/partnerpage.prod/media/directories/images/75555111-aec6-4c58-ad26-148c638f0687/14beaf4e-ea2d-4e47-9876-be56460142f4.png"
      }
    },
    "text": "LOKT provides revenue-share smart lockers across the UK and Europe, offering secure, cashless storage with zero setup costs. Their solutions generate passive income for venues while enhancing the guest expereince.",
    "status": [
      "coming-soon"
    ]
  },
  {
    "_id": "partner-smart-segments",
    "name": "Smart Segments",
    "profileSlug": "smart-segments",
    "tier": "premier",
    "position": 6,
    "verified": false,
    "logo": {
      "asset": {
        "url": "https://s3-us-west-1.amazonaws.com/partnerpage.prod/media/directories/images/a029d19e-2c01-4722-8e57-b596bb3dcb31/6b73c31e-4019-42f3-a9d7-fc9fea7e51f3.png"
      }
    },
    "text": "AI-powered reporting for ROLLER venues. Connect ticketing, labour, marketing and finance into one warehouse, ask questions securely in Claude, ChatGPT or Copilot, and boost ROAS with server-side tracking to Meta, TikTok, Snapchat, GA4 and Google Ads."
  },
  {
    "_id": "partner-vlocker",
    "name": "VLocker",
    "profileSlug": "vlocker",
    "tier": "roller",
    "position": 19,
    "verified": false,
    "logo": {
      "asset": {
        "url": "https://s3-us-west-1.amazonaws.com/partnerpage.prod/media/directories/images/b683f4b8-52de-4fd1-be8e-acc9a1d753ba/79991590-2872-4e0d-b9a1-6eee26a9d5c6.jpeg"
      }
    },
    "text": "VLocker Smart Lockers are an innovative solution that redefines secure storage. Experience seamless access, advanced technology, and a commitment to reliability, setting a new standard for convenience",
    "status": [
      "coming-soon"
    ]
  },
  {
    "_id": "partner-attractionsio",
    "name": "Attractions.io",
    "profileSlug": "attractionsio",
    "tier": "roller",
    "position": 23,
    "verified": false,
    "logo": {
      "asset": {
        "url": "https://s3-us-west-1.amazonaws.com/partnerpage.prod/media/directories/images/aea02af1-63a6-4961-a28a-157b0949a5da/25bbb550-11f7-41eb-ba16-e2d4228fc6fa.png"
      }
    },
    "text": "Attractions.io provides mobile app solutions for attractions like theme parks and zoos, enhancing guest engagement and operational insights.",
    "status": [
      "coming-soon"
    ]
  },
  {
    "_id": "partner-ipwatch",
    "name": "IPWatch",
    "profileSlug": "ipwatch",
    "tier": "roller",
    "position": 29,
    "verified": false,
    "logo": {
      "asset": {
        "url": "https://s3-us-west-1.amazonaws.com/partnerpage.prod/media/directories/images/c245a60f-a5c2-4fc0-a370-5f780e57bbbf/51393209-7ae7-4456-b071-9a86cd2917aa.png"
      }
    },
    "text": "Seamless Gate Access, POS and Network Solutions for Modern Venues",
    "status": [
      "coming-soon"
    ]
  },
  {
    "_id": "partner-pladia",
    "name": "Pladia",
    "profileSlug": "pladia",
    "tier": "roller",
    "position": 30,
    "verified": false,
    "logo": {
      "asset": {
        "url": "https://s3-us-west-1.amazonaws.com/partnerpage.prod/media/directories/images/c6e57e19-25ca-458e-9245-ac4dae441be3/f24411ca-42e1-445b-a47f-2f6c3ccef02e.png"
      }
    },
    "text": "Pladia is a visitor experience platform purpose-built for cultural institutions. Connecting physical and digital across indoor, outdoor, permanent, and temporary experiences, all managed from one place.",
    "status": [
      "coming-soon"
    ]
  }
];

/** Made-up partners, to show every filter and three pages. */
const samplePartners: DirectoryPartner[] = Array.from({ length: 68 }, (_, index) => ({
  _id: `sample-${index}`,
  name: `Sample partner ${String(index + 1).padStart(2, '0')}`,
  profileSlug: `sample-partner-${index + 1}`,
  tier: index < 10 ? 'premier' : 'roller',
  text: 'Sample text that says what this partner does for a venue.',
  ...Object.fromEntries(
    PARTNER_FILTERS.map(({ field, options }) => [field, [options[index % options.length].value]]),
  ),
}));

export const partnerDirectoryProps: PartnerDirectoryProps = {
  _type: 'partnerDirectoryBlock',
  _key: 'directory',
  tabs: [
    { _key: 'services', label: 'Service Partners', href: 'https://www.roller.software/partners', icon: 'person' },
    { _key: 'integrations', label: 'Integrations', href: '/integrations', icon: 'grid' },
  ],
  heading: 'Find partners',
  partners: livePartners,
};

export const allFiltersProps: PartnerDirectoryProps = {
  ...partnerDirectoryProps,
  _key: 'all-filters',
  partners: samplePartners,
};

export const longAndMissingProps: PartnerDirectoryProps = {
  ...partnerDirectoryProps,
  _key: 'long-and-missing',
  tabs: null,
  partners: [
    {
      _id: 'long',
      name: 'A partner with a very long company name that wraps onto several lines',
      profileSlug: 'long',
      tier: 'premier',
      verified: true,
      status: ['coming-soon'],
      text: 'A long text that does not fit in four lines. '.repeat(8),
    },
    { _id: 'missing', name: 'Name only', profileSlug: 'missing' },
    { _id: 'no-link', name: 'Without a profile address: left out' },
  ],
};
