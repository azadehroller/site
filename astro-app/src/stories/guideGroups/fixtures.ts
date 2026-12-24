import type { GuideGroupsGroup, GuideGroupsProps } from '@components/guideGroups/variants';

/*
 * Live roller.software/industries/family-entertainment-centers guides
 * (December 2026): copy verbatim, long excerpts shortened. Images are the
 * Sanity assets of the page (Sanity CDN).
 */

const cdn = 'https://cdn.sanity.io/images/rh0t6x75/production';

const paragraph = (text: string): GuideGroupsGroup['text'] => [
  { _type: 'block', _key: 'p1', style: 'normal', markDefs: [], children: [{ _type: 'span', _key: 's1', marks: [], text }] },
];

export const fecGuideGroups: GuideGroupsGroup[] = [
  {
    _key: "i7Group1",
    label: "BOOST REVENUE",
    headline: "Want to earn more without doing more? Start here for simple ways to grow your FEC’s bottom line",
    guideType: "report",
    text: paragraph("Looking to earn more without overhauling your entire operation? These guides are packed with practical strategies to increase per-guest spend, attract new visitors, and turn everyday moments into new revenue opportunities."),
    icon: { asset: { url: `${cdn}/dfe813f93479bef7ca8232ebdc76b4960dbc5f91-124x124.svg` } },
    guides: [
      {
        _key: "i7Guide1x1",
        title: "5 Profit-Boosting Strategies for Your Family Entertainment Center",
        excerpt: "Running a successful Family Entertainment Center (FEC) requires a blend of creativity and business acumen. While your center might already have a range of attractions, there's always room to increase your revenue potential.",
        href: "/blog/profit-boosting-strategies",
        image: { asset: { url: `${cdn}/3eb458557b469a62c536fef775e14a67ec022535-3200x1600.png` } },
      },
      {
        _key: "i7Guide1x2",
        title: "Maximize Revenue with Smart Upselling: A Comprehensive Guide for Attraction Venues",
        excerpt: "Upselling is one of the most effective ways for attractions and entertainment venues to boost revenue and enhance the guest experience. Gone are the days of solely relying on face-to-face upselling at the checkout counter.",
        href: "/blog/maximize-revenue-with-smart-upselling",
        image: { asset: { url: `${cdn}/3140a33abe64f6df3f8e23c5f9155ff1cd160a4e-1600x940.png` } },
      },
      {
        _key: "i7Guide1x3",
        title: "Top Concession Stand Foods: Bestselling Food and Drinks for Maximum Profit",
        excerpt: "Concession stands are more than just a place to grab a snack, they’re a key driver of revenue and guest satisfaction. The best concession stand foods are high-margin, easy to prepare, and universally appealing. But today’s guests expect more than just the basics.",
        href: "/blog/concession-stand-foods",
        image: { asset: { url: `${cdn}/265ede34e78d4a9fabb533f5f0c2ebe55d9953fd-1600x940.jpg` } },
      },
      {
        _key: "i7Guide1x4",
        title: "13 Unique and Profitable Family Entertainment Business Ideas",
        excerpt: "Looking for profitable family entertainment business ideas? You’re not alone. As the demand for fun, engaging, and tech-friendly attractions continues to grow, entrepreneurs and venue owners are searching for creative ways to bring families together—and turn a strong profit doing it.",
        href: "/blog/family-entertainment-business-ideas",
        image: { asset: { url: `${cdn}/89b4b8c901887f9284e917a97fbb06e3ff80d616-3200x1600.png` } },
      },
    ],
  },
  {
    _key: "i7Group2",
    label: "OPEN A NEW VENUE",
    headline: "Starting a new family entertainment venue? We’ve got your back",
    guideType: "article",
    text: paragraph("Thinking about starting an FEC? These step-by-step guides walk you through everything from planning and licensing to startup costs and equipment. Whether you’re launching an indoor playground or a full-scale go-kart venue, you’ll find actionable advice to get up and running with confidence."),
    icon: { asset: { url: `${cdn}/98cf20a36ad174da6208fb09f6bd9f3214d7a3fc-124x124.svg` } },
    guides: [
      {
        _key: "i7Guide2x1",
        title: "How to Start a Family Entertainment Business",
        excerpt: "A family entertainment center (FEC) is a place that provides a variety of games, attractions, and activities designed to cater to a diverse range of age groups and families.",
        href: "/blog/tag/venue-management/how-to-start-a-family-entertainment-buiness",
        image: { asset: { url: `${cdn}/cc84dfee22c82d5f264e32ed7a17b5be94d22dd7-3200x1600.png` } },
      },
      {
        _key: "i7Guide2x2",
        title: "How to Open an Indoor Playground: Costs, Profits and Steps to Success",
        excerpt: "Are you passionate about creating a fun, safe space for kids to play, learn, and explore—but not sure where to start? Opening an indoor playground can be an exciting and rewarding business opportunity, offering a reliable, year-round attraction for families, schools, and community groups.",
        href: "/blog/open-indoor-playground",
        image: { asset: { url: `${cdn}/1070354f913516d5ce1e0959dce99616526ac417-3200x1600.webp` } },
      },
      {
        _key: "i7Guide2x3",
        title: "How To Open a Roller Skating Rink: A Step-By-Step Guide for Entrepreneurs",
        excerpt: "Thinking about starting a roller rink? You're not alone. Roller skating is experiencing a powerful resurgence, fueled by nostalgia, fitness trends, and the universal appeal of good old-fashioned fun.",
        href: "/blog/open-a-roller-skating-rink",
        image: { asset: { url: `${cdn}/170258046ceab2c9f298b4451326c1c3821e7761-3200x1600.png` } },
      },
      {
        _key: "i7Guide2x4",
        title: "How to Open a Trampoline Park: Costs, Equipment, and Business Plans",
        excerpt: "Thinking about opening a trampoline park? You're not alone. With the industry booming and consumer demand for active entertainment on the rise, now is a great time to jump into this business.",
        href: "/blog/tag/trampoline-parks/how-to-open-a-trampoline-park",
        image: { asset: { url: `${cdn}/cfbe6c5186b3ff1e316ba1e6ffa3022a865bf9b7-1600x940.jpg` } },
      },
    ],
  },
  {
    _key: "i7Group3",
    label: "SMARTER PARTY OPERATIONS",
    headline: "Make party bookings easier, more profitable, and a lot more fun",
    guideType: "article",
    text: paragraph("Birthday parties are one of the biggest revenue drivers for family entertainment centers, and they can be one of the most rewarding when done right. Explore how to design standout party packages, streamline operations with tech, and create experiences guests rave about."),
    icon: { asset: { url: `${cdn}/600856ef9083f8fe270b9f571dc017e3de9b32cd-124x124.svg` } },
    guides: [
      {
        _key: "i7Guide3x1",
        title: "Party Packages That Pop: Designing Irresistible Offerings for Family Entertainment Centers",
        excerpt: "Creating memorable party experiences is at the heart of any successful family entertainment center (FEC). Well-crafted party packages ensure that guests have a fantastic time while driving repeat business and enhancing your venue’s reputation.",
        href: "/blog/party-packages-that-pop",
        image: { asset: { url: `${cdn}/5a1a42c5e26c0ceda87c4d231880d18f070b65e1-3200x1872.png` } },
      },
      {
        _key: "i7Guide3x2",
        title: "The Power of Party Bookings: Insights from the 2025 Attractions Industry Benchmark Report",
        excerpt: "Parties are more than just celebrations, they’re also a powerful revenue driver and guest retention tool for your venue. Whether it’s birthday celebrations, corporate events, or special gatherings, these bookings bring in higher spending guests and more repeat visits, making them a key growth opportunity for attractions.",
        href: "/blog/party-booking-insights-from-the-2025-attractions-industry-benchmark-report",
        image: { asset: { url: `${cdn}/fb17b919faed8526548f6dc8c4b974d16069d5c3-1600x940.png` } },
      },
      {
        _key: "i7Guide3x3",
        title: "Take the Stress Out of Party Planning with Self-Service Tools",
        excerpt: "Planning a party should be fun, not just another task on the to-do list, or worse, a game of phone tag and unanswered emails. Today’s party hosts expect the freedom to book and manage their celebration when it suits them, which is why self-service experiences are becoming essential.",
        href: "/blog/self-service-party-management",
        image: { asset: { url: `${cdn}/79b7bd436d4e278c220f847e38568d9dfc28a5fc-1600x936.png` } },
      },
      {
        _key: "i7Guide3x4",
        title: "Want to Increase Party Bookings? Be Sure to Invite ROLLER Analytics",
        excerpt: "Running a business without data is like trying to solve a puzzle without all the pieces. ROLLER's Analytics feature, developed in partnership with Google BigQuery, provides those missing pieces, giving you a complete picture of your venue's performance and guest interactions.",
        href: "/blog/increase-party-bookings-roller-analytics",
        image: { asset: { url: `${cdn}/fb284411fb648b062cd8f50e2e4d9a47c17cb36d-3200x1872.png` } },
      },
    ],
  },
  {
    _key: "i7Group4",
    label: "GUEST EXPERIENCE",
    headline: "Elevate the guest journey from entry to exit",
    guideType: "article",
    text: paragraph("Delivering an exceptional guest experience doesn’t have to mean more work. These resources show how to use self-service tools, automation, and thoughtful design to reduce friction, increase satisfaction, and keep visitors coming back."),
    icon: { asset: { url: `${cdn}/b0cd02cbb2c6c35fbde7763c5df3b8509c9152f7-124x124.svg` } },
    guides: [
      {
        _key: "i7Guide4x1",
        title: "Save Time with ROLLER’s Must-Have Self-Service Guest Experiences",
        excerpt: "Self-service options aren’t just a nice-to-have, they’re something consumers expect. In fact, 88% of online shoppers prefer using self-service options. So, now is the time to incorporate self-service functionality into your venue to take pressure off your staff and elevate your guest experience.",
        href: "/blog/must-have-self-service-guest-experiences",
        image: { asset: { url: `${cdn}/e10f154b8403f9d503898ba7e8d76edd6440f4f6-3200x1600.png` } },
      },
      {
        _key: "i7Guide4x2",
        title: "Understaffing Challenges: Strategies for Venue Management Success",
        excerpt: "Have you ever found yourself at a restaurant or venue with long lines, grumbling guests, and stressed-out employees? Chances are that the negative parts of that experience are what stood out. A common cause for such occurrences comes down to a recurring problem: understaffing.",
        href: "/blog/understaffing-challenges",
        image: { asset: { url: `${cdn}/7869e8899c76e24b99cc4ecfa130ed979badaa6e-3200x1600.png` } },
      },
      {
        _key: "i7Guide4x3",
        title: "How to Streamline Your Venue with QR Codes: A Complete Guide to Automation",
        excerpt: "Venues are constantly seeking new ways to improve guest experience while optimizing operations. QR codes, a simple yet powerful technology, have emerged as a versatile solution, helping venues automate processes from food and beverage (F&B) ordering, ticket purchases, guest waivers, and parking management.",
        href: "/blog/how-to-use-qr-codes-to-streamline-your-venue",
        image: { asset: { url: `${cdn}/d4bb1fc5f3aa56a221a815a60dc42c7ba0428190-1600x936.png` } },
      },
      {
        _key: "i7Guide4x4",
        title: "What is Customer Care? Why It’s Important and Best Practices",
        excerpt: "In business, it's the unexpected gestures that often leave lasting impressions. For instance, the day could be disappointing when a theme park attraction unexpectedly closes. Yet, when staff quickly step in, offering complimentary refreshments or fast passes to other rides, frustration turns into gratitude.",
        href: "/blog/what-is-customer-care",
        image: { asset: { url: `${cdn}/8a9cee96b78267a045f4842e150a0451f2950902-3200x1600.png` } },
      },
    ],
  },
];

export const fecGuideGroupsProps: GuideGroupsProps = {
  _type: 'guideGroupsBlock',
  _key: 'fecGuides',
  groups: fecGuideGroups,
  paddingTop: 'none',
  paddingBottom: 'default',
};
