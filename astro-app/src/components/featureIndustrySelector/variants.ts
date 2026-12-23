export * from './options';

import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type {
  FeatureIndustrySelectorBackground,
  FeatureIndustrySelectorCardStyle,
  FeatureIndustrySelectorPadding,
} from './options';

/** One industry in a Feature Industry List: icon, label and the page it opens. */
export interface FeatureIndustryItem {
  _key?: string;
  /** Visible label; also the link text. */
  label?: string;
  /** Decorative icon (the label names the link), rendered with empty alt. */
  icon?: StandaloneTwoColumnImage | null;
  /** Full URL or site path. */
  href?: string;
}

/** Optional link under the list, e.g. "See all features" → /features. */
export interface FeatureIndustryListClosingLink {
  label?: string;
  /** Full URL or site path. */
  href?: string;
}

/** The referenced global Feature Industry List document, projected. */
export interface FeatureIndustryList {
  _id?: string;
  _type?: string;
  title?: string;
  industries?: FeatureIndustryItem[] | null;
  closingLink?: FeatureIndustryListClosingLink | null;
}

export interface FeatureIndustrySelectorProps {
  _type?: 'featureIndustrySelectorBlock';
  _key?: string;
  eyebrow?: string;
  /** Always an H2. */
  heading?: string;
  text?: string;
  /** Below 768px: visually hidden select label and its placeholder option. */
  pickerLabel?: string;
  /** Below 768px: the button that opens the chosen industry. */
  buttonLabel?: string;
  industryList?: FeatureIndustryList | null;
  /** Decorative section background (wave or polygon image); no alt text. */
  backgroundImage?: StandaloneTwoColumnImage | null;
  paddingTop?: FeatureIndustrySelectorPadding;
  paddingBottom?: FeatureIndustrySelectorPadding;
  /** Default, compact, feature links or dark (see FEATURE_INDUSTRY_SELECTOR_CARD_STYLES). */
  cardStyle?: FeatureIndustrySelectorCardStyle;
  /** Dark card only: decorative illustration under the text from 1024px; no alt text. */
  sideGraphic?: StandaloneTwoColumnImage | null;
  /** Section colour behind the card (a background image sits on top). */
  background?: FeatureIndustrySelectorBackground;
  documentId?: string;
  documentType?: string;
}
