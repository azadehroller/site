export * from './options';

import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type { FeatureIndustrySelectorCardStyle, FeatureIndustrySelectorPadding } from './options';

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

/** The referenced global Feature Industry List document, projected. */
export interface FeatureIndustryList {
  _id?: string;
  _type?: string;
  title?: string;
  industries?: FeatureIndustryItem[] | null;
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
  /** Default or compact (see FEATURE_INDUSTRY_SELECTOR_CARD_STYLES). */
  cardStyle?: FeatureIndustrySelectorCardStyle;
  documentId?: string;
  documentType?: string;
}
