export * from './options';

import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type {
  FeatureCategoriesBackground,
  FeatureCategoriesGroupLayout,
  FeatureCategoriesPadding,
} from './options';

export interface FeatureCategoriesCard {
  _key?: string;
  /** 64 x 64 icon. Empty alt = decorative (the title names the feature), as on live. */
  icon?: StandaloneTwoColumnImage | null;
  /** Always an H4 (under the group's H3). */
  title?: string;
  text?: string;
  /** e.g. "Read more about cashless wallets". Shown only with a link. */
  linkLabel?: string;
  /** Full URL or site path. */
  linkHref?: string;
}

export interface FeatureCategoriesGroup {
  _key?: string;
  /** Optional id so menus can link to the group, e.g. /features#serve-your-guests. */
  anchorId?: string;
  eyebrow?: string;
  /** Always an H3. */
  heading?: string;
  text?: string;
  layout?: FeatureCategoriesGroupLayout;
  /** Phones only: hide the cards behind "Show more". Unset means on. */
  collapseOnPhones?: boolean | null;
  cards?: FeatureCategoriesCard[] | null;
}

export interface FeatureCategoriesProps {
  _type?: 'featureCategoriesBlock';
  _key?: string;
  eyebrow?: string;
  /** Always an H2. */
  heading?: string;
  groups?: FeatureCategoriesGroup[] | null;
  background?: FeatureCategoriesBackground;
  paddingTop?: FeatureCategoriesPadding;
  paddingBottom?: FeatureCategoriesPadding;
  documentId?: string;
  documentType?: string;
}
