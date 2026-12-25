/** Copy and images from the live customer stories (roller.software), read 2026-12-25. */
import type {
  StoryArticleProps,
  StoryClosingProps,
  StoryGalleryProps,
  StoryHeroProps,
  StorySupportProps,
} from '@components/customerStory/variants';

export const hero: StoryHeroProps = {
  _type: "storyHeroBlock",
  _key: "hero",
  heading: "Area 51 is scaling to 19 venues. That kind of ambition needs a partner that can match it.",
  text: "Growth-minded venues need a platform that helps them increase revenue, streamline operations, and delight guests. Find out how Area 51 scales with ROLLER.",
  videoId: "bzawajavd7",
  watchLabel: "Watch their story",
  endMessage: "Ready to grow your business?",
  endButton: {
    label: "Get started",
    href: "/get-started",
    openInNewTab: false
  },
  posterImage: {
    hotspot: {
      x: 0.29,
      y: 0.5,
      width: 0.3,
      height: 0.6
    },
    asset: {
      _id: "image-cdce89490a1bcbaea95320a8b901ad2aab3f79f7-3840x1440-webp",
      url: "https://cdn.sanity.io/images/rh0t6x75/production/cdce89490a1bcbaea95320a8b901ad2aab3f79f7-3840x1440.webp",
      metadata: {
        dimensions: {
          width: 3840,
          height: 1440
        }
      }
    }
  },
  backgroundVideoUrl: "https://cdn.sanity.io/files/rh0t6x75/production/e7c10dbc74fa6f534259d7d39e91b9e1346e539e.mp4",
  backgroundVideoWebmUrl: "https://cdn.sanity.io/files/rh0t6x75/production/c22d62954cf9228fbb67a9a4ea943447b193cbb8.webm"
};

export const gallery: StoryGalleryProps = {
  _type: "storyGalleryBlock",
  _key: "gallery",
  images: [
    {
      _key: "image1",
      alt: "Area 51 entrance under a glowing ring of lights",
      asset: {
        _id: "image-2f74ff9dfa9da51908e5490b5f77f37ddd39a4ef-1086x480-webp",
        url: "https://cdn.sanity.io/images/rh0t6x75/production/2f74ff9dfa9da51908e5490b5f77f37ddd39a4ef-1086x480.webp",
        metadata: {
          dimensions: {
            width: 1086,
            height: 480
          }
        }
      }
    },
    {
      _key: "image2",
      alt: "Giant purple and blue Area 51 robot character inside the venue",
      asset: {
        _id: "image-912086280d9318399c37e24cd5e49ffe571dd5c9-640x480-webp",
        url: "https://cdn.sanity.io/images/rh0t6x75/production/912086280d9318399c37e24cd5e49ffe571dd5c9-640x480.webp",
        metadata: {
          dimensions: {
            width: 640,
            height: 480
          }
        }
      }
    },
    {
      _key: "image3",
      alt: "Man smiling at the front counter of Area 51",
      asset: {
        _id: "image-abe5afacbcc3e45a92ae0b5b2c6aba863a73e128-640x480-webp",
        url: "https://cdn.sanity.io/images/rh0t6x75/production/abe5afacbcc3e45a92ae0b5b2c6aba863a73e128-640x480.webp",
        metadata: {
          dimensions: {
            width: 640,
            height: 480
          }
        }
      }
    },
    {
      _key: "image4",
      alt: "Man and boy playing with a wall of interactive games",
      asset: {
        _id: "image-77ad7e6479d498238c57b44f8e9d1baceae894c9-640x480-webp",
        url: "https://cdn.sanity.io/images/rh0t6x75/production/77ad7e6479d498238c57b44f8e9d1baceae894c9-640x480.webp",
        metadata: {
          dimensions: {
            width: 640,
            height: 480
          }
        }
      }
    },
    {
      _key: "image5",
      alt: "Area 51 team member smiling in front of the venue sign",
      asset: {
        _id: "image-3598ff9c7028121bc432818ba89ac9a3454df5e3-1086x480-webp",
        url: "https://cdn.sanity.io/images/rh0t6x75/production/3598ff9c7028121bc432818ba89ac9a3454df5e3-1086x480.webp",
        metadata: {
          dimensions: {
            width: 1086,
            height: 480
          }
        }
      }
    },
    {
      _key: "image6",
      alt: "Group playing a virtual reality game in headsets",
      asset: {
        _id: "image-7397066bf13c9bbd985386a90a35db127a736f4f-640x480-webp",
        url: "https://cdn.sanity.io/images/rh0t6x75/production/7397066bf13c9bbd985386a90a35db127a736f4f-640x480.webp",
        metadata: {
          dimensions: {
            width: 640,
            height: 480
          }
        }
      }
    },
    {
      _key: "image7",
      alt: "Woman and child playing the Jump Maze game",
      asset: {
        _id: "image-f9c9b62cea9e8da90fc1b8194a907ea05234554b-640x480-webp",
        url: "https://cdn.sanity.io/images/rh0t6x75/production/f9c9b62cea9e8da90fc1b8194a907ea05234554b-640x480.webp",
        metadata: {
          dimensions: {
            width: 640,
            height: 480
          }
        }
      }
    },
    {
      _key: "image8",
      alt: "Two children playing on the trampolines",
      asset: {
        _id: "image-8bdda877faf76414f89a352c6e12db35e071e687-366x480-webp",
        url: "https://cdn.sanity.io/images/rh0t6x75/production/8bdda877faf76414f89a352c6e12db35e071e687-366x480.webp",
        metadata: {
          dimensions: {
            width: 366,
            height: 480
          }
        }
      }
    }
  ]
};

export const article: StoryArticleProps = {
  _type: "storyArticleBlock",
  _key: "story",
  chapters: [
    {
      _key: "chapter1",
      label: "The problem",
      heading: "The Challenge for Area 51",
      anchorId: "problem",
      body: [
        {
          _type: "block",
          _key: "c1b1",
          style: "normal",
          markDefs: [],
          children: [
            {
              _type: "span",
              _key: "c1b1s1",
              text: "Area 51 is building towards 19 venues by 2028. From day one, the team knew that ambition would live or die by the platform underneath it.",
              marks: []
            }
          ]
        },
        {
          _type: "block",
          _key: "c1b2",
          style: "normal",
          markDefs: [],
          children: [
            {
              _type: "span",
              _key: "c1b2s1",
              text: "Michael had seen what the wrong technology does to a growing business in previous roles. The workarounds, the inconsistencies, the years lost to a bad decision.",
              marks: []
            }
          ]
        },
        {
          _type: "storyQuote",
          _key: "c1q3",
          text: "Our last system was really clunky. It was really hard to complete tasks without creating loopholes and workarounds.",
          name: "Michael Affleck",
          role: "Chief Operating Officer, Area 51"
        },
        {
          _type: "block",
          _key: "c1b4",
          style: "normal",
          markDefs: [],
          children: [
            {
              _type: "span",
              _key: "c1b4s1",
              text: "He wasn't going to let it happen at Area 51, because consistency across every venue is a cornerstone of their growth plans. Every booking, waiver, party package, and café order needed to work identically at venue one and venue 19. Without that, the guest experience fractures, operational costs balloon, and the expansion plan starts to fall apart.",
              marks: []
            }
          ]
        },
        {
          _type: "block",
          _key: "c1b5",
          style: "normal",
          markDefs: [],
          children: [
            {
              _type: "span",
              _key: "c1b5s1",
              text: "Area 51 needed one platform that could hold it all together.",
              marks: []
            }
          ]
        }
      ]
    },
    {
      _key: "chapter2",
      label: "The solution",
      heading: "Why Area 51 chose ROLLER",
      anchorId: "why-us",
      body: [
        {
          _type: "block",
          _key: "c2b1",
          style: "normal",
          markDefs: [],
          children: [
            {
              _type: "span",
              _key: "c2b1s1",
              text: "Before the first venue even opened its doors, Michael knew he was choosing the operating foundation for a national brand.\n\n",
              marks: []
            }
          ]
        },
        {
          _type: "storyQuote",
          _key: "c2q2",
          text: "Other platforms had strong online booking, but the on-site experience was a different story. POS, payments, guest data, and operations felt disconnected, which meant we couldn't deliver a unified experience. ROLLER was different. They gave us one platform to manage the full guest journey.",
          name: "Michael Affleck",
          role: "Chief Operating Officer, Area 51"
        },
        {
          _type: "block",
          _key: "c2b3",
          style: "normal",
          markDefs: [],
          children: [
            {
              _type: "span",
              _key: "c2b3s1",
              text: "The product was one part of the decision, but it wasn’t the complete picture. The relationship behind the technology was just as important to the Area 51 team. They didn’t want anything slowing them down, especially support when it matters.",
              marks: []
            }
          ]
        }
      ]
    }
  ],
  resultsHeading: "The results",
  results: [
    {
      _key: "result1",
      figure: "15,000",
      label: "guests in the first 2 weeks"
    },
    {
      _key: "result2",
      figure: "136",
      label: "pre-booked parties before opening day"
    },
    {
      _key: "result3",
      figure: "5 mins",
      label: "to onboard new staff"
    },
    {
      _key: "result4",
      figure: "19",
      label: "venues on track by 2028"
    }
  ]
};

export const support: StorySupportProps = {
  _type: "storySupportBlock",
  _key: "support",
  eyebrow: "Built to grow with you",
  heading: "We’re here for you",
  items: [
    {
      _key: "item1",
      icon: {
        asset: {
          _id: "image-851833f2539654362153d5e0fad700a7a1f81a25-64x65-svg",
          url: "https://cdn.sanity.io/images/rh0t6x75/production/851833f2539654362153d5e0fad700a7a1f81a25-64x65.svg",
          metadata: {
            dimensions: {
              width: 64,
              height: 65
            }
          }
        }
      },
      title: "24/7 global support",
      text: "Around-the-clock phone and live chat support to keep your mission-critical systems running smoothly."
    },
    {
      _key: "item2",
      icon: {
        asset: {
          _id: "image-bfff4509bbaf84f92573e53eae51fb6b3f8ee314-64x65-svg",
          url: "https://cdn.sanity.io/images/rh0t6x75/production/bfff4509bbaf84f92573e53eae51fb6b3f8ee314-64x65.svg",
          metadata: {
            dimensions: {
              width: 64,
              height: 65
            }
          }
        }
      },
      title: "Top tier security",
      text: "SOC 2 compliant infrastructure, PCI DSS certification, and 99.995% uptime to protect guest and payment data."
    },
    {
      _key: "item3",
      icon: {
        asset: {
          _id: "image-01b147ba46e79792c916d93e3f53bab689443e01-64x64-svg",
          url: "https://cdn.sanity.io/images/rh0t6x75/production/01b147ba46e79792c916d93e3f53bab689443e01-64x64.svg",
          metadata: {
            dimensions: {
              width: 64,
              height: 64
            }
          }
        }
      },
      title: "Robust roadmap",
      text: "We’re constantly adding features that fuel growth, whether it’s innovative AI tools or improvements based on your feedback."
    }
  ],
  stats: [
    {
      _key: "stat1",
      figure: "$5B transactions",
      label: "processed in the last 12 months"
    },
    {
      _key: "stat2",
      figure: "165m guests",
      label: "served annually through the platform"
    },
    {
      _key: "stat3",
      figure: "8m bookings",
      label: "created every month"
    },
    {
      _key: "stat4",
      figure: "30+ countries",
      label: "supported across every timezone"
    }
  ]
};

export const closingForm: StoryClosingProps = {
  _type: "storyClosingBlock",
  _key: "closing",
  eyebrow: "Want to know what your guests really think?",
  heading: "Download the 2026 Pulse Report",
  text: "We’re committed to connecting operators with the latest industry intelligence. The 2026 Pulse Report surveys 1,500 guests to uncover what drives bookings, repeat visits, and expectations in a rapidly changing landscape. Get your copy and supercharge your strategy today.",
  action: "form",
  form: {
    _id: "hubspotForm-pulse-2026",
    name: "Report / 2026 Pulse Report",
    portalId: "3375779",
    formId: "f5404897-7beb-420e-a376-70e70a462c23",
    region: "na1"
  },
  thanksMessage: "Thanks for registering to receive a copy of the 2026 Pulse Report! We hope you enjoy the report. If you'd like help putting any of the insights into practice, the ROLLER team is here to help."
};

export const closingButton: StoryClosingProps = {
  _type: "storyClosingBlock",
  _key: "closing",
  heading: "Take the next step with ROLLER.",
  text: "Purpose-built for growing attractions businesses, ROLLER is a cloud-based solution that replaces multiple tools needed to operate effectively and deliver better guest experiences.",
  action: "button",
  button: {
    label: "Get started now",
    href: "/get-started",
    openInNewTab: false
  }
};

export const summary = {
  _type: "storySummary",
  _key: "summary",
  label: "Summary",
  summary: "Scaling to 19 venues is only possible when your tech keeps up. Area 51 needed one platform that could run every location the same way, keep party revenue flowing, and make opening a new venue feel routine. With ROLLER, they found it.\n\n15,000 guests in two weeks. Staff operational in minutes. 136 party bookings before opening day. New venues live with a few clicks. It’s all possible when your tech is built to grow with you.",
  facts: [
    {
      _type: "storySummaryFact",
      _key: "fact1",
      icon: "globe",
      value: "Australia"
    },
    {
      _type: "storySummaryFact",
      _key: "fact2",
      icon: "venue",
      value: "FEC"
    },
    {
      _type: "storySummaryFact",
      _key: "fact3",
      icon: "pin",
      value: "19 venues"
    }
  ],
  logo: {
    asset: {
      _id: "image-eaa25ac166633e04a9c195bad1ac3142ffd2a677-85x85-svg",
      url: "https://cdn.sanity.io/images/rh0t6x75/production/eaa25ac166633e04a9c195bad1ac3142ffd2a677-85x85.svg",
      metadata: {
        dimensions: {
          width: 85,
          height: 85
        }
      }
    }
  },
  logoAlt: "Area 51",
  customerDescription: "Area 51 is Australia’s fastest-growing family entertainment center. They operate venues across multiple states, with a mission to build the best indoor playgrounds in the country.",
  jumpLinks: [
    {
      _type: "storySummaryJumpLink",
      _key: "jump1",
      anchorId: "problem",
      label: "The Challenge for Area 51"
    },
    {
      _type: "storySummaryJumpLink",
      _key: "jump2",
      anchorId: "why-us",
      label: "Why Area 51 chose ROLLER"
    },
    {
      _type: "storySummaryJumpLink",
      _key: "jump3",
      anchorId: "solution",
      label: "How ROLLER helps Area 51"
    }
  ]
};
