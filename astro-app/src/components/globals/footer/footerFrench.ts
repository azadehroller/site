/**
 * The French footer of live's /fr/ pages (/fr/commencer), kept in code until
 * localisation is decided: the Footer document in Sanity is English only.
 * Links go to the English pages, as on live.
 */
import type { FooterGlobal } from '../../../sanity/types';
import {
  FOOTER_FALLBACK,
  FOOTER_LABELS,
  FOOTER_PHONE_ICON,
  ICON_GET_STARTED,
  ICON_PRICING,
  link,
  type FooterLabels,
} from './footerContent';

export const FOOTER_FRENCH: FooterGlobal = {
  _type: 'footerGlobal',
  _id: 'footerGlobal.french',
  newsletterTitle: 'Abonnez-vous à notre newsletter',
  newsletterDescription:
    'Recevez du contenu pédagogique gratuit, des conseils sectoriels et les dernières mises à jour produit pour vous aider à développer votre site.',
  quickLinks: [
    { label: 'Tarifs', url: '/pricing', icon: ICON_PRICING },
    { label: 'Demander une démo', url: '/get-started', icon: ICON_GET_STARTED },
    {
      label: 'Contacter le support',
      url: 'https://mysupport.roller.software/docs/contact-roller-support',
      icon: FOOTER_PHONE_ICON,
    },
    { label: "Contacter l'équipe commerciale", url: 'tel:+447426441542', icon: FOOTER_PHONE_ICON },
  ],
  columns: [
    {
      title: 'Fonctionnalités',
      links: [
        link('Système de billetterie en ligne', '/features/online-ticket-system'),
        link('Point de vente', '/features/pos'),
        link('CRM', '/features/crm-experience'),
        link('Fêtes et réservations de groupe', '/features/party-booking-software'),
        link('Avis des visiteurs', '/features/guest-feedback-software'),
        link('Abonnements', '/features/membership-management-software'),
        link('Décharges de responsabilité', '/features/digital-waiver-software'),
        link('Bornes en libre-service', '/features/self-service-ticketing-kiosk'),
        link('Rapports', '/features/point-of-sale-reports'),
        link('Intégrations et API', '/features/api-integrations'),
        link('ROLLER Payments', '/features/payment-processing-software'),
        link('Cartes cadeaux', '/features/giftcard'),
        link('HQ', '/features/multi-venue-management'),
        link('Matériel', 'https://hardware.roller.software/', true),
      ],
    },
    {
      title: 'Secteurs',
      links: [
        link('Parcs de trampolines', '/industries/trampoline-parks-software'),
        link('Centres de divertissement', '/industries/family-entertainment-center-software'),
        link("Parcs d'attractions et parcs à thème", '/industries/amusement-and-theme-parks-software'),
        link('Parcs aquatiques', '/industries/water-parks-management-software'),
        link('Musées', '/industries/museums-software'),
        link('Parcs animaliers', '/industries/zoos-management-software'),
        link("Parcs de wakeboard et d'aquaparcs", '/industries/wake-and-aqua-parks-management-software'),
        link('Escalade', '/industries/climbing-gyms-software'),
        link('Centres de loisirs', '/industries/playground-software'),
        link('Patin à roulettes', '/industries/skating-rink-software'),
      ],
    },
    {
      title: 'Entreprise',
      links: [
        link('À propos de nous', '/about-us'),
        link('Carrières', '/people-and-culture/careers-jobs'),
        link('Nos valeurs', '/about-us/values'),
        link('Devenir partenaire de ROLLER', '/partner-program'),
        link("Partenaires d'intégration", '/integrations'),
        link('Partenaires de services', '/partners'),
        link('Sécurité', '/security'),
      ],
    },
    {
      title: 'Ressources',
      links: [
        link('Blog', '/blog'),
        link('ROLLER Academy', 'https://academy.roller.software/', true),
        link('Vidéos de démonstration', '/demo'),
        link('The Guest Experience Show', '/the-guest-experience-show'),
        link('Témoignages clients', '/blog/tag/customer-stories'),
      ],
    },
    {
      title: 'Support',
      links: [
        link('Contacter le support', '/support'),
        link("Centre d'aide", 'https://mysupport.roller.software'),
        link('Documentation API', 'https://docs.roller.app/'),
      ],
    },
  ],
  copyrightText: 'ROLLER',
  legalLinks: [
    link("Conditions d'utilisation", '/master-terms'),
    link('Politique de confidentialité', '/privacy-policy'),
  ],
  socialText: 'Apprenez à nous connaître',
  socialLinks: FOOTER_FALLBACK.socialLinks,
};

export const FOOTER_LABELS_FRENCH: FooterLabels = {
  ...FOOTER_LABELS,
  newsletterFormId: '2a38c611-0485-42fe-9182-ab376710fc31',
  emailField: 'Adresse e-mail',
  navigation: 'Pied de page',
  legal: 'Mentions légales',
  cookies: 'Paramètres des cookies',
  newTab: "(s'ouvre dans un nouvel onglet)",
  follow: 'Suivez-nous sur',
};
