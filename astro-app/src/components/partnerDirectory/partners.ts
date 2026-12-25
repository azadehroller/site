/** Turns stored partners into cards, in the order of the "Tier" sort. */
import { cleanStega } from '@utils/stega';
import { PRODUCTION_BASE } from '@utils/host';
import type { DirectoryPartner } from './variants';
import {
  PARTNER_FILTERS,
  PARTNER_PROFILE_SLUG_PATTERN,
  PARTNER_TAGGED_STATUS,
  PARTNER_TIERS,
  partnerTierRank,
} from './options';

/** `param:value`, one per filter option of a partner. */
export const filterToken = (param: string, value: string): string => `${param}:${value}`;

export function buildPartnerCards(partners: readonly DirectoryPartner[]) {
  return partners
    .flatMap((partner) => {
      const cleanName = cleanStega(partner.name);
      const slug = cleanStega(partner.profileSlug);
      if (!cleanName || !PARTNER_PROFILE_SLUG_PATTERN.test(slug)) return [];

      const tierValue = cleanStega(partner.tier);
      const matches = PARTNER_FILTERS.flatMap(({ field, param, options }) => {
        const values = new Set((partner[field] ?? []).map(cleanStega));
        return options
          .filter((option) => values.has(option.value))
          .map((option) => ({ title: option.title, token: filterToken(param, option.value) }));
      });
      const tagToken = filterToken('integration-status', PARTNER_TAGGED_STATUS);

      return [{
        id: partner._id,
        name: partner.name,
        cleanName,
        /** Profile pages stay on PartnerPage, so the address is always the live one. */
        href: `${PRODUCTION_BASE}/integrations/partner/${slug}`,
        rank: partnerTierRank(tierValue),
        position: partner.position ?? Number.POSITIVE_INFINITY,
        tier: PARTNER_TIERS.find((tier) => tier.value === tierValue)?.title,
        tag: matches.find((match) => match.token === tagToken)?.title,
        verified: partner.verified === true,
        logo: partner.logo,
        text: partner.text,
        tokens: matches.map((match) => match.token),
        search: [cleanName, cleanStega(partner.text), ...(partner.keywords ?? []).map(cleanStega), ...matches.map((match) => match.title)]
          .join(' ')
          .toLowerCase(),
      }];
    })
    .sort((a, b) =>
      a.rank - b.rank
      || (a.position === b.position ? 0 : a.position - b.position)
      || a.cleanName.localeCompare(b.cleanName, 'en'));
}
