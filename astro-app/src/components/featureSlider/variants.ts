export * from './options';

import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';
import type {
  FeatureSliderBackground,
  FeatureSliderHeadingSize,
  FeatureSliderPadding,
  FeatureSliderSlidesGap,
  FeatureSliderTextSize,
} from './options';

/** One slide: a wide image (with alt text) and the tab shown under the slider. */
export interface FeatureSliderSlide {
  _key?: string;
  /** Wide screenshot (live 1248 x 520). Alt text is required. */
  image?: StandaloneTwoColumnImage | null;
  /** Tab title (red); also the label of the button that shows this slide. */
  title?: string;
  /** Tab text (navy). */
  text?: string;
  /** Arrow link under the tab text. Shown only with both a label and a link. */
  linkLabel?: string;
  /** Full URL or site path. */
  linkHref?: string;
}

export interface FeatureSliderProps {
  _type?: 'featureSliderBlock';
  _key?: string;
  eyebrow?: string;
  /** Always an H2. */
  heading?: string;
  text?: string;
  slides?: FeatureSliderSlide[] | null;
  background?: FeatureSliderBackground;
  headingSize?: FeatureSliderHeadingSize;
  textSize?: FeatureSliderTextSize;
  slidesGap?: FeatureSliderSlidesGap;
  paddingTop?: FeatureSliderPadding;
  paddingBottom?: FeatureSliderPadding;
  documentId?: string;
  documentType?: string;
}
