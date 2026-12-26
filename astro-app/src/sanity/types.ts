import type { PortableTextBlock } from "@portabletext/types";
import type { Slug } from "@sanity/types";
import type { StandaloneTwoColumnProps } from "../components/standaloneTwoColumn/variants";
import type { CardsCarouselProps } from "../components/cardsCarousel/variants";
import type { LogoCarouselProps } from "../components/logoCarousel/variants";
import type { CtaBannerProps } from "../components/ctaBanner/variants";
import type { BookingFormProps } from "../components/bookingForm/variants";
import type { TrustedByProps } from "../components/trustedBy/variants";
import type { StatsRowProps } from "../components/statsRow/variants";
import type { FaqBlockProps } from "../components/faqBlock/variants";
import type { CtaBandProps } from "../components/ctaBand/variants";
import type { CardGridProps } from "../components/cardGrid/variants";
import type { StandaloneOneColumnProps } from "../components/standaloneOneColumn/variants";
import type { ComparisonListProps } from "../components/comparisonList/variants";
import type { LegalNoticeProps } from "../components/legalNotice/variants";
import type { GatedContentProps } from "../components/gatedContent/variants";
import type { EmbedBlockProps } from "../components/embed/options";
import type { ImageBandProps } from "../components/imageBand/variants";
import type { ReportHeroProps } from "../components/reportHero/variants";
import type { EventAgendaProps, EventPartnerCardsProps, EventSignupProps } from "../components/event/variants";
import type { FormSectionProps, PeopleBlockProps, WebinarHeroProps } from "../components/webinar/variants";
import type {
  LaunchFeatureProps,
  LaunchHeroProps,
  LaunchReleasesProps,
  LaunchReportsProps,
  LaunchUpdatesProps,
} from "../components/launch/variants";
import type { FeatureCategoriesProps } from "../components/featureCategories/variants";
import type { BenefitListProps } from "../components/benefitList/variants";
import type { PlanSummaryProps } from "../components/planSummary/variants";
import type { VideoHeroProps } from '../components/videoHero/variants';
import type { StorySummaryProps } from '../components/storySummary/variants';
import type {
  StoryArticleProps,
  StoryClosingProps,
  StoryGalleryProps,
  StoryHeroProps,
  StorySupportProps,
} from '../components/customerStory/variants';
import type { PictureCardsProps } from '../components/pictureCards/variants';
import type { MetricCardsProps } from '../components/metricCards/variants';
import type { EventsListProps } from '../components/eventsList/variants';
import type { PartnerDirectoryProps } from '../components/partnerDirectory/variants';
import type { PhotoStripProps } from '../components/photoStrip/variants';
import type {
  BookingCalendarProps,
  ImageCardsProps,
  MonthlyFeaturesProps,
  RollupBandProps,
  RollupHeroProps,
  StoryStatsProps,
} from '../components/landing/variants';
import type { LetterProps } from '../components/letter/variants';
import type { ContentTabsProps } from '../components/contentTabs/variants';
import type { LocationsProps } from '../components/locations/variants';
import type { OpenPositionsProps } from '../components/openPositions/variants';
import type { ItemListProps } from '../components/itemList/variants';
import type { ServiceTableProps } from '../components/serviceTable/variants';
import type { PricingPlansProps } from '../components/pricingPlans/variants';
import type { GuideGroupsProps } from "../components/guideGroups/variants";
import type { TestimonialCarouselBackground, TestimonialCarouselDesign } from "../components/testimonialCarousel/options";
import type { ReviewBadgesProps } from "../components/reviewBadges/variants";
import type { FeatureIndustrySelectorProps } from "../components/featureIndustrySelector/variants";
import type { FeatureSliderProps } from "../components/featureSlider/variants";
import type { GlobalStatsBackground, GlobalStatsDesign, GlobalStatsPadding } from "../components/globalStats/options";
import type { StandaloneTwoColumnImage } from "../components/standaloneTwoColumn/variants";

// Column content types
export interface TextBlock {
  _type: "textBlock";
  _key?: string;
  label?: string;
  content?: PortableTextBlock[];
}

export interface RotatingTextBlock {
  _type: "rotatingTextBlock";
  _key?: string;
  label?: string;
  eyebrow?: string;
  title: string;
  rotatingText?: { _key?: string; rotatingTextItem: string }[];
  text?: string;
  theme?: 'light' | 'dark' | 'gxscore';
  textAlignment?: 'LEFT' | 'CENTER' | 'RIGHT';
  headingType?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  eyebrowType?: 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  displayType?: '' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 's8';
  textType?: 'xs' | 'sm' | 'base' | 'lg' | '2xl';
  rotatingTextLength?: number;
}

export interface ImageVideoModal {
  _type: "imageVideoModal";
  _key?: string;
  label?: string;
  thumbnail?: {
    asset?: { _ref?: string; url?: string };
    alt?: string;
  };
  videoId: string;
  border?: boolean;
  lightBackgroundShadow?: boolean;
  loading?: 'lazy' | 'eager';
}

export interface ImageBlock {
  _type: "image";
  _key?: string;
  asset?: { _ref?: string; url?: string };
  alt?: string;
}

export interface AdvancedImage {
  _type: "advancedImage";
  _key?: string;
  // Image
  image?: {
    asset?: { _ref?: string; url?: string; metadata?: { dimensions?: { width: number; height: number } } };
  };
  alt?: string;
  caption?: string;
  // Performance
  loading?: 'lazy' | 'eager';
  fetchpriority?: boolean;
  // Dimensions
  responsiveBehavior?: 'fluid' | 'fixed';
  maxWidth?: number;
  customWidth?: number;
  customHeight?: number;
  aspectRatio?: 'original' | '16/9' | '4/3' | '1/1' | '3/2' | '21/9';
  // Button overlay
  showButton?: boolean;
  buttonLink?: string;
  buttonText?: string;
  buttonOpenInNewTab?: boolean;
  // Style
  alignment?: 'left' | 'center' | 'right';
  borderRadius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'blue-light' | 'blue-dark';
  objectFit?: 'contain' | 'cover' | 'fill' | 'none';
}

export interface HeadingCompositionVariant {
  _key?: string;
  variantLabel?: string;
  targetRegions?: string[];
  eyebrow?: string;
  title?: string;
  text?: PortableTextBlock[];
}

export interface HeadingComposition {
  _type: "headingComposition";
  _key?: string;
  // Content
  eyebrow?: string;
  title?: string;
  text?: PortableTextBlock[];
  // A/B Testing
  experimentActive?: boolean;
  variants?: HeadingCompositionVariant[];
  // Styles
  theme?: 'light' | 'dark' | 'gxscore' | 'smb' | 'enterprise' | 'industry_report' | 'industry_report_onlight';
  textAlignment?: 'LEFT' | 'CENTER' | 'RIGHT';
  eyebrowType?: 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  eyebrowStyle?: 'none' | 'red' | 'bright_blue' | 'blue' | 'iris' | 'iris_light' | 'gradient';
  headingType?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  displayType?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 's8';
  textType?: 'xs' | 'sm' | 'base' | 'lg' | '2xl';
  addBorderLine?: boolean;
}

// HubSpot Form types
export interface HubspotForm {
  _type: "hubspotForm";
  _id?: string;
  name?: string;
  portalId?: string;
  formId?: string;
  region?: string;
  description?: string;
}

export interface HubspotFormReference {
  _type: "hubspotFormReference";
  _key?: string;
  form?: HubspotForm;
  theme?: 'light' | 'dark';
}

// IndustrySelector types
export interface IndustryLink {
  href?: string;
  openInNewTab?: boolean;
  noFollow?: boolean;
}

export interface IndustryItem {
  _key?: string;
  icon?: string;
  title?: string;
  link?: IndustryLink;
}

export interface IndustrySelector {
  _type: "industrySelector";
  _key?: string;
  // Heading - uses HeadingComposition type
  heading?: HeadingComposition;
  // Industries
  industries?: IndustryItem[];
  // CTA
  ctaLabel?: string;
  ctaLink?: IndustryLink;
}

// FAQsSelector types
export interface FaqItem {
  _key?: string;
  title?: string;
  content?: string;
}

// Embedded heading data for FAQs (same structure as HeadingComposition but without _type)
export interface FaqsHeadingData {
  eyebrow?: string;
  title?: string;
  text?: PortableTextBlock[];
  theme?: 'light' | 'dark' | 'gxscore' | 'smb' | 'enterprise' | 'industry_report' | 'industry_report_onlight';
  textAlignment?: 'LEFT' | 'CENTER' | 'RIGHT';
  eyebrowType?: 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  eyebrowStyle?: 'none' | 'red' | 'bright_blue' | 'blue' | 'iris' | 'iris_light' | 'gradient';
  headingType?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  displayType?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 's8';
  textType?: 'xs' | 'sm' | 'base' | 'lg' | '2xl';
  addBorderLine?: boolean;
}

export interface FAQs {
  _type: "faqs";
  _key?: string;
  // Embedded HeadingComposition for header
  heading?: FaqsHeadingData;
  // FAQ items
  items?: FaqItem[];
  // FAQ-specific styles (separate from heading styles)
  theme?: 'light' | 'dark';
  expandFirst?: boolean;
}

// Results List types
export interface ResultItem {
  _key?: string;
  icon?: string;
  animationFile?: string;
  title?: string;
  content?: string;
  linkLabel?: string;
  link?: {
    href?: string;
    openInNewTab?: boolean;
    noFollow?: boolean;
  };
}

export interface ResultsList {
  _type: "resultsList";
  _key?: string;
  // Items
  items?: ResultItem[];
  // Optional side image
  image?: {
    asset?: { _ref?: string; url?: string };
  };
  imageAlt?: string;
  // Style options
  theme?: 'light' | 'dark' | 'gxscore';
  // Settings
  useAnimations?: boolean;
}

// Comparison Table types
export interface ComparisonItem {
  _key?: string;
  text?: string;
}

export interface ComparisonColumn {
  _key?: string;
  isCompetitor?: boolean;
  title?: string;
  items?: ComparisonItem[];
}

export interface ComparisonTable {
  _type: "comparisonTable";
  _key?: string;
  columns?: ComparisonColumn[];
}

// Features Pricing Card types
export interface FeaturesPricingFeatureItem {
  _key?: string;
  text?: string;
  tooltip?: string;
}

export interface FeaturesPricingButtonLink {
  href?: string;
  openInNewTab?: boolean;
  noFollow?: boolean;
}

export interface FeaturesPricingCardItem {
  _key?: string;
  title?: string;
  subtitle?: string;
  showDivider?: boolean;
  featuresHeading?: string;
  features?: FeaturesPricingFeatureItem[];
  buttonLabel?: string;
  buttonLink?: FeaturesPricingButtonLink;
}

export interface FeaturesPricingCard {
  _type: "featuresPricingCard";
  _key?: string;
  cards?: FeaturesPricingCardItem[];
  alignment?: 'LEFT' | 'CENTER' | 'RIGHT';
  buttonStyle?: 'primary' | 'secondary' | 'tertiary' | 'ghost';
}

// Features Horizontal Slider types
export interface FeaturesHorizontalSliderSlide {
  _key?: string;
  title?: string;
  content?: string;
  image?: {
    asset?: { _ref?: string; url?: string };
    alt?: string;
  };
  linkLabel?: string;
  link?: {
    href?: string;
    openInNewTab?: boolean;
    noFollow?: boolean;
  };
}

export interface FeaturesHorizontalSlider {
  _type: "featuresHorizontalSlider";
  _key?: string;
  slides?: FeaturesHorizontalSliderSlide[];
  theme?: 'light' | 'dark' | 'gxscore';
  autoplayDelay?: number;
}

// Card Segmentation types
export interface CardSegmentationLink {
  href?: string;
  openInNewTab?: boolean;
  noFollow?: boolean;
}

export interface CardSegmentationItem {
  _key?: string;
  image?: {
    asset?: { _ref?: string; url?: string };
    alt?: string;
  };
  title?: string;
  content?: string;
  linkLabel?: string;
  link?: CardSegmentationLink;
}

export interface CardSegmentation {
  _type: "cardSegmentation";
  _key?: string;
  cards?: CardSegmentationItem[];
  theme?: 'light' | 'dark' | 'gxscore' | 'smb' | 'enterprise';
}

// Industry Selector Global types
export interface IndustrySelectorGlobalLink {
  href?: string;
  openInNewTab?: boolean;
  noFollow?: boolean;
}

export interface IndustrySelectorGlobalItem {
  _key?: string;
  icon?: string;
  title?: string;
  link?: IndustrySelectorGlobalLink;
}

export interface IndustrySelectorGlobal {
  _type: "industrySelectorGlobal";
  _key?: string;
  heading?: HeadingComposition;
  industries?: IndustrySelectorGlobalItem[];
  ctaLabel?: string;
  ctaLink?: IndustrySelectorGlobalLink;
  theme?: 'light' | 'dark';
}

// Industry Selector Global Reference types (references the global document)
export interface IndustrySelectorGlobalDoc {
  _id: string;
  _type: "industrySelectorGlobalDoc";
  heading?: HeadingComposition;
  industries?: IndustrySelectorGlobalItem[];
  ctaLabel?: string;
  ctaLink?: IndustrySelectorGlobalLink;
  theme?: 'light' | 'dark';
}

export interface IndustrySelectorGlobalReference {
  _type: "industrySelectorGlobalReference";
  _key?: string;
  reference?: IndustrySelectorGlobalDoc;
}

// Stats Set Stacked Global types
export interface StatsSetStackedGlobalItem {
  _key?: string;
  statsNumber?: string;
  statsText?: string;
}

export interface StatsSetStackedGlobalDoc {
  _id: string;
  _type: "statsSetStackedGlobalDoc";
  stats?: StatsSetStackedGlobalItem[];
  theme?: 'light' | 'dark';
  numberColor?: string;
  dividerColor?: 'navy-80' | 'white' | 'navy-40';
}

export interface StatsSetStackedGlobalReference {
  _type: "statsSetStackedGlobalReference";
  _key?: string;
  statsSetStackedGlobal?: StatsSetStackedGlobalDoc;
}

// Widget User Review Card types
export interface WidgetUserReviewCardBadge {
  _key?: string;
  image?: {
    asset?: { _ref?: string; _id?: string; url?: string };
  };
  alt?: string;
  link?: string;
}

export interface WidgetUserReviewCard {
  _type: "widgetUserReviewCard";
  _key?: string;
  eyebrow?: string;
  title?: string;
  text?: string;
  badges?: WidgetUserReviewCardBadge[];
  theme?: 'light' | 'dark' | 'gxscore';
  textAlignment?: 'LEFT' | 'CENTER' | 'RIGHT';
  eyebrowType?: 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  headingType?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  displayType?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 's8';
  textType?: 'xs' | 'sm' | 'base' | 'lg' | '2xl';
}

export type ColumnContent = TextBlock | RotatingTextBlock | ImageVideoModal | ImageBlock | AdvancedImage | ButtonStack | SingleButton | LogoSet | LogoSetReference | StatsSet | QuoteBlock | WidgetStatsReference | WidgetUserReviewsReference | TestimonialCarouselReference | FeaturesStackedContent | HeadingComposition | TrustedPartner | HubspotFormReference | IndustrySelector | FeaturesSelectorGlobalReference | FAQs | ResultsList | ComparisonTable | FeaturesPricingCard | FeaturesHorizontalSlider | CardSegmentation | IndustrySelectorGlobal | IndustrySelectorGlobalReference | WidgetUserReviewCard | StatsSetStackedGlobalReference;

// Button Stack types
export interface ButtonLink {
  href?: string;
  openInNewTab?: boolean;
  noFollow?: boolean;
}

export interface ButtonSettings {
  modalTrigger?: boolean;
  modalTriggerVideo?: boolean;
  formId?: string;
  videoId?: string;
  btnLabel?: string;
  /** Order in a horizontal button row (matches Studio buttonStack) */
  position?: 'left' | 'right';
  buttonLink?: ButtonLink;
}

export interface ButtonIcon {
  iconFieldSvg?: string;
  iconPosition?: 'left' | 'right';
}

export interface ButtonStyles {
  bgKind?: 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'primary-inverted' | 'gx_score' | 'gx_score_inverted' | 'industry_report';
}

export interface Button {
  _key?: string;
  buttonSettings?: ButtonSettings;
  btnIcon?: ButtonIcon;
  buttonStyles?: ButtonStyles;
}

export interface ButtonStackStyles {
  layout?: {
    spacing?: {
      marginTop?: string;
      marginBottom?: string;
      marginLeft?: string;
      marginRight?: string;
    };
    alignment?: 'LEFT' | 'CENTER' | 'RIGHT';
  };
  animation?: {
    type?: 'none' | 'pulse';
  };
}

export interface ButtonStack {
  _type: "buttonStack";
  _key?: string;
  buttonList?: Button[];
  styles?: ButtonStackStyles;
}

// Single Button types (matching HubSpot button.module)
export interface SingleButtonLink {
  href?: string;
  urlType?: 'EXTERNAL' | 'EMAIL_ADDRESS' | 'CONTENT' | 'FILE';
  openInNewTab?: boolean;
  noFollow?: boolean;
}

export interface SingleButtonSettings {
  buttonText?: string;
  link?: SingleButtonLink;
}

export interface SingleButtonIcon {
  iconFieldSvg?: string;
  iconPosition?: 'left' | 'right';
}

export interface SingleButtonBackground {
  bgKind?: 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'gx_score' | 'iris' | 'alternative' | 'bright_blue' | 'transparent';
}

export interface SingleButtonAlignment {
  horizontalAlign?: 'LEFT' | 'CENTER' | 'RIGHT';
  buttonWidth?: 'auto' | 'full';
}

export interface SingleButtonAnimation {
  type?: 'none' | 'pulse' | 'scrollto';
}

export interface SingleButtonStyles {
  background?: SingleButtonBackground;
  alignment?: SingleButtonAlignment;
  animation?: SingleButtonAnimation;
}

export interface SingleButton {
  _type: "button";
  _key?: string;
  settings?: SingleButtonSettings;
  btnIcon?: SingleButtonIcon;
  styles?: SingleButtonStyles;
}

// Divider types
export interface Divider {
  _type: "divider";
  _key?: string;
  showDivider?: boolean;
  dividerType?: 'tall' | 'short' | 'line';
  background?: 'light' | 'dark';
  darkBackgroundColor?: string;
}

// LogoSet types
export interface LogoItem {
  _key?: string;
  image?: {
    asset?: { _ref?: string; url?: string };
  };
  alt?: string;
}

export interface LogoSet {
  _type: "logoSet";
  _key?: string;
  customTitle?: string;
  amerLogos?: LogoItem[];
  apacLogos?: LogoItem[];
  emeaLogos?: LogoItem[];
  ukLogos?: LogoItem[];
  theme?: 'light' | 'dark' | 'gxscore';
  textAlignment?: 'left' | 'center' | 'right';
  showDivider?: boolean;
}

// LogoSetGlobal - Global document for Logo Set
export interface LogoSetGlobal {
  _type: "logoSetGlobal";
  _id?: string;
  customTitle?: string;
  amerLogos?: LogoItem[];
  apacLogos?: LogoItem[];
  emeaLogos?: LogoItem[];
  ukLogos?: LogoItem[];
  theme?: 'light' | 'dark' | 'gxscore';
  textAlignment?: 'left' | 'center' | 'right';
  showDivider?: boolean;
}

// LogoSetReference - Reference to global LogoSet document
export interface LogoSetReference {
  _type: "logoSetReference";
  _key?: string;
  pageTitle?: string;
  centerPageTitle?: boolean;
  reference?: LogoSetGlobal;
}

// StatsSet types
export interface StatItemData {
  _key?: string;
  tag?: string;
  statsNumber?: string;
  statsText?: string;
}

export interface StatsSet {
  _type: "statsSet";
  _key?: string;
  stats?: StatItemData[];
  theme?: 'light' | 'dark';
  textType?: '2xl' | 'xl' | 'base' | 'sm' | 'xs';
  spacingStyle?: 'default' | 'small';
}

// QuoteBlock types
export interface QuoteBlockLink {
  href?: string;
  openInNewTab?: boolean;
  noFollow?: boolean;
}

export interface QuoteBlock {
  _type: "quoteBlock";
  _key?: string;
  quoteText?: string;
  quoteAuthor?: string;
  quoteTitle?: string;
  customerStoryLink?: QuoteBlockLink;
  linkLabel?: string;
  imageType?: 'none' | 'avatar' | 'logo';
  avatar?: {
    asset?: { _ref?: string; url?: string };
  };
  avatarAlt?: string;
  logo?: {
    asset?: { _ref?: string; url?: string };
  };
  logoAlt?: string;
  theme?: 'light' | 'dark' | 'gxscore';
  styleVariant?: 'extrabold' | 'regular';
}

// Widget Stats types
export interface StatItem {
  _key?: string;
  icon?: string;
  value?: string;
  label?: string;
}

export interface WidgetStats {
  _type: "widgetStats";
  _id?: string;
  eyebrow?: string;
  title?: string;
  blurb?: string;
  stats?: StatItem[];
  horizontalLayout?: boolean;
}

export interface WidgetStatsReference {
  _type: "widgetStatsReference";
  _key?: string;
  reference?: WidgetStats;
}

// Features Selector Global types
export interface FeatureSelectorLink {
  href?: string;
  openInNewTab?: boolean;
  noFollow?: boolean;
}

export interface FeatureSelectorItem {
  _key?: string;
  icon?: string;
  title?: string;
  link?: FeatureSelectorLink;
}

export interface FeaturesSelectorGlobal {
  _type: "featuresSelectorGlobal";
  _id?: string;
  heading?: HeadingComposition;
  features?: FeatureSelectorItem[];
  ctaLabel?: string;
  ctaLink?: FeatureSelectorLink;
}

export interface FeaturesSelectorGlobalReference {
  _type: "featuresSelectorGlobalReference";
  _key?: string;
  reference?: FeaturesSelectorGlobal;
}

// Widget User Reviews types
export interface BadgeItem {
  _key?: string;
  image?: {
    asset?: { _ref?: string; url?: string };
  };
  alt?: string;
  link?: string;
}

export interface WidgetUserReviews {
  _type: "widgetUserReviews";
  _id?: string;
  eyebrow?: string;
  title?: string;
  text?: string;
  badges?: BadgeItem[];
  theme?: 'light' | 'dark' | 'gxscore';
  textAlignment?: 'LEFT' | 'CENTER' | 'RIGHT';
  eyebrowType?: string;
  headingType?: string;
  displayType?: string;
  textType?: 'xs' | 'sm' | 'base' | 'lg' | '2xl';
}

export interface WidgetUserReviewsReference {
  _type: "widgetUserReviewsReference";
  _key?: string;
  reference?: WidgetUserReviews;
}

// Testimonial Carousel types
export interface TestimonialLink {
  href?: string;
  openInNewTab?: boolean;
  noFollow?: boolean;
}

export interface TestimonialItem {
  _key?: string;
  content?: string;
  /** Part of `content` shown in bold ("Quotes on navy" design only). */
  boldText?: string;
  author?: string;
  position?: string;
  logo?: {
    asset?: { _id?: string; _ref?: string; url?: string };
    /** Company name for screen readers (projected at page level only). */
    alt?: string;
  };
  link?: TestimonialLink;
}

export interface TestimonialCarousel {
  _type: "testimonialCarousel";
  _id?: string;
  eyebrow?: string;
  testimonials?: TestimonialItem[];
}

/** Last card of the "Customer stories" design: a short text and one link. */
export interface TestimonialCarouselClosingCard {
  text?: string;
  linkLabel?: string;
  href?: string;
  openInNewTab?: boolean;
  noFollow?: boolean;
}

export interface TestimonialCarouselReference {
  _type: "testimonialCarouselReference";
  _key?: string;
  /** Page sections only; unset is the moving row. */
  design?: TestimonialCarouselDesign;
  /** Moving row only; unset is the light blue gradient. */
  background?: TestimonialCarouselBackground;
  /** "Customer stories" design only. */
  heading?: string;
  paddingTop?: "none" | "default";
  /** Event pages only. */
  cardStyle?: "blue" | "outlined";
  italicQuotes?: boolean;
  loopBackground?: "down" | "across";
  closingCard?: TestimonialCarouselClosingCard | null;
  reference?: TestimonialCarousel;
}

// Features Stacked Content types
export interface FeatureItem {
  _key?: string;
  // Text content
  eyebrow?: string;
  title?: string;
  text?: string;
  // Image
  image?: {
    asset?: { _ref?: string; url?: string };
  };
  imageAlt?: string;
  imagePosition?: 'left' | 'right';
  imageRatio?: 'aspect-square' | 'aspect-video';
  // Stats
  showStats?: boolean;
  statsNumber?: string;
  statsText?: string;
  statsIcon?: string;
  // Quote
  showQuote?: boolean;
  quoteText?: string;
  quoteAuthor?: string;
  quoteAuthorTitle?: string;
  quoteImageType?: 'avatar' | 'logo';
  quoteImage?: {
    asset?: { _ref?: string; url?: string };
  };
  quoteImageAlt?: string;
  // CTA
  showCta?: boolean;
  ctaText?: string;
  ctaLink?: string;
  ctaOpenInNewTab?: boolean;
  ctaIcon?: string;
  ctaIconPosition?: 'left' | 'right';
  ctaKind?: 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'gx_score';
}

export interface FeaturesStackedContent {
  _type: "featuresStackedContent";
  _key?: string;
  items?: FeatureItem[];
  theme?: 'light' | 'dark' | 'gxscore';
  textAlignment?: 'LEFT' | 'CENTER' | 'RIGHT';
  eyebrowType?: string;
  eyebrowStyle?: 'red' | 'gradient';
  headingType?: string;
  displayType?: string;
  textType?: 'xs' | 'sm' | 'base' | 'lg' | '2xl';
}

export interface ColumnsBlock {
  _type: "columnsBlock";
  _key?: string;
  layout: '1' | '2' | '3' | '4' | '1/3' | '3/1';
  column1?: ColumnContent[];
  column2?: ColumnContent[];
  column3?: ColumnContent[];
  column4?: ColumnContent[];
  // Background settings
  backgroundColor?: string;
  customBackgroundColor?: string;
  backgroundImage?: {
    asset?: { _ref?: string; url?: string };
  };
  backgroundPosition?: string;
  backgroundSize?: string;
  // Background gradient
  backgroundGradient?: string;
  gradientColorStart?: string;
  gradientColorEnd?: string;
  // Spacing settings
  paddingTop?: string;
  paddingTopMobile?: string;
  paddingBottom?: string;
  paddingBottomMobile?: string;
  paddingLeft?: string;
  paddingLeftMobile?: string;
  paddingRight?: string;
  paddingRightMobile?: string;
}

// Trusted Partner types
export interface TrustedPartner {
  _type: "trustedPartner";
  _key?: string;
  // Content (HeadingComposition fields)
  eyebrow?: string;
  title?: string;
  text?: PortableTextBlock[];
  // Styles (same as HeadingComposition)
  theme?: 'light' | 'dark' | 'gxscore' | 'smb' | 'enterprise' | 'industry_report' | 'industry_report_onlight';
  textAlignment?: 'LEFT' | 'CENTER' | 'RIGHT';
  eyebrowType?: 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  eyebrowStyle?: 'none' | 'red' | 'bright_blue' | 'blue' | 'iris' | 'iris_light' | 'gradient';
  headingType?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  displayType?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 's8';
  textType?: 'xs' | 'sm' | 'base' | 'lg' | '2xl';
  // Widget User Reviews reference
  userReviews?: WidgetUserReviews;
  // Background settings
  backgroundColor?: string;
  customBackgroundColor?: string;
  backgroundImage?: {
    asset?: { _ref?: string; url?: string };
  };
  backgroundPosition?: string;
  backgroundSize?: string;
  // Card spacing
  cardPadding?: string;
  borderRadius?: string;
}

// Announcement bar settings - editable object with theme, text, link, etc.
export interface AnnouncementBarSettings {
  enabled?: boolean;
  theme?: "default" | "new_design" | "industry_report" | "product_launch" | "cyan_theme";
  text?: string;
  ctaText?: string;
  link?: {
    href?: string;
    openInNewTab?: boolean;
    noFollow?: boolean;
  };
  countdownDate?: string;
}

// SEO fields - shared across all page types
export interface SEOFields {
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: {
    asset?: {
      _ref?: string;
      url?: string;
    };
    alt?: string;
  };
  noIndex?: boolean;
  canonicalUrl?: string;
}

/**
 * The page's "Header Theme" dropdown (studio: objects/headerThemeField.ts).
 * "default" is no longer offered in Studio; it renders like "light".
 */
export type HeaderTheme = "default" | "dark" | "light" | "industry_report";

/** An error page (404, 500...). Empty fields fall back to components/systemPage/options.ts. */
export interface SystemPage {
  _id: string;
  heading?: string;
  linkLabel?: string;
  linkHref?: string;
  headerTheme?: HeaderTheme;
}

export interface Homepage extends SEOFields {
  _type: "homepage";
  _id: string;
  _updatedAt?: string;
  title?: string;
  sections?: (ColumnsBlock | Divider | StandaloneTwoColumnBlock | GlobalStatsBlock | CardsCarouselBlock | LogoCarouselBlock | CtaBannerBlock | ReviewBadgesBlock | FaqBlock | CtaBandBlock | CardGridBlock | StandaloneOneColumnBlock)[];
  headerTheme?: HeaderTheme;
  announcementBar?: AnnouncementBarSettings;
}

export interface GetStartedPage extends SEOFields {
  _type: "getStartedPage";
  _id: string;
  _updatedAt?: string;
  title?: string;
  sections?: (ColumnsBlock | Divider | StandaloneTwoColumnBlock | GlobalStatsBlock | BookingFormBlock | TrustedByBlock | StatsRowBlock | TestimonialCarouselReference | FaqBlock | CtaBandBlock | CardGridBlock | StandaloneOneColumnBlock)[];
  headerTheme?: HeaderTheme;
  announcementBar?: AnnouncementBarSettings;
}

export interface IndustriesLandingPage extends SEOFields {
  _type: "industriesLandingPage";
  _id: string;
  _updatedAt?: string;
  title?: string;
  sections?: (ColumnsBlock | Divider | StandaloneTwoColumnBlock | GlobalStatsBlock | FaqBlock | CtaBandBlock | CardGridBlock | StandaloneOneColumnBlock | LogoCarouselBlock | FeatureIndustrySelectorBlock)[];
  headerTheme?: HeaderTheme;
  announcementBar?: AnnouncementBarSettings;
}

export interface Page extends SEOFields {
  _type: "page";
  _id: string;
  title?: string;
  slug: Slug;
  headerTheme?: HeaderTheme;
  sections?: (ColumnsBlock | Divider | Post | StandaloneTwoColumnBlock | GlobalStatsBlock | FaqBlock | CtaBandBlock | CardGridBlock | StandaloneOneColumnBlock | LogoCarouselBlock | StatsRowBlock | TestimonialCarouselReference | PricingPlansBlock | BenefitListBlock | FeatureIndustrySelectorBlock | ReviewBadgesBlock | EmbedBlock)[];
}

/** Webinar sign-up or watch page, at the root ("/party-parent-webinar"). */
export interface WebinarPage extends SEOFields {
  _type: "webinarPage";
  _id: string;
  title?: string;
  slug: Slug;
  sections?: (WebinarHeroBlock | PeopleBlock | FormSectionBlock | StandaloneTwoColumnBlock | StandaloneOneColumnBlock)[];
  headerTheme?: HeaderTheme;
  announcementBar?: AnnouncementBarSettings;
}

/** Report, ebook or guide page, at the root ("/2025-benchmark-report"). */
export interface ReportPage extends SEOFields {
  _type: "reportPage";
  _id: string;
  title?: string;
  slug: Slug;
  sections?: (ReportHeroBlock | GatedContentBlock | ImageBandBlock | BenefitListBlock | Divider | StandaloneTwoColumnBlock | StandaloneOneColumnBlock)[];
  headerTheme?: HeaderTheme;
  announcementBar?: AnnouncementBarSettings;
}

/** Customer story, at "/customers/stories/<slug>". Its blocks are only offered here, except Story Summary. */
export interface CustomerStory extends SEOFields {
  _type: "customerStory";
  _id: string;
  title?: string;
  slug: Slug;
  sections?: (StoryHeroBlock | StorySummaryBlock | StoryGalleryBlock | StoryArticleBlock | StorySupportBlock | StoryClosingBlock)[];
  headerTheme?: HeaderTheme;
  announcementBar?: AnnouncementBarSettings;
}

export interface Feature extends SEOFields {
  _type: "feature";
  _id: string;
  title?: string;
  slug: Slug;
  description?: string;
  sections?: (ColumnsBlock | Divider | StandaloneTwoColumnBlock | GlobalStatsBlock | FaqBlock | CtaBandBlock | CardGridBlock | StandaloneOneColumnBlock | LogoCarouselBlock | FeatureIndustrySelectorBlock | FeatureSliderBlock | ComparisonListBlock | LegalNoticeBlock)[];
  headerTheme?: HeaderTheme;
  announcementBar?: AnnouncementBarSettings;
}

/** Blocks of the product launch pages; the Launch* ones are only offered there. */
type LaunchPageSection =
  | LaunchHeroBlock
  | LaunchFeatureBlock
  | LaunchReleasesBlock
  | LaunchUpdatesBlock
  | LaunchReportsBlock
  | CtaBandBlock
  | StandaloneTwoColumnBlock
  | StandaloneOneColumnBlock
  | CardGridBlock
  | FaqBlock
  | GlobalStatsBlock;

/** One product launch, /product-launch/<slug>. */
export interface ProductPage extends SEOFields {
  _type: "productPage";
  _id: string;
  title?: string;
  slug: Slug;
  sections?: LaunchPageSection[];
  headerTheme?: HeaderTheme;
  announcementBar?: AnnouncementBarSettings;
}

export interface Industry extends SEOFields {
  _type: "industry";
  _id: string;
  title?: string;
  /** One segment ("go-karting") or two for industry x product pages ("family-entertainment-center-software/pos-system"). */
  slug: Slug;
  description?: string;
  sections?: (ColumnsBlock | Divider | StandaloneTwoColumnBlock | GlobalStatsBlock | FaqBlock | CtaBandBlock | CardGridBlock | StandaloneOneColumnBlock | LogoCarouselBlock | ReviewBadgesBlock | ComparisonListBlock | BenefitListBlock | GuideGroupsBlock | FeatureIndustrySelectorBlock | FeatureSliderBlock | TestimonialCarouselReference)[];
  headerTheme?: HeaderTheme;
  announcementBar?: AnnouncementBarSettings;
}


// FeaturesLandingPage document type
// FeaturesLandingPage interface
export interface FeaturesLandingPage extends SEOFields {
  _id: string;
  _updatedAt?: string;
  _type: "featuresLandingPage";
  title?: string;
  description?: string;
  sections?: (ColumnsBlock | Divider | StandaloneTwoColumnBlock | GlobalStatsBlock | FaqBlock | CtaBandBlock | CardGridBlock | StandaloneOneColumnBlock | FeatureCategoriesBlock | TestimonialCarouselReference | ReviewBadgesBlock)[];
  headerTheme?: HeaderTheme;
  announcementBar?: AnnouncementBarSettings;
}

/** Singleton: product launch index, /product-launch. */
export interface ProductLandingPage extends SEOFields {
  _id: string;
  _type: "productLandingPage";
  title?: string;
  sections?: LaunchPageSection[];
  headerTheme?: HeaderTheme;
  announcementBar?: AnnouncementBarSettings;
}

export interface Partner extends SEOFields {
  _type: "partner";
  _id: string;
  title?: string;
  slug: Slug;
  description?: string;
  sections?: (ColumnsBlock | Divider | StandaloneTwoColumnBlock | GlobalStatsBlock | FaqBlock | CtaBandBlock | CardGridBlock | StandaloneOneColumnBlock | LogoCarouselBlock | FeatureIndustrySelectorBlock | VideoHeroBlock | StorySummaryBlock | PictureCardsBlock | MetricCardsBlock | EventsListBlock | ItemListBlock)[];
  headerTheme?: HeaderTheme;
  announcementBar?: AnnouncementBarSettings;
}

export interface PartnersLandingPage extends SEOFields {
  _type: "partnersLandingPage";
  _id: string;
  title?: string;
  description?: string;
  sections?: (ColumnsBlock | Divider | StandaloneTwoColumnBlock | GlobalStatsBlock | FaqBlock | CtaBandBlock | CardGridBlock | StandaloneOneColumnBlock)[];
  headerTheme?: HeaderTheme;
  announcementBar?: AnnouncementBarSettings;
}

export interface Competitor extends SEOFields {
  _type: "competitor";
  _id: string;
  title?: string;
  slug: Slug;
  description?: string;
  sections?: (Divider | StandaloneTwoColumnBlock | GlobalStatsBlock | FaqBlock | CtaBandBlock | CardGridBlock | StandaloneOneColumnBlock | LogoCarouselBlock | BenefitListBlock)[];
  headerTheme?: HeaderTheme;
  announcementBar?: AnnouncementBarSettings;
}

export interface CompetitorsLandingPage extends SEOFields {
  _type: "competitorsLandingPage";
  _id: string;
  title?: string;
  description?: string;
  sections?: (ColumnsBlock | Divider | StandaloneTwoColumnBlock | GlobalStatsBlock | FaqBlock | CtaBandBlock | CardGridBlock | StandaloneOneColumnBlock)[];
  headerTheme?: HeaderTheme;
  announcementBar?: AnnouncementBarSettings;
}

// Blog Topic interface
export interface BlogTopic {
  _type: "blogTopic";
  _id: string;
  name: string;
  slug: Slug;
  description?: string;
  hubspotId?: string;
  headerTheme?: HeaderTheme;
  /** Published posts with this tag. Only set by the "Browse categories" queries. */
  postCount?: number;
}

// Blog Author interface
export interface BlogAuthor {
  _type: "blogAuthor";
  _id: string;
  name: string;
  slug: Slug;
  email?: string;
  bio?: string;
  avatar?: { url?: string; alt?: string };
  website?: string;
  twitter?: string;
  linkedin?: string;
  facebook?: string;
  hubspotId?: string;
  headerTheme?: HeaderTheme;
}

/** A Sanity image as the blog queries return it: a reference, sized with `urlFor`. */
export interface BlogImage {
  asset?: { _ref?: string };
  alt?: string;
}

/** What a blog card shows (`postCard` in `queries/blog.ts`). */
export interface PostCard {
  _type: "post";
  _id: string;
  _createdAt: string;
  title?: string;
  slug: Slug;
  featuredImage?: BlogImage | null;
  publishedAt?: string;
  /** The first topic is the one shown. A deleted topic comes back as null. */
  topics?: (BlogTopic | null)[] | null;
  wordCount?: number;
}

export interface Post extends PostCard, Partial<SEOFields> {
  excerpt?: string;
  updatedAt?: string;
  body?: PortableTextBlock[];
  author?: BlogAuthor | null;
  metaDescription?: string;
  headerTheme?: HeaderTheme;
}

/** The `blogLandingPage` document: settings of /blog. */
export interface BlogLandingSettings extends Partial<SEOFields> {
  title?: string;
  description?: string;
  headerTheme?: HeaderTheme;
}

// Footer Global Types
export interface FooterLink {
  _key?: string;
  label: string;
  url: string;
  /** "Open in New Tab" in the Studio. */
  isExternal?: boolean;
}

export interface QuickLink extends FooterLink {
  /** Raw SVG markup, decorative. */
  icon?: string;
}

export interface FooterColumn {
  _key?: string;
  title: string;
  links?: FooterLink[];
}

export type SocialPlatform = 'linkedin' | 'youtube' | 'facebook' | 'twitter' | 'instagram';

export interface SocialLink {
  _key?: string;
  platform: SocialPlatform;
  url: string;
  icon?: string;
}

/** Country codes the footer can show a "Contact Sales" phone link for. */
export type FooterSalesCountry = 'US' | 'GB' | 'AU';

export interface FooterSalesContact {
  _key?: string;
  country: FooterSalesCountry;
  /** E.164, e.g. +18334514741. */
  phoneNumber: string;
}

export interface FooterGlobal {
  _type: "footerGlobal";
  _id: string;
  // Newsletter section
  newsletterTitle?: string;
  newsletterDescription?: string;
  newsletterButtonText?: string;
  newsletterPlaceholder?: string;
  // Quick links
  quickLinks?: QuickLink[];
  // Region-specific "Contact Sales" quick link
  salesContactLabel?: string;
  salesContacts?: FooterSalesContact[];
  // Navigation columns
  columns?: FooterColumn[];
  // Bottom bar
  copyrightText?: string;
  legalLinks?: FooterLink[];
  socialLinks?: SocialLink[];
  socialText?: string;
  // Floating button
  showFloatingButton?: boolean;
  floatingButtonUrl?: string;
  floatingButtonPrimaryText?: string;
  floatingButtonSecondaryText?: string;
}

// Header types
export interface HeaderNavItem {
  _key?: string;
  label: string;
  href?: string;
  hasMegaMenu?: boolean;
}

export interface HeaderMegaMenuItem {
  _key?: string;
  title: string;
  description?: string;
  icon?: string;
  link?: {
    href: string;
    openInNewTab?: boolean;
  };
  topFeatures?: Array<{
    title: string;
    link?: string;
  }>;
}

export interface HeaderMegaFeaturedItem {
  _key?: string;
  title: string;
  label?: string;
  image?: {
    asset?: {
      url: string;
      metadata?: {
        dimensions?: { width: number; height: number };
      };
    };
  };
  link?: {
    href: string;
    openInNewTab?: boolean;
  };
}

export interface HeaderSubIntro {
  _key?: string;
  title: string;
}

export interface HeaderMegaMenu {
  _key?: string;
  parentLabel: string;
  menuType?: 'why_roller' | 'features' | 'industries' | 'solutions';
  useAlternateLayout?: boolean;
  subIntros?: HeaderSubIntro[];
  introTitle?: string;
  introDescription?: string;
  items?: HeaderMegaMenuItem[];
  featuredLabel?: string;
  featuredItems?: HeaderMegaFeaturedItem[];
  ctaLabel?: string;
  ctaLink?: string;
}

export interface HeaderButton {
  _key?: string;
  label: string;
  href: string;
  variant?: 'primary' | 'secondary' | 'text';
  openInNewTab?: boolean;
}

export interface HeaderGlobal {
  _type: "headerGlobal";
  _id: string;
  logo?: {
    asset?: {
      url: string;
    };
  };
  logoDark?: {
    asset?: {
      url: string;
    };
  };
  logoAlt?: string;
  logoLink?: string;
  navItems?: HeaderNavItem[];
  megaMenus?: HeaderMegaMenu[];
  buttons?: HeaderButton[];
}

/**
 * Fetch header global settings
 * Returns the header configuration from Sanity
 */

// Landing Page type for root-level landing pages
/** Event pages only: the programme, day by day. */
export interface EventAgendaBlock extends Omit<EventAgendaProps, 'documentId' | 'documentType'> {
  _type: 'eventAgendaBlock';
}

/** Event pages only: partner logos with a line of text. */
export interface EventPartnerCardsBlock extends Omit<EventPartnerCardsProps, 'documentId' | 'documentType'> {
  _type: 'eventPartnerCardsBlock';
}

/** Event pages only: text with a form in a popup. */
export interface EventSignupBlock extends Omit<EventSignupProps, 'documentId' | 'documentType'> {
  _type: 'eventSignupBlock';
}

export interface EventPage extends SEOFields {
  _id: string;
  title: string;
  slug: { current: string };
  description?: string;
  sections?: (EventAgendaBlock | EventPartnerCardsBlock | EventSignupBlock | PhotoStripBlock | StandaloneOneColumnBlock | StandaloneTwoColumnBlock | LogoCarouselBlock | TestimonialCarouselReference | FormSectionBlock | GlobalStatsBlock | Divider)[];
  headerTheme?: HeaderTheme;
  announcementBar?: AnnouncementBarSettings;
}

export interface LandingPage extends SEOFields {
  _id: string;
  title: string;
  slug: { current: string };
  description?: string;
  sections?: (ColumnsBlock | Divider | StandaloneTwoColumnBlock | GlobalStatsBlock | FaqBlock | CtaBandBlock | CardGridBlock | StandaloneOneColumnBlock | LogoCarouselBlock | ItemListBlock | ServiceTableBlock | GuideGroupsBlock | TestimonialCarouselReference | StatsRowBlock | BenefitListBlock | PartnerDirectoryBlock | PhotoStripBlock | LetterBlock | ContentTabsBlock | LocationsBlock | OpenPositionsBlock | TrustedByBlock | RollupHeroBlock | MonthlyFeaturesBlock | ImageCardsBlock | StoryStatsBlock | RollupBandBlock | BookingCalendarBlock)[];
  headerTheme?: HeaderTheme;
  hideHeaderMenu?: boolean;
  announcementBar?: AnnouncementBarSettings;
}

/** Long legal text. `body` is Portable Text plus `legalTable` members ({ label, html }). */
export interface LegalTextBlock {
  _type: "legalTextBlock";
  _key: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  body?: any[] | null;
  sidebarHeading?: string | null;
  sidebarLinks?: { _key: string; label?: string; href?: string }[] | null;
}

export interface LegalPage extends SEOFields {
  _id: string;
  title: string;
  slug: { current: string };
  sections?: (StandaloneOneColumnBlock | LegalTextBlock | StandaloneTwoColumnBlock | CardGridBlock | CtaBandBlock)[];
  headerTheme?: HeaderTheme;
  announcementBar?: AnnouncementBarSettings;
}

// Solution type for solution pages
export interface Solution extends SEOFields {
  _id: string;
  title: string;
  slug: { current: string };
  description?: string;
  sections?: (ColumnsBlock | Divider | StandaloneTwoColumnBlock | GlobalStatsBlock | FaqBlock | CtaBandBlock | CardGridBlock | StandaloneOneColumnBlock | StatsRowBlock | LogoCarouselBlock | ReviewBadgesBlock | FeatureSliderBlock | BenefitListBlock | BookingFormBlock | PlanSummaryBlock | FeatureIndustrySelectorBlock)[];
  headerTheme?: HeaderTheme;
  announcementBar?: AnnouncementBarSettings;
}

// Chatbot Configuration types
export interface ChatbotConfig {
  enabled: boolean;
  displayName?: string;
  welcomeMessage?: string;
  systemPrompt: string;
  fallbackMessage: string;
  errorMessage?: string;
  maxChunks: number;
  similarityThreshold: number;
  maxTokens: number;
}

// FeaturesDetail types (inferred from component usage)
export interface FeaturesDetailItem {
  _key?: string;
  icon?: string;
  iconAsImage?: {
    asset?: { _ref?: string; url?: string; metadata?: { dimensions?: { width: number; height: number } } };
  };
  image?: {
    asset?: { _ref?: string; url?: string; metadata?: { dimensions?: { width: number; height: number } } };
    alt?: string;
  };
  title?: string;
  text?: string;
  linkLabel?: string;
  link?: {
    href?: string;
    openInNewTab?: boolean;
    noFollow?: boolean;
  };
}

export interface FeaturesDetail {
  _type: "featuresDetail";
  _key?: string;
  content?: {
    eyebrow?: string;
    title?: string;
    text?: PortableTextBlock[];
  };
  features?: FeaturesDetailItem[];
  styles?: {
    layout?: 'default' | 'widget' | 'integration';
    contentLayout?: 'default' | 'column_item';
    spacing?: {
      marginBottom?: string;
    };
  };
}

// ── Two Column Block ──────────────────────────────────────────────────────────

export interface TwoColMedia {
  mediaType?: 'image' | 'wistia';
  image?: {
    asset?: { _ref?: string; url?: string };
    alt?: string;
  };
  wistiaId?: string;
}

export interface TwoColRichTextBlock {
  eyebrow?: {
    text?: string;
    colourStyleLight?: 'red' | 'navy' | 'dark' | 'lightBlue' | 'gradient';
    colourStyleDark?: 'white' | 'lightBlue' | 'orange' | 'gradient';
  };
  title?: {
    text?: string;
    headingSize?: 'medium' | 'big';
  };
  body?: PortableTextBlock[];
}

export interface TwoColStats {
  number?: string;
  label?: string;
}

export interface TwoColQuote {
  quoteText?: string;
  quoterName?: string;
  quoterPosition?: string;
  quoterLogo?: {
    asset?: { _ref?: string; url?: string };
    alt?: string;
  };
}

export interface TwoColBtn {
  _key?: string;
  label?: string;
  link?: {
    urlType?: 'EXTERNAL' | 'EMAIL_ADDRESS' | 'CONTENT' | 'FILE';
    href?: string;
    contentReference?: {
      _id?: string;
      _type?: string;
      title?: string;
      slug?: { current?: string };
    };
    openInNewTab?: boolean;
    noFollow?: boolean;
  };
  hasIcon?: boolean;
  iconType?: 'inside' | 'outside';
  styleDefault?: 'dark' | 'navy' | 'red' | 'lightBlue' | 'iris' | 'transparentLight' | 'transparentDark';
  styleWithIcon?: 'transparentLight' | 'transparentDark';
}

export interface TwoColCard {
  _key?: string;
  media?: TwoColMedia;
  mediaSide?: 'left' | 'right';
  mediaOnTopMobile?: boolean;
  richTextBlock?: TwoColRichTextBlock;
  stats?: TwoColStats;
  quote?: TwoColQuote;
  buttons?: TwoColBtn[];
}

export interface TwoColumnSection {
  _type: 'twoColumnSection';
  _key?: string;
  theme?: 'light' | 'dark';
  columnLayout?: 'equal' | 'biggerText';
  background?: {
    type?: 'none' | 'colour' | 'image';
    colourOptionLight?: 'light' | 'lightBlue';
    colourOptionDark?: 'navy' | 'dark';
    imageOption?: 'blueBlob' | 'gradientBlob';
  };
  cards?: TwoColCard[];
}

export interface StandaloneTwoColumnBlock
  extends Omit<StandaloneTwoColumnProps, 'documentId' | 'documentType'> {
  _type: 'standaloneTwoColumnBlock';
}

/** Homepage "What brings you to ROLLER today?" image cards. */
export interface CardsCarouselBlock
  extends Omit<CardsCarouselProps, 'documentId' | 'documentType'> {
  _type: 'cardsCarousel';
}

/** Global logo wall: "Trusted by over 3,500+ venues worldwide", regional logos by country. */
export interface LogoCarouselBlock
  extends Omit<LogoCarouselProps, 'documentId' | 'documentType'> {
  _type: 'logoCarousel';
}

/** Copy, up to two buttons and a wide image below: "Run your business all from one platform". */
export interface CtaBannerBlock
  extends Omit<CtaBannerProps, 'documentId' | 'documentType'> {
  _type: 'ctaBanner';
}

/** Copy beside a HubSpot form (`hubspotForm` global): the Get Started hero (H1) or a section (H2). */
export interface BookingFormBlock
  extends Omit<BookingFormProps, 'documentId' | 'documentType'> {
  _type: 'bookingFormBlock';
}

/** Get Started "Trusted by": H2, one customer quote, static logo wall image. */
export interface TrustedByBlock
  extends Omit<TrustedByProps, 'documentId' | 'documentType'> {
  _type: 'trustedByBlock';
}

/** Get Started stats row: 2 to 4 typed figures with labels, no heading. */
export interface StatsRowBlock
  extends Omit<StatsRowProps, 'documentId' | 'documentType'> {
  _type: 'statsRowBlock';
}

/** Site-wide FAQ section: H2 and native details/summary questions. */
export interface FaqBlock
  extends Omit<FaqBlockProps, 'documentId' | 'documentType'> {
  _type: 'faqBlock';
}

/** Site-wide CTA band: H2, optional text and one button; one theme sets the colours. */
export interface CtaBandBlock
  extends Omit<CtaBandProps, 'documentId' | 'documentType'> {
  _type: 'ctaBandBlock';
}

/** Feature pages "TAILORED FOR YOUR INDUSTRY": H2 and industry links from a global Feature Industry List. */
export interface FeatureIndustrySelectorBlock
  extends Omit<FeatureIndustrySelectorProps, 'documentId' | 'documentType'> {
  _type: 'featureIndustrySelectorBlock';
}

/** Feature pages image slider: H2, then 2 or 3 crossfading images with a tab per slide. */
export interface FeatureSliderBlock
  extends Omit<FeatureSliderProps, 'documentId' | 'documentType'> {
  _type: 'featureSliderBlock';
}

/** General one-column section intro: optional eyebrow, heading (H1 to H4), rich text, up to two buttons; centred or left. */
export interface StandaloneOneColumnBlock
  extends Omit<StandaloneOneColumnProps, 'documentId' | 'documentType'> {
  _type: 'standaloneOneColumnBlock';
}

/** General card grid: optional eyebrow, H2, text, then up to 4 cards per row (icon, label, title, text, link). */
export interface CardGridBlock
  extends Omit<CardGridProps, 'documentId' | 'documentType'> {
  _type: 'cardGridBlock';
}

/** Feature pages "HOW WE COMPARE": ROLLER (checks) vs Other Platforms (crosses). */
export interface ComparisonListBlock
  extends Omit<ComparisonListProps, 'documentId' | 'documentType'> {
  _type: 'comparisonListBlock';
}

/** Webinar pages: centred intro with a button, an image or a video. */
export interface WebinarHeroBlock
  extends Omit<WebinarHeroProps, '_type' | 'documentId' | 'documentType'> {
  _type: 'webinarHeroBlock';
}

/** Webinar pages: speakers, hosts or a moderator. */
export interface PeopleBlock
  extends Omit<PeopleBlockProps, '_type' | 'documentId' | 'documentType'> {
  _type: 'peopleBlock';
}

/** Webinar pages: a HubSpot form across the page width on dark blue. */
export interface FormSectionBlock
  extends Omit<FormSectionProps, '_type' | 'documentId' | 'documentType'> {
  _type: 'formSectionBlock';
}

/** Report pages: centred intro with a button, a picture or moving cards. */
export interface ReportHeroBlock
  extends Omit<ReportHeroProps, '_type' | 'documentId' | 'documentType'> {
  _type: 'reportHeroBlock';
}

/** Report pages: text about a report and the HubSpot form that unlocks it. */
export interface GatedContentBlock
  extends Omit<GatedContentProps, '_type' | 'documentId' | 'documentType'> {
  _type: 'gatedContentBlock';
}

/** A Wistia channel or a Consensus demo as a section of its own. */
export interface EmbedBlock extends Omit<EmbedBlockProps, '_type' | 'documentId' | 'documentType'> {
  _type: 'embedBlock';
}

/** Report pages: one picture from edge to edge. */
export interface ImageBandBlock
  extends Omit<ImageBandProps, '_type' | 'documentId' | 'documentType'> {
  _type: 'imageBandBlock';
}

/** Product launch pages: large title, two light lines, text and a video. */
export interface LaunchHeroBlock
  extends Omit<LaunchHeroProps, '_type' | 'documentId' | 'documentType'> {
  _type: 'launchHeroBlock';
}

/** Product launch pages: one feature with a video or picture. */
export interface LaunchFeatureBlock
  extends Omit<LaunchFeatureProps, '_type' | 'documentId' | 'documentType'> {
  _type: 'launchFeatureBlock';
}

/** Product launch pages: one card per launch (index). */
export interface LaunchReleasesBlock
  extends Omit<LaunchReleasesProps, '_type' | 'documentId' | 'documentType'> {
  _type: 'launchReleasesBlock';
}

/** Product launch pages: groups of links to release notes. */
export interface LaunchUpdatesBlock
  extends Omit<LaunchUpdatesProps, '_type' | 'documentId' | 'documentType'> {
  _type: 'launchUpdatesBlock';
}

/** Product launch pages: dark blue section with the research reports. */
export interface LaunchReportsBlock
  extends Omit<LaunchReportsProps, '_type' | 'documentId' | 'documentType'> {
  _type: 'launchReportsBlock';
}

/** Feature pages legal notice card: eyebrow, H2, intro, one paragraph per region. */
export interface LegalNoticeBlock
  extends Omit<LegalNoticeProps, 'documentId' | 'documentType'> {
  _type: 'legalNoticeBlock';
}

/** Industry and solution pages: heading, 2 to 4 benefits (icon, title, text, link) beside one image, or in a row without it. */
export interface BenefitListBlock
  extends Omit<BenefitListProps, 'documentId' | 'documentType'> {
  _type: 'benefitListBlock';
}

/** Solution pages "Subscription plans": H2, 2 or 3 plans with what each includes, one button. No prices. */
export interface PlanSummaryBlock
  extends Omit<PlanSummaryProps, 'documentId' | 'documentType'> {
  _type: 'planSummaryBlock';
}

/** Page hero over a silent background video, with a "Watch" button (Wistia). */
export interface VideoHeroBlock
  extends Omit<VideoHeroProps, 'documentId' | 'documentType'> {
  _type: 'videoHero';
}

/** Dark overview: large summary, jump links and facts about the customer or partner. */
export interface StorySummaryBlock
  extends Omit<StorySummaryProps, 'documentId' | 'documentType'> {
  _type: 'storySummary';
}

/** Customer stories: video hero with a "Watch their story" popup. */
export interface StoryHeroBlock
  extends Omit<StoryHeroProps, '_type' | 'documentId' | 'documentType'> {
  _type: 'storyHeroBlock';
}

/** Customer stories: row of photos that drifts across the page. */
export interface StoryGalleryBlock
  extends Omit<StoryGalleryProps, '_type' | 'documentId' | 'documentType'> {
  _type: 'storyGalleryBlock';
}

/** Customer stories: the story in chapters, with a results card beside it. */
export interface StoryArticleBlock
  extends Omit<StoryArticleProps, '_type' | 'documentId' | 'documentType'> {
  _type: 'storyArticleBlock';
}

/** Customer stories: "We're here for you", with ROLLER's figures over a globe. */
export interface StorySupportBlock
  extends Omit<StorySupportProps, '_type' | 'documentId' | 'documentType'> {
  _type: 'storySupportBlock';
}

/** Customer stories: bright blue band with a HubSpot form or a button. */
export interface StoryClosingBlock
  extends Omit<StoryClosingProps, '_type' | 'documentId' | 'documentType'> {
  _type: 'storyClosingBlock';
}

/** Large picture cards, two per row. */
export interface PictureCardsBlock
  extends Omit<PictureCardsProps, 'documentId' | 'documentType'> {
  _type: 'pictureCardsBlock';
}

/** Photo cards with a customer logo and a headline figure. */
export interface MetricCardsBlock
  extends Omit<MetricCardsProps, 'documentId' | 'documentType'> {
  _type: 'metricCardsBlock';
}

/** Searchable, filterable grid of integration partners. */
export interface PartnerDirectoryBlock
  extends Omit<PartnerDirectoryProps, 'documentId' | 'documentType'> {
  _type: 'partnerDirectoryBlock';
}

/** Rounded photos that drift past, edge to edge. */
export interface PhotoStripBlock
  extends Omit<PhotoStripProps, 'documentId' | 'documentType'> {
  _type: 'photoStripBlock';
}

/** A handwritten note on a white card. */
export interface LetterBlock
  extends Omit<LetterProps, 'documentId' | 'documentType'> {
  _type: 'letterBlock';
}

/** Pill tabs with a heading, text, link and pictures each. */
export interface ContentTabsBlock
  extends Omit<ContentTabsProps, 'documentId' | 'documentType'> {
  _type: 'contentTabsBlock';
}

/** Dark section with a map, a statement and one disclosure per region. */
export interface LocationsBlock
  extends Omit<LocationsProps, 'documentId' | 'documentType'> {
  _type: 'locationsBlock';
}

/** Current jobs from Greenhouse, by team. */
export interface OpenPositionsBlock
  extends Omit<OpenPositionsProps, 'documentId' | 'documentType'> {
  _type: 'openPositionsBlock';
}

/** Dark list of events with a region filter. */
export interface EventsListBlock
  extends Omit<EventsListProps, 'documentId' | 'documentType'> {
  _type: 'eventsListBlock';
}

/** Price cards: a title bar, then one row per service with its price or a link. */
export interface ServiceTableBlock
  extends Omit<ServiceTableProps, 'documentId' | 'documentType'> {
  _type: 'serviceTableBlock';
}

/** Plan cards, then a "Compare plan features" table that opens under them. */
export interface PricingPlansBlock
  extends Omit<PricingPlansProps, 'documentId' | 'documentType'> {
  _type: 'pricingPlansBlock';
}

/** Heading and a short list of items, in five layouts. */
export interface ItemListBlock
  extends Omit<ItemListProps, 'documentId' | 'documentType'> {
  _type: 'itemListBlock';
}

/** Guides hubs: filter tabs, then one card per group of guides with a "More detail" list. */
export interface GuideGroupsBlock
  extends Omit<GuideGroupsProps, 'documentId' | 'documentType'> {
  _type: 'guideGroupsBlock';
}

/** Features index "Explore all ROLLER features": H2, then groups (H3) of feature cards with a phone "Show more". */
export interface FeatureCategoriesBlock
  extends Omit<FeatureCategoriesProps, 'documentId' | 'documentType'> {
  _type: 'featureCategoriesBlock';
}

/** Global review awards (self-hosted badge images with links): "See what other operators have to say". */
export interface ReviewBadgesBlock
  extends Omit<ReviewBadgesProps, 'documentId' | 'documentType'> {
  _type: 'reviewBadges';
}

export type GlobalStatsLanguage = 'en' | 'de' | 'fr';

/** Stat icon (self-hosted SVG or image on the Sanity CDN). Only the card design shows it. */
export interface GlobalStatsIcon {
  asset?: {
    _id?: string;
    url?: string;
    extension?: string;
    metadata?: {
      dimensions?: {
        width?: number;
        height?: number;
      };
    };
  };
}

export interface GlobalStatsItem {
  _key?: string;
  value?: string;
  label?: string;
  icon?: GlobalStatsIcon | null;
}

export interface GlobalStatsLocale {
  eyebrow?: string;
  heading?: string;
  text?: string;
  stats?: GlobalStatsItem[];
}

export interface GlobalStatsDocument {
  _id?: string;
  _type?: 'globalStats';
  english?: GlobalStatsLocale;
  german?: GlobalStatsLocale;
  french?: GlobalStatsLocale;
}

/** Page section that displays one language from the Global Stats singleton. */
export interface GlobalStatsBlock {
  _type: 'globalStatsBlock';
  _key?: string;
  language?: GlobalStatsLanguage | string;
  /** 'map' (navy, default when unset) or 'card' (white card with icons). */
  design?: GlobalStatsDesign | string;
  /** Card designs only. Unset keeps the design's own space above. */
  paddingTop?: GlobalStatsPadding | string;
  /** Industry sub-page card only: colour behind the card. Unset is white. */
  background?: GlobalStatsBackground | string;
  /** Industry sub-page card only: decorative image behind the card. */
  backgroundImage?: StandaloneTwoColumnImage;
}

/* Blocks only landing pages can use. */
export interface RollupHeroBlock extends Omit<RollupHeroProps, 'documentId' | 'documentType'> {
  _type: 'rollupHeroBlock';
}

export interface MonthlyFeaturesBlock extends Omit<MonthlyFeaturesProps, 'documentId' | 'documentType'> {
  _type: 'monthlyFeaturesBlock';
}

export interface ImageCardsBlock extends Omit<ImageCardsProps, 'documentId' | 'documentType'> {
  _type: 'imageCardsBlock';
}

export interface StoryStatsBlock extends Omit<StoryStatsProps, 'documentId' | 'documentType'> {
  _type: 'storyStatsBlock';
}

export interface RollupBandBlock extends Omit<RollupBandProps, 'documentId' | 'documentType'> {
  _type: 'rollupBandBlock';
}

export interface BookingCalendarBlock extends Omit<BookingCalendarProps, 'documentId' | 'documentType'> {
  _type: 'bookingCalendarBlock';
}
