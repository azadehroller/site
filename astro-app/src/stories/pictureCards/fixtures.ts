/** Copy and images from the live page (roller.software), read 2026-12-25. */

export const offerCardsProps = {
  "_key": "pProgoffer4",
  "_type": "pictureCardsBlock",
  "style": "offer",
  "paddingTop": "small",
  "paddingBottom": "none",
  "cards": [
    {
      "_key": "pProgc5",
      "_type": "pictureCardsCard",
      "image": {
        "_type": "image",
        "alt": "Integration partner logos, including Klaviyo and Campaign Monitor",
        "asset": {
          "url": "https://www.roller.software/hubfs/Tech%20partner.png"
        }
      },
      "title": "Integration partner",
      "text": "Integrate with ROLLER as a technology partner to give our shared customers the tools they need for smoother operations and enhanced experiences.",
      "button": {
        "label": "Become a partner",
        "href": "/partners/integration",
        "openInNewTab": false
      },
      "link": {
        "label": "View directory",
        "href": "/integrations",
        "openInNewTab": false
      }
    },
    {
      "_key": "pProgc6",
      "_type": "pictureCardsCard",
      "image": {
        "_type": "image",
        "alt": "Service partner logos, including Best American and Next Level Parks",
        "asset": {
          "url": "https://www.roller.software/hubfs/Service%20partner-2.png"
        }
      },
      "title": "Service partner",
      "text": "Partner with ROLLER as an agency or service partner to grow your network, earn rewards, and further support the attractions industry.",
      "button": {
        "label": "Become a partner",
        "href": "/partners/service",
        "openInNewTab": false
      },
      "link": {
        "label": "View directory",
        "href": "/partners",
        "openInNewTab": false
      }
    }
  ]
};

export const featureCardsProps = {
  "_key": "pQubihow11",
  "_type": "pictureCardsBlock",
  "style": "feature",
  "anchorId": "unifying-the-guest-experience",
  "heading": "How the solution works",
  "text": "Conqueror ROLLER helps bowling operators save time, sell more lanes and give guests a smoother visit. Here's how.",
  "paddingTop": "default",
  "paddingBottom": "default",
  "cards": [
    {
      "_key": "pQubic12",
      "_type": "pictureCardsCard",
      "image": {
        "_type": "image",
        "alt": "Booking check-in screen that starts the guest’s bowling lane",
        "asset": {
          "url": "https://www.roller.software/hubfs/ui-frame%20(4).webp"
        }
      },
      "title": "Faster check-ins, less admin",
      "text": "Guests book and enter their details online, and a single check-in at ROLLER POS activates their lanes in Conqueror X."
    },
    {
      "_key": "pQubic13",
      "_type": "pictureCardsCard",
      "image": {
        "_type": "image",
        "alt": "Lane statuses such as available and in play, synced with ROLLER",
        "asset": {
          "url": "https://www.roller.software/hubfs/ui-frame%20(8).webp"
        }
      },
      "title": "Real-time lane and booking sync",
      "text": "ROLLER mirrors your Conqueror X lane setup in real time, so availability always reflects the lanes you can actually sell."
    },
    {
      "_key": "pQubic14",
      "_type": "pictureCardsCard",
      "image": {
        "_type": "image",
        "alt": "Dashboard with revenue per lane hour, repeat visit rate, and lane utilization",
        "asset": {
          "url": "https://www.roller.software/hubfs/ui-frame%20(9).webp"
        }
      },
      "title": "Cleaner data, clearer decisions",
      "text": "All your data in one place, so you can see what's driving revenue, what brings guests back, and where to focus next."
    },
    {
      "_key": "pQubic15",
      "_type": "pictureCardsCard",
      "image": {
        "_type": "image",
        "alt": "Checkout screen for adding extra time and drinks",
        "asset": {
          "url": "https://www.roller.software/hubfs/ui-frame%20(10).webp"
        }
      },
      "title": "More ways to spend, more reasons to return",
      "text": "Add-ons and upsells at checkout and at the lane grow spend per visit, while memberships, loyalty points, and personalized offers bring guests back."
    }
  ]
};

/** Live /fr/commencer, the opening section. */
export const largeHeadingCardsProps = {
  _key: 'frCommencerCards',
  _type: 'pictureCardsBlock' as const,
  style: 'feature' as const,
  headingSize: 'large' as const,
  headingLevel: 'h1' as const,
  heading: 'Faites progresser votre site grâce à un logiciel de réservation plus intelligent',
  text: "Des transactions plus rapides à la vente incitative plus intelligente, en passant par une gestion multisite plus fluide et une meilleure expérience visiteur, la solution de réservation tout-en-un de ROLLER répond aux défis quotidiens de la gestion d'une attraction tout en créant de nouvelles opportunités de croissance.",
  button: { label: 'Voir ROLLER en action', href: '#demande' },
  cards: [
    {
      _key: 'digital',
      image: { asset: { url: 'https://www.roller.software/hubfs/image%2091%20copy.webp', metadata: { dimensions: { width: 1280, height: 920 } } }, alt: '' },
      title: 'Créez des expériences digitales que vos visiteurs adoreront',
      text: "Offrez à vos visiteurs l'expérience qu'ils attendent grâce à des outils de réservation modernes tels que la commande mobile, les portefeuilles numériques et les agents IA.",
    },
    {
      _key: 'upsell',
      image: { asset: { url: 'https://www.roller.software/hubfs/image%2089%20(1).webp', metadata: { dimensions: { width: 1280, height: 920 } } }, alt: '' },
      title: 'Transformez chaque réservation en opportunité de vente',
      text: 'Maximisez la valeur du panier en intégrant des options complémentaires au parcours de paiement, pour que vos visiteurs puissent facilement ajouter des extras lors de la réservation.',
    },
    {
      _key: 'multisite',
      image: { asset: { url: 'https://www.roller.software/hubfs/image%2090%20copy.webp', metadata: { dimensions: { width: 1280, height: 920 } } }, alt: '' },
      title: 'Connectez tous vos établissements via une seule plateforme',
      text: 'Faites revenir vos clients grâce aux abonnements, cartes cadeaux et réductions dans tous vos établissements — avec, en plus, une vue d’ensemble des performances de votre groupe.',
    },
    {
      _key: 'checkout',
      image: { asset: { url: 'https://www.roller.software/hubfs/image%2088%20copy.webp', metadata: { dimensions: { width: 1280, height: 920 } } }, alt: '' },
      title: "Offrez à vos visiteurs un moyen d'achat plus rapide et plus simple",
      text: "Réduisez l'abandon de panier et simplifiez chaque transaction grâce à des options de paiement pratiques et une réservation en ligne simplifiée",
    },
  ],
};
