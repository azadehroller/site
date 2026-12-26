import groq from "groq";
import { loadQuery } from "../../utils/loadQuery";
import type { Page, LandingPage, EventPage, ReportPage, SystemPage, WebinarPage, ColumnsBlock, Post } from "../types";
import { systemPageId, type SystemPageCode } from "../../components/systemPage/options";
import { standaloneTwoColumnFields } from "./standaloneTwoColumn";
import { faqBlockFields } from "./faqBlock";
import { ctaBandFields } from "./ctaBand";
import { cardGridFields } from "./cardGrid";
import { standaloneOneColumnFields } from "./standaloneOneColumn";
import { formSectionFields, peopleBlockFields, webinarHeroFields } from "./webinar";
import { eventAgendaFields, eventPartnerCardsFields, eventSignupFields } from "./event";
import { benefitListFields } from "./benefitList";
import { embedBlockFields } from "./embedBlock";
import { featureIndustrySelectorFields } from "./featureIndustrySelector";
import { reviewBadgesFields } from "./reviewBadges";
import { logoCarouselFields } from "./logoCarousel";
import { itemListFields } from "./itemList";
import { serviceTableFields } from "./serviceTable";
import { partnerDirectoryFields } from "./partnerDirectory";
import { photoStripFields, letterFields, contentTabsFields, locationsFields, openPositionsFields } from "./company";
import { bookingCalendarFields, imageCardsFields, monthlyFeaturesFields, rollupBandFields, rollupHeroFields, storyStatsFields } from "./landing";
import { trustedByFields } from "./trustedBy";
import { statsRowFields } from "./statsRow";
import { pricingPlansFields } from "./pricingPlans";
import { guideGroupsFields } from "./guideGroups";
import { testimonialCarouselReferenceFields } from "./testimonialCarousel";
import { gatedContentFields, imageBandFields, reportHeroFields } from "./report";
import { seoFields } from "./seo";

export async function getPage(slug: string, request?: Request) {
  return await loadQuery<Page | null>({
    query: groq`*[_type == "page" && slug.current == $slug][0]{
      _id,
      ${seoFields}
      title,
      slug,
      headerTheme,
      sections[]{
        ...,
        _type == 'standaloneTwoColumnBlock' => {
          ${standaloneTwoColumnFields}
        },
        _type == 'faqBlock' => {
          ${faqBlockFields}
        },
        _type == 'ctaBandBlock' => {
          ${ctaBandFields}
        },
        _type == 'cardGridBlock' => {
          ${cardGridFields}
        },
        _type == 'standaloneOneColumnBlock' => {
          ${standaloneOneColumnFields}
        },
        _type == 'logoCarousel' => {
          ${logoCarouselFields}
        },
        _type == 'statsRowBlock' => {
          ${statsRowFields}
        },
        _type == 'testimonialCarouselReference' => {
          ${testimonialCarouselReferenceFields}
        },
        _type == 'pricingPlansBlock' => {
          ${pricingPlansFields}
        },
        _type == 'benefitListBlock' => {
          ${benefitListFields}
        },
        _type == 'featureIndustrySelectorBlock' => {
          ${featureIndustrySelectorFields}
        },
        _type == 'reviewBadges' => {
          ${reviewBadgesFields}
        },
        _type == 'embedBlock' => {
          ${embedBlockFields}
        },
        _type == 'columnsBlock' => {
          _type,
          _key,
          layout,
          backgroundColor,
          customBackgroundColor,
          backgroundImage{ asset-> },
          backgroundPosition,
          backgroundSize,
          backgroundGradient,
          gradientColorStart,
          gradientColorEnd,
          paddingTop,
          paddingTopMobile,
          paddingBottom,
          paddingBottomMobile,
          column1[]{
            ...,
            _type == 'image' => { ..., asset-> },
            _type == 'imageVideoModal' => { ..., thumbnail{ ..., asset-> } },
            _type == 'advancedImage' => {
              _type,
              _key,
              image{ asset->{ _ref, url, metadata{ dimensions } } },
              alt,
              caption,
              loading,
              fetchpriority,
              responsiveBehavior,
              maxWidth,
              customWidth,
              customHeight,
              aspectRatio,
              showButton,
              buttonLink,
              buttonText,
              buttonOpenInNewTab,
              alignment,
              borderRadius,
              shadow,
              objectFit
            },
            _type == 'headingComposition' => {
              _type,
              _key,
              eyebrow,
              title,
              text,
              theme,
              textAlignment,
              eyebrowType,
              eyebrowStyle,
              headingType,
              displayType,
              textType,
              addBorderLine,
              experimentActive,
              variants[]{
                _key,
                variantLabel,
                targetRegions,
                eyebrow,
                title,
                text
              }
            },
            _type == 'statsSet' => {
              _type,
              _key,
              stats[]{ _key, tag, statsNumber, statsText },
              theme,
              textType,
              spacingStyle
            },
            _type == 'quoteBlock' => {
              _type,
              _key,
              quoteText,
              quoteAuthor,
              quoteTitle,
              customerStoryLink{
                href,
                openInNewTab,
                noFollow
              },
              linkLabel,
              imageType,
              avatar{ asset->{ _ref, url } },
              avatarAlt,
              logo{ asset->{ _ref, url } },
              logoAlt,
              theme,
              styleVariant
            },
            _type == 'trustedPartner' => {
              _type,
              _key,
              eyebrow,
              title,
              text,
              theme,
              textAlignment,
              eyebrowType,
              eyebrowStyle,
              headingType,
              displayType,
              textType,
              userReviews->{
                _id,
                _type,
                badges[]{ _key, image{ asset-> }, alt, link }
              },
              backgroundColor,
              customBackgroundColor,
              backgroundImage{ asset-> },
              backgroundPosition,
              backgroundSize,
              cardPadding,
              borderRadius
            },
            _type == 'hubspotFormReference' => {
              _type,
              _key,
              form->{
                _id,
                _type,
                name,
                portalId,
                formId,
                region
              },
              theme
            },
            _type == 'industrySelector' => {
              _type,
              _key,
              heading {
                eyebrow,
                title,
                text,
                theme,
                textAlignment,
                eyebrowType,
                eyebrowStyle,
                headingType,
                displayType,
                textType
              },
              headerImage{ asset-> },
              headerImageAlt,
              industries[]{ 
                _key, 
                icon, 
                animationFile{ asset->{ url } }, 
                title, 
                link{ href, openInNewTab, noFollow } 
              },
              theme,
              useAnimations
            },
            _type == 'featuresSelectorGlobalReference' => {
              _type,
              _key,
              reference->{
                _id,
                _type,
                heading {
                  eyebrow,
                  title,
                  text,
                  theme,
                  textAlignment,
                  eyebrowType,
                  eyebrowStyle,
                  headingType,
                  displayType,
                  textType
                },
                features[]{ 
                  _key, 
                  icon, 
                  title, 
                  link{ href, openInNewTab, noFollow } 
                },
                ctaLabel,
                ctaLink{ href, openInNewTab, noFollow }
              }
            },
            _type == 'faqs' => {
              _type,
              _key,
              heading {
                eyebrow,
                title,
                text,
                theme,
                textAlignment,
                eyebrowType,
                eyebrowStyle,
                headingType,
                displayType,
                textType
              },
              items[]{ _key, title, content },
              theme,
              expandFirst
            },
            _type == 'widgetUserReviewCard' => {
              _type,
              _key,
              eyebrow,
              title,
              text,
              badges[]{ _key, image{ asset-> }, alt, link },
              theme,
              textAlignment,
              eyebrowType,
              headingType,
              displayType,
              textType
            }
          },
          column2[]{
            ...,
            _type == 'image' => { ..., asset-> },
            _type == 'imageVideoModal' => { ..., thumbnail{ ..., asset-> } },
            _type == 'advancedImage' => {
              _type,
              _key,
              image{ asset->{ _ref, url, metadata{ dimensions } } },
              alt,
              caption,
              loading,
              fetchpriority,
              responsiveBehavior,
              maxWidth,
              customWidth,
              customHeight,
              aspectRatio,
              showButton,
              buttonLink,
              buttonText,
              buttonOpenInNewTab,
              alignment,
              borderRadius,
              shadow,
              objectFit
            },
            _type == 'headingComposition' => {
              _type,
              _key,
              eyebrow,
              title,
              text,
              theme,
              textAlignment,
              eyebrowType,
              eyebrowStyle,
              headingType,
              displayType,
              textType,
              addBorderLine,
              experimentActive,
              variants[]{
                _key,
                variantLabel,
                targetRegions,
                eyebrow,
                title,
                text
              }
            },
            _type == 'statsSet' => {
              _type,
              _key,
              stats[]{ _key, tag, statsNumber, statsText },
              theme,
              textType,
              spacingStyle
            },
            _type == 'quoteBlock' => {
              _type,
              _key,
              quoteText,
              quoteAuthor,
              quoteTitle,
              customerStoryLink{
                href,
                openInNewTab,
                noFollow
              },
              linkLabel,
              imageType,
              avatar{ asset->{ _ref, url } },
              avatarAlt,
              logo{ asset->{ _ref, url } },
              logoAlt,
              theme,
              styleVariant
            },
            _type == 'trustedPartner' => {
              _type,
              _key,
              eyebrow,
              title,
              text,
              theme,
              textAlignment,
              eyebrowType,
              eyebrowStyle,
              headingType,
              displayType,
              textType,
              userReviews->{
                _id,
                _type,
                badges[]{ _key, image{ asset-> }, alt, link }
              },
              backgroundColor,
              customBackgroundColor,
              backgroundImage{ asset-> },
              backgroundPosition,
              backgroundSize,
              cardPadding,
              borderRadius
            },
            _type == 'hubspotFormReference' => {
              _type,
              _key,
              form->{
                _id,
                _type,
                name,
                portalId,
                formId,
                region
              },
              theme
            },
            _type == 'industrySelector' => {
              _type,
              _key,
              heading {
                eyebrow,
                title,
                text,
                theme,
                textAlignment,
                eyebrowType,
                eyebrowStyle,
                headingType,
                displayType,
                textType
              },
              headerImage{ asset-> },
              headerImageAlt,
              industries[]{ 
                _key, 
                icon, 
                animationFile{ asset->{ url } }, 
                title, 
                link{ href, openInNewTab, noFollow } 
              },
              theme,
              useAnimations
            },
            _type == 'featuresSelectorGlobalReference' => {
              _type,
              _key,
              reference->{
                _id,
                _type,
                heading {
                  eyebrow,
                  title,
                  text,
                  theme,
                  textAlignment,
                  eyebrowType,
                  eyebrowStyle,
                  headingType,
                  displayType,
                  textType
                },
                features[]{ 
                  _key, 
                  icon, 
                  title, 
                  link{ href, openInNewTab, noFollow } 
                },
                ctaLabel,
                ctaLink{ href, openInNewTab, noFollow }
              }
            },
            _type == 'faqs' => {
              _type,
              _key,
              heading {
                eyebrow,
                title,
                text,
                theme,
                textAlignment,
                eyebrowType,
                eyebrowStyle,
                headingType,
                displayType,
                textType
              },
              items[]{ _key, title, content },
              theme,
              expandFirst
            },
            _type == 'widgetUserReviewCard' => {
              _type,
              _key,
              eyebrow,
              title,
              text,
              badges[]{ _key, image{ asset-> }, alt, link },
              theme,
              textAlignment,
              eyebrowType,
              headingType,
              displayType,
              textType
            }
          },
          column3[]{
            ...,
            _type == 'image' => { ..., asset-> },
            _type == 'imageVideoModal' => { ..., thumbnail{ ..., asset-> } },
            _type == 'advancedImage' => {
              _type,
              _key,
              image{ asset->{ _ref, url, metadata{ dimensions } } },
              alt,
              caption,
              loading,
              fetchpriority,
              responsiveBehavior,
              maxWidth,
              customWidth,
              customHeight,
              aspectRatio,
              showButton,
              buttonLink,
              buttonText,
              buttonOpenInNewTab,
              alignment,
              borderRadius,
              shadow,
              objectFit
            },
            _type == 'headingComposition' => {
              _type,
              _key,
              eyebrow,
              title,
              text,
              theme,
              textAlignment,
              eyebrowType,
              eyebrowStyle,
              headingType,
              displayType,
              textType,
              addBorderLine,
              experimentActive,
              variants[]{
                _key,
                variantLabel,
                targetRegions,
                eyebrow,
                title,
                text
              }
            },
            _type == 'statsSet' => {
              _type,
              _key,
              stats[]{ _key, tag, statsNumber, statsText },
              theme,
              textType,
              spacingStyle
            },
            _type == 'quoteBlock' => {
              _type,
              _key,
              quoteText,
              quoteAuthor,
              quoteTitle,
              customerStoryLink{
                href,
                openInNewTab,
                noFollow
              },
              linkLabel,
              imageType,
              avatar{ asset->{ _ref, url } },
              avatarAlt,
              logo{ asset->{ _ref, url } },
              logoAlt,
              theme,
              styleVariant
            },
            _type == 'trustedPartner' => {
              _type,
              _key,
              eyebrow,
              title,
              text,
              theme,
              textAlignment,
              eyebrowType,
              eyebrowStyle,
              headingType,
              displayType,
              textType,
              userReviews->{
                _id,
                _type,
                badges[]{ _key, image{ asset-> }, alt, link }
              },
              backgroundColor,
              customBackgroundColor,
              backgroundImage{ asset-> },
              backgroundPosition,
              backgroundSize,
              cardPadding,
              borderRadius
            },
            _type == 'hubspotFormReference' => {
              _type,
              _key,
              form->{
                _id,
                _type,
                name,
                portalId,
                formId,
                region
              },
              theme
            },
            _type == 'industrySelector' => {
              _type,
              _key,
              heading {
                eyebrow,
                title,
                text,
                theme,
                textAlignment,
                eyebrowType,
                eyebrowStyle,
                headingType,
                displayType,
                textType
              },
              headerImage{ asset-> },
              headerImageAlt,
              industries[]{ 
                _key, 
                icon, 
                animationFile{ asset->{ url } }, 
                title, 
                link{ href, openInNewTab, noFollow } 
              },
              theme,
              useAnimations
            },
            _type == 'featuresSelectorGlobalReference' => {
              _type,
              _key,
              reference->{
                _id,
                _type,
                heading {
                  eyebrow,
                  title,
                  text,
                  theme,
                  textAlignment,
                  eyebrowType,
                  eyebrowStyle,
                  headingType,
                  displayType,
                  textType
                },
                features[]{ 
                  _key, 
                  icon, 
                  title, 
                  link{ href, openInNewTab, noFollow } 
                },
                ctaLabel,
                ctaLink{ href, openInNewTab, noFollow }
              }
            },
            _type == 'faqs' => {
              _type,
              _key,
              heading {
                eyebrow,
                title,
                text,
                theme,
                textAlignment,
                eyebrowType,
                eyebrowStyle,
                headingType,
                displayType,
                textType
              },
              items[]{ _key, title, content },
              theme,
              expandFirst
            },
            _type == 'widgetUserReviewCard' => {
              _type,
              _key,
              eyebrow,
              title,
              text,
              badges[]{ _key, image{ asset-> }, alt, link },
              theme,
              textAlignment,
              eyebrowType,
              headingType,
              displayType,
              textType
            }
          },
          column4[]{
            ...,
            _type == 'image' => { ..., asset-> },
            _type == 'imageVideoModal' => { ..., thumbnail{ ..., asset-> } },
            _type == 'advancedImage' => {
              _type,
              _key,
              image{ asset->{ _ref, url, metadata{ dimensions } } },
              alt,
              caption,
              loading,
              fetchpriority,
              responsiveBehavior,
              maxWidth,
              customWidth,
              customHeight,
              aspectRatio,
              showButton,
              buttonLink,
              buttonText,
              buttonOpenInNewTab,
              alignment,
              borderRadius,
              shadow,
              objectFit
            },
            _type == 'headingComposition' => {
              _type,
              _key,
              eyebrow,
              title,
              text,
              theme,
              textAlignment,
              eyebrowType,
              eyebrowStyle,
              headingType,
              displayType,
              textType,
              addBorderLine,
              experimentActive,
              variants[]{
                _key,
                variantLabel,
                targetRegions,
                eyebrow,
                title,
                text
              }
            },
            _type == 'statsSet' => {
              _type,
              _key,
              stats[]{ _key, tag, statsNumber, statsText },
              theme,
              textType,
              spacingStyle
            },
            _type == 'quoteBlock' => {
              _type,
              _key,
              quoteText,
              quoteAuthor,
              quoteTitle,
              customerStoryLink{
                href,
                openInNewTab,
                noFollow
              },
              linkLabel,
              imageType,
              avatar{ asset->{ _ref, url } },
              avatarAlt,
              logo{ asset->{ _ref, url } },
              logoAlt,
              theme,
              styleVariant
            },
            _type == 'trustedPartner' => {
              _type,
              _key,
              eyebrow,
              title,
              text,
              theme,
              textAlignment,
              eyebrowType,
              eyebrowStyle,
              headingType,
              displayType,
              textType,
              userReviews->{
                _id,
                _type,
                badges[]{ _key, image{ asset-> }, alt, link }
              },
              backgroundColor,
              customBackgroundColor,
              backgroundImage{ asset-> },
              backgroundPosition,
              backgroundSize,
              cardPadding,
              borderRadius
            },
            _type == 'hubspotFormReference' => {
              _type,
              _key,
              form->{
                _id,
                _type,
                name,
                portalId,
                formId,
                region
              },
              theme
            },
            _type == 'industrySelector' => {
              _type,
              _key,
              heading {
                eyebrow,
                title,
                text,
                theme,
                textAlignment,
                eyebrowType,
                eyebrowStyle,
                headingType,
                displayType,
                textType
              },
              headerImage{ asset-> },
              headerImageAlt,
              industries[]{ 
                _key, 
                icon, 
                animationFile{ asset->{ url } }, 
                title, 
                link{ href, openInNewTab, noFollow } 
              },
              theme,
              useAnimations
            },
            _type == 'featuresSelectorGlobalReference' => {
              _type,
              _key,
              reference->{
                _id,
                _type,
                heading {
                  eyebrow,
                  title,
                  text,
                  theme,
                  textAlignment,
                  eyebrowType,
                  eyebrowStyle,
                  headingType,
                  displayType,
                  textType
                },
                features[]{ 
                  _key, 
                  icon, 
                  title, 
                  link{ href, openInNewTab, noFollow } 
                },
                ctaLabel,
                ctaLink{ href, openInNewTab, noFollow }
              }
            },
            _type == 'faqs' => {
              _type,
              _key,
              heading {
                eyebrow,
                title,
                text,
                theme,
                textAlignment,
                eyebrowType,
                eyebrowStyle,
                headingType,
                displayType,
                textType
              },
              items[]{ _key, title, content },
              theme,
              expandFirst
            }
          }
        },
        _type == 'twoColumnSection' => {
          _type, _key, theme, columnLayout,
          background { type, colourOptionLight, colourOptionDark, imageOption },
          cards[] {
            _key, mediaSide, mediaOnTopMobile,
            media {
              mediaType,
              image { asset->{ _id, url }, alt },
              wistiaId,
              posterImage { asset->{ _id, url }, alt }
            },
            richTextBlock {
              eyebrow { text, colourStyleLight, colourStyleDark },
              title { text, headingSize },
              body[]{ ..., markDefs[]{ ..., _type == 'link' => { href, openInNewTab } } }
            },
            stats { number, label },
            quote {
              quoteText, quoterName, quoterPosition,
              quoterLogo { asset->{ _id, url }, alt }
            },
            buttons[] {
              _key, label, hasIcon, iconType, styleDefault, styleWithIcon,
              link {
                urlType, href, openInNewTab, noFollow,
                contentReference->{ _type, title, slug{ current } }
              }
            }
          }
        },
        _type == 'reference' => @->{
          _type,
          _id,
          title,
          slug,
          excerpt,
          mainImage{
            asset->,
            alt
          }
        }
      }
    }`,
    params: { slug },
    request,
    queryType: 'page',
  });
}


/** Webinar sign-up and watch pages: root-level slugs, like landing pages. */
export async function getWebinarPage(slug: string, request?: Request) {
  return await loadQuery<WebinarPage | null>({
    query: groq`*[_type == "webinarPage" && slug.current == $slug][0]{
      _id,
      _type,
      ${seoFields}
      title,
      slug,
      headerTheme,
      announcementBar,
      sections[]{
        _type,
        _key,
        _type == 'webinarHeroBlock' => {
          ${webinarHeroFields}
        },
        _type == 'peopleBlock' => {
          ${peopleBlockFields}
        },
        _type == 'formSectionBlock' => {
          ${formSectionFields}
        },
        _type == 'standaloneTwoColumnBlock' => {
          ${standaloneTwoColumnFields}
        },
        _type == 'standaloneOneColumnBlock' => {
          ${standaloneOneColumnFields}
        }
      }
    }`,
    params: { slug },
    request,
    queryType: 'page',
  });
}

/** Report, ebook and guide pages: root-level slugs, like landing pages. */
export async function getReportPage(slug: string, request?: Request) {
  return await loadQuery<ReportPage | null>({
    query: groq`*[_type == "reportPage" && slug.current == $slug][0]{
      _id,
      _type,
      ${seoFields}
      title,
      slug,
      headerTheme,
      announcementBar,
      sections[]{
        _type,
        _key,
        _type == 'reportHeroBlock' => {
          ${reportHeroFields}
        },
        _type == 'gatedContentBlock' => {
          ${gatedContentFields}
        },
        _type == 'imageBandBlock' => {
          ${imageBandFields}
        },
        _type == 'benefitListBlock' => {
          ${benefitListFields}
        },
        _type == 'standaloneTwoColumnBlock' => {
          ${standaloneTwoColumnFields}
        },
        _type == 'standaloneOneColumnBlock' => {
          ${standaloneOneColumnFields}
        },
        _type == 'divider' => {
          showDivider,
          dividerType,
          background,
          darkBackgroundColor
        }
      }
    }`,
    params: { slug },
    request,
    queryType: 'page',
  });
}

export async function getEventPage(slug: string, request?: Request) {
  return await loadQuery<EventPage | null>({
    query: groq`*[_type == "eventPage" && slug.current == $slug][0]{
      _id,
      ${seoFields}
      title,
      slug,
      description,
      headerTheme,
      announcementBar,
      sections[]{
        ...,
        _type == 'eventAgendaBlock' => {
          ${eventAgendaFields}
        },
        _type == 'eventPartnerCardsBlock' => {
          ${eventPartnerCardsFields}
        },
        _type == 'eventSignupBlock' => {
          ${eventSignupFields}
        },
        _type == 'photoStripBlock' => {
          ${photoStripFields}
        },
        _type == 'standaloneOneColumnBlock' => {
          ${standaloneOneColumnFields}
        },
        _type == 'standaloneTwoColumnBlock' => {
          ${standaloneTwoColumnFields}
        },
        _type == 'logoCarousel' => {
          ${logoCarouselFields}
        },
        _type == 'testimonialCarouselReference' => {
          ${testimonialCarouselReferenceFields}
        },
        _type == 'formSectionBlock' => {
          ${formSectionFields}
        }
      }
    }`,
    params: { slug },
    request,
    queryType: 'page',
  });
}

export async function getLandingPage(slug: string, request?: Request) {
  return await loadQuery<LandingPage | null>({
    query: groq`*[_type == "landingPage" && slug.current == $slug][0]{
      _id,
      ${seoFields}
      title,
      slug,
      description,
      sections[]{
        ...,
        _type == 'standaloneTwoColumnBlock' => {
          ${standaloneTwoColumnFields}
        },
        _type == 'faqBlock' => {
          ${faqBlockFields}
        },
        _type == 'ctaBandBlock' => {
          ${ctaBandFields}
        },
        _type == 'cardGridBlock' => {
          ${cardGridFields}
        },
        _type == 'standaloneOneColumnBlock' => {
          ${standaloneOneColumnFields}
        },
        _type == 'statsRowBlock' => {
          ${statsRowFields}
        },
        _type == 'benefitListBlock' => {
          ${benefitListFields}
        },
        _type == 'partnerDirectoryBlock' => {
          ${partnerDirectoryFields}
        },
        _type == 'trustedByBlock' => {
          ${trustedByFields}
        },
        _type == 'rollupHeroBlock' => {
          ${rollupHeroFields}
        },
        _type == 'monthlyFeaturesBlock' => {
          ${monthlyFeaturesFields}
        },
        _type == 'imageCardsBlock' => {
          ${imageCardsFields}
        },
        _type == 'storyStatsBlock' => {
          ${storyStatsFields}
        },
        _type == 'rollupBandBlock' => {
          ${rollupBandFields}
        },
        _type == 'bookingCalendarBlock' => {
          ${bookingCalendarFields}
        },
        _type == 'photoStripBlock' => {
          ${photoStripFields}
        },
        _type == 'letterBlock' => {
          ${letterFields}
        },
        _type == 'contentTabsBlock' => {
          ${contentTabsFields}
        },
        _type == 'locationsBlock' => {
          ${locationsFields}
        },
        _type == 'openPositionsBlock' => {
          ${openPositionsFields}
        },
        _type == 'logoCarousel' => {
          ${logoCarouselFields}
        },
        _type == 'itemListBlock' => {
          ${itemListFields}
        },
        _type == 'serviceTableBlock' => {
          ${serviceTableFields}
        },
        _type == 'guideGroupsBlock' => {
          ${guideGroupsFields}
        },
        _type == 'testimonialCarouselReference' => {
          ${testimonialCarouselReferenceFields}
        },
        _type == 'columnsBlock' => {
          _type,
          _key,
          layout,
          backgroundColor,
          customBackgroundColor,
          backgroundImage{ asset-> },
          backgroundPosition,
          backgroundSize,
          backgroundGradient,
          gradientColorStart,
          gradientColorEnd,
          paddingTop,
          paddingTopMobile,
          paddingBottom,
          paddingBottomMobile,
          paddingLeft,
          paddingLeftMobile,
          paddingRight,
          paddingRightMobile,
          column1PaddingBottomMobile,
          column2PaddingBottomMobile,
          column3PaddingBottomMobile,
          column4PaddingBottomMobile,
          column1[]{
            ...,
            _type == 'image' => { ..., asset-> },
            _type == 'imageVideoModal' => { ..., thumbnail{ ..., asset-> } },
            _type == 'advancedImage' => {
              _type,
              _key,
              image{ asset->{ _ref, url, metadata{ dimensions } } },
              alt,
              caption,
              loading,
              fetchpriority,
              responsiveBehavior,
              maxWidth,
              customWidth,
              customHeight,
              aspectRatio,
              showButton,
              buttonLink,
              buttonText,
              buttonOpenInNewTab,
              alignment,
              borderRadius,
              shadow,
              objectFit
            },
            _type == 'headingComposition' => {
              _type,
              _key,
              eyebrow,
              title,
              text,
              theme,
              textAlignment,
              eyebrowType,
              eyebrowStyle,
              headingType,
              displayType,
              textType,
              addBorderLine,
              experimentActive,
              variants[]{
                _key,
                variantLabel,
                targetRegions,
                eyebrow,
                title,
                text
              }
            },
            _type == 'statsSet' => {
              _type,
              _key,
              stats[]{ _key, tag, statsNumber, statsText },
              theme,
              textType,
              spacingStyle
            },
            _type == 'quoteBlock' => {
              _type,
              _key,
              quoteText,
              quoteAuthor,
              quoteTitle,
              customerStoryLink{
                href,
                openInNewTab,
                noFollow
              },
              linkLabel,
              imageType,
              avatar{ asset->{ _ref, url } },
              avatarAlt,
              logo{ asset->{ _ref, url } },
              logoAlt,
              theme,
              styleVariant
            },
            _type == 'trustedPartner' => {
              _type,
              _key,
              eyebrow,
              title,
              image{ asset->{ _ref, url } },
              theme,
              eyebrowType,
              eyebrowStyle,
              headingType,
              displayType,
              textType,
              textAlignment
            },
            _type == 'buttonStack' => {
              _type,
              _key,
              buttons[]{
                _key,
                text,
                link,
                variant,
                buttonSize,
                hasIcon,
                icon,
                mobileFullWidth
              },
              alignment,
              stackDirection,
              gap
            },
            _type == 'logoSetReference' => {
              _type,
              _key,
              pageTitle,
              centerPageTitle,
              reference->{
                _id,
                _type,
                customTitle,
                amerLogos[]{ _key, image{ asset-> }, alt },
                apacLogos[]{ _key, image{ asset-> }, alt },
                emeaLogos[]{ _key, image{ asset-> }, alt },
                ukLogos[]{ _key, image{ asset-> }, alt },
                theme,
                textAlignment,
                showDivider
              }
            },
            _type == 'widgetStatsReference' => {
              _type,
              _key,
              reference->{
                _id,
                _type,
                title,
                stats[]{ _key, value, label, prefix, suffix },
                theme
              }
            },
            _type == 'widgetUserReviewsReference' => {
              _type,
              _key,
              reference->{
                _id,
                _type,
                eyebrow,
                title,
                text,
                badges[]{ _key, image{ asset->{ _ref, url } }, alt, link },
                theme,
                textAlignment,
                eyebrowType,
                headingType,
                displayType,
                textType
              }
            },
            _type == 'testimonialCarouselReference' => {
              _type,
              _key,
              reference->{
                _id,
                _type,
                title,
                testimonials[]{
                  _key,
                  text,
                  author,
                  role,
                  venue,
                  avatar{ asset->{ _ref, url } },
                  logo{ asset->{ _ref, url } }
                },
                theme
              }
            },
            _type == 'hubspotFormReference' => {
              _type,
              _key,
              form->{
                _id,
                _type,
                name,
                portalId,
                formId,
                region
              },
              theme
            },
            _type == 'industrySelector' => {
              _type,
              _key,
              heading,
              industries[]{
                _key,
                name,
                icon,
                link{ href, openInNewTab, noFollow }
              },
              theme
            },
            _type == 'featuresSelectorGlobalReference' => {
              _type,
              _key,
              reference->{
                _id,
                _type,
                eyebrow,
                title,
                text,
                features[]{
                  _key,
                  icon,
                  title,
                  link{ href, openInNewTab, noFollow }
                },
                ctaLabel,
                ctaLink{ href, openInNewTab, noFollow },
                theme,
                textAlignment,
                eyebrowType,
                headingType,
                displayType,
                textType
              }
            },
            _type == 'faqs' => {
              _type,
              _key,
              heading,
              description,
              items[]{ _key, question, answer },
              theme,
              backgroundColor,
              darkBackgroundColor
            },
            _type == 'resultsList' => {
              _type,
              _key,
              heading,
              results[]{
                _key,
                title,
                description,
                image{ asset->{ _ref, url } }
              },
              theme,
              backgroundColor,
              darkBackgroundColor
            },
            _type == 'comparisonTable' => {
              _type,
              _key,
              heading,
              rollerColumnHeading,
              competitorColumnHeading,
              rows[]{
                _key,
                feature,
                rollerSupport,
                competitorSupport
              },
              theme,
              backgroundColor,
              darkBackgroundColor
            },
            _type == 'featuresPricingCard' => {
              _type,
              _key,
              cards[]{
                _key,
                title,
                subtitle,
                showDivider,
                featuresHeading,
                features[]{
                  _key,
                  text,
                  tooltip
                },
                buttonLabel,
                buttonLink
              },
              alignment,
              buttonStyle
            },
            _type == 'featuresHorizontalSlider' => {
              _type,
              _key,
              slides[]{
                _key,
                title,
                content,
                image{ asset->{ _ref, url }, alt },
                linkLabel,
                link{ href, openInNewTab, noFollow }
              },
              theme,
              autoplayDelay
            },
            _type == 'cardSegmentation' => {
              _type,
              _key,
              cards[]{
                _key,
                image{ asset->{ _ref, url }, alt },
                title,
                content,
                linkLabel,
                link{ href, openInNewTab, noFollow }
              },
              theme
            },
            _type == 'industrySelectorGlobal' => {
              _type,
              _key,
              heading {
                eyebrow,
                title,
                text,
                theme,
                textAlignment,
                eyebrowType,
                eyebrowStyle,
                headingType,
                displayType,
                textType,
                addBorderLine,
                experimentActive,
                variants[]{
                  _key,
                  variantLabel,
                  targetRegions,
                  eyebrow,
                  title,
                  text
                }
              },
              industries[]{
                _key,
                icon,
                title,
                link{ href, openInNewTab, noFollow }
              },
              ctaLabel,
              ctaLink{ href, openInNewTab, noFollow },
              theme
            },
            _type == 'industrySelectorGlobalReference' => {
              _type,
              _key,
              reference->{
                _id,
                _type,
                heading {
                  eyebrow,
                  title,
                  text,
                  theme,
                  textAlignment,
                  eyebrowType,
                  eyebrowStyle,
                  headingType,
                  displayType,
                  textType,
                  addBorderLine,
                  experimentActive,
                  variants[]{
                    _key,
                    variantLabel,
                    targetRegions,
                    eyebrow,
                    title,
                    text
                  }
                },
                industries[]{
                  _key,
                  icon,
                  title,
                  link{ href, openInNewTab, noFollow }
                },
                ctaLabel,
                ctaLink{ href, openInNewTab, noFollow },
                theme
              }
            },
            _type == 'widgetUserReviewCard' => {
              _type,
              _key,
              eyebrow,
              title,
              text,
              badges[]{ _key, image{ asset-> }, alt, link },
              theme,
              textAlignment,
              eyebrowType,
              headingType,
              displayType,
              textType
            }
          },
          column2[]{
            ...,
            _type == 'image' => { ..., asset-> },
            _type == 'imageVideoModal' => { ..., thumbnail{ ..., asset-> } },
            _type == 'advancedImage' => {
              _type,
              _key,
              image{ asset->{ _ref, url, metadata{ dimensions } } },
              alt,
              caption,
              loading,
              fetchpriority,
              responsiveBehavior,
              maxWidth,
              customWidth,
              customHeight,
              aspectRatio,
              showButton,
              buttonLink,
              buttonText,
              buttonOpenInNewTab,
              alignment,
              borderRadius,
              shadow,
              objectFit
            },
            _type == 'headingComposition' => {
              _type,
              _key,
              eyebrow,
              title,
              text,
              theme,
              textAlignment,
              eyebrowType,
              eyebrowStyle,
              headingType,
              displayType,
              textType,
              addBorderLine,
              experimentActive,
              variants[]{
                _key,
                variantLabel,
                targetRegions,
                eyebrow,
                title,
                text
              }
            },
            _type == 'statsSet' => {
              _type,
              _key,
              stats[]{ _key, tag, statsNumber, statsText },
              theme,
              textType,
              spacingStyle
            },
            _type == 'quoteBlock' => {
              _type,
              _key,
              quoteText,
              quoteAuthor,
              quoteTitle,
              customerStoryLink{
                href,
                openInNewTab,
                noFollow
              },
              linkLabel,
              imageType,
              avatar{ asset->{ _ref, url } },
              avatarAlt,
              logo{ asset->{ _ref, url } },
              logoAlt,
              theme,
              styleVariant
            },
            _type == 'trustedPartner' => {
              _type,
              _key,
              eyebrow,
              title,
              image{ asset->{ _ref, url } },
              theme,
              eyebrowType,
              eyebrowStyle,
              headingType,
              displayType,
              textType,
              textAlignment
            },
            _type == 'buttonStack' => {
              _type,
              _key,
              buttons[]{
                _key,
                text,
                link,
                variant,
                buttonSize,
                hasIcon,
                icon,
                mobileFullWidth
              },
              alignment,
              stackDirection,
              gap
            },
            _type == 'logoSetReference' => {
              _type,
              _key,
              pageTitle,
              centerPageTitle,
              reference->{
                _id,
                _type,
                customTitle,
                amerLogos[]{ _key, image{ asset-> }, alt },
                apacLogos[]{ _key, image{ asset-> }, alt },
                emeaLogos[]{ _key, image{ asset-> }, alt },
                ukLogos[]{ _key, image{ asset-> }, alt },
                theme,
                textAlignment,
                showDivider
              }
            },
            _type == 'widgetStatsReference' => {
              _type,
              _key,
              reference->{
                _id,
                _type,
                title,
                stats[]{ _key, value, label, prefix, suffix },
                theme
              }
            },
            _type == 'widgetUserReviewsReference' => {
              _type,
              _key,
              reference->{
                _id,
                _type,
                eyebrow,
                title,
                text,
                badges[]{ _key, image{ asset->{ _ref, url } }, alt, link },
                theme,
                textAlignment,
                eyebrowType,
                headingType,
                displayType,
                textType
              }
            },
            _type == 'testimonialCarouselReference' => {
              _type,
              _key,
              reference->{
                _id,
                _type,
                title,
                testimonials[]{
                  _key,
                  text,
                  author,
                  role,
                  venue,
                  avatar{ asset->{ _ref, url } },
                  logo{ asset->{ _ref, url } }
                },
                theme
              }
            },
            _type == 'hubspotFormReference' => {
              _type,
              _key,
              form->{
                _id,
                _type,
                name,
                portalId,
                formId,
                region
              },
              theme
            },
            _type == 'industrySelector' => {
              _type,
              _key,
              heading,
              industries[]{
                _key,
                name,
                icon,
                link{ href, openInNewTab, noFollow }
              },
              theme
            },
            _type == 'featuresSelectorGlobalReference' => {
              _type,
              _key,
              reference->{
                _id,
                _type,
                eyebrow,
                title,
                text,
                features[]{
                  _key,
                  icon,
                  title,
                  link{ href, openInNewTab, noFollow }
                },
                ctaLabel,
                ctaLink{ href, openInNewTab, noFollow },
                theme,
                textAlignment,
                eyebrowType,
                headingType,
                displayType,
                textType
              }
            },
            _type == 'faqs' => {
              _type,
              _key,
              heading,
              description,
              items[]{ _key, question, answer },
              theme,
              backgroundColor,
              darkBackgroundColor
            },
            _type == 'resultsList' => {
              _type,
              _key,
              heading,
              results[]{
                _key,
                title,
                description,
                image{ asset->{ _ref, url } }
              },
              theme,
              backgroundColor,
              darkBackgroundColor
            },
            _type == 'comparisonTable' => {
              _type,
              _key,
              heading,
              rollerColumnHeading,
              competitorColumnHeading,
              rows[]{
                _key,
                feature,
                rollerSupport,
                competitorSupport
              },
              theme,
              backgroundColor,
              darkBackgroundColor
            },
            _type == 'featuresPricingCard' => {
              _type,
              _key,
              cards[]{
                _key,
                title,
                subtitle,
                showDivider,
                featuresHeading,
                features[]{
                  _key,
                  text,
                  tooltip
                },
                buttonLabel,
                buttonLink
              },
              alignment,
              buttonStyle
            },
            _type == 'featuresHorizontalSlider' => {
              _type,
              _key,
              slides[]{
                _key,
                title,
                content,
                image{ asset->{ _ref, url }, alt },
                linkLabel,
                link{ href, openInNewTab, noFollow }
              },
              theme,
              autoplayDelay
            },
            _type == 'cardSegmentation' => {
              _type,
              _key,
              cards[]{
                _key,
                image{ asset->{ _ref, url }, alt },
                title,
                content,
                linkLabel,
                link{ href, openInNewTab, noFollow }
              },
              theme
            },
            _type == 'industrySelectorGlobal' => {
              _type,
              _key,
              heading {
                eyebrow,
                title,
                text,
                theme,
                textAlignment,
                eyebrowType,
                eyebrowStyle,
                headingType,
                displayType,
                textType,
                addBorderLine,
                experimentActive,
                variants[]{
                  _key,
                  variantLabel,
                  targetRegions,
                  eyebrow,
                  title,
                  text
                }
              },
              industries[]{
                _key,
                icon,
                title,
                link{ href, openInNewTab, noFollow }
              },
              ctaLabel,
              ctaLink{ href, openInNewTab, noFollow },
              theme
            },
            _type == 'industrySelectorGlobalReference' => {
              _type,
              _key,
              reference->{
                _id,
                _type,
                heading {
                  eyebrow,
                  title,
                  text,
                  theme,
                  textAlignment,
                  eyebrowType,
                  eyebrowStyle,
                  headingType,
                  displayType,
                  textType,
                  addBorderLine,
                  experimentActive,
                  variants[]{
                    _key,
                    variantLabel,
                    targetRegions,
                    eyebrow,
                    title,
                    text
                  }
                },
                industries[]{
                  _key,
                  icon,
                  title,
                  link{ href, openInNewTab, noFollow }
                },
                ctaLabel,
                ctaLink{ href, openInNewTab, noFollow },
                theme
              }
            },
            _type == 'widgetUserReviewCard' => {
              _type,
              _key,
              eyebrow,
              title,
              text,
              badges[]{ _key, image{ asset-> }, alt, link },
              theme,
              textAlignment,
              eyebrowType,
              headingType,
              displayType,
              textType
            }
          },
          column3[]{
            ...,
            _type == 'image' => { ..., asset-> },
            _type == 'advancedImage' => {
              _type,
              _key,
              image{ asset->{ _ref, url, metadata{ dimensions } } },
              alt,
              caption,
              loading,
              fetchpriority,
              responsiveBehavior,
              maxWidth,
              customWidth,
              customHeight,
              aspectRatio,
              showButton,
              buttonLink,
              buttonText,
              buttonOpenInNewTab,
              alignment,
              borderRadius,
              shadow,
              objectFit
            },
            _type == 'headingComposition' => {
              _type,
              _key,
              eyebrow,
              title,
              text,
              theme,
              textAlignment,
              eyebrowType,
              eyebrowStyle,
              headingType,
              displayType,
              textType,
              addBorderLine,
              experimentActive,
              variants[]{
                _key,
                variantLabel,
                targetRegions,
                eyebrow,
                title,
                text
              }
            },
            _type == 'buttonStack' => {
              _type,
              _key,
              buttons[]{
                _key,
                text,
                link,
                variant,
                buttonSize,
                hasIcon,
                icon,
                mobileFullWidth
              },
              alignment,
              stackDirection,
              gap
            }
          },
          column4[]{
            ...,
            _type == 'image' => { ..., asset-> },
            _type == 'advancedImage' => {
              _type,
              _key,
              image{ asset->{ _ref, url, metadata{ dimensions } } },
              alt,
              caption,
              loading,
              fetchpriority,
              responsiveBehavior,
              maxWidth,
              customWidth,
              customHeight,
              aspectRatio,
              showButton,
              buttonLink,
              buttonText,
              buttonOpenInNewTab,
              alignment,
              borderRadius,
              shadow,
              objectFit
            },
            _type == 'headingComposition' => {
              _type,
              _key,
              eyebrow,
              title,
              text,
              theme,
              textAlignment,
              eyebrowType,
              eyebrowStyle,
              headingType,
              displayType,
              textType,
              addBorderLine,
              experimentActive,
              variants[]{
                _key,
                variantLabel,
                targetRegions,
                eyebrow,
                title,
                text
              }
            },
            _type == 'buttonStack' => {
              _type,
              _key,
              buttons[]{
                _key,
                text,
                link,
                variant,
                buttonSize,
                hasIcon,
                icon,
                mobileFullWidth
              },
              alignment,
              stackDirection,
              gap
            }
          }
        },
        _type == 'divider' => {
          _type,
          _key,
          style,
          marginTop,
          marginBottom
        }
      },
      headerTheme,
      hideHeaderMenu,
      announcementBar
    }`,
    params: { slug },
    request,
    queryType: 'page',
  });
}

/** One of the System Pages: the 404 page and the other error pages. */
export async function getSystemPage(code: SystemPageCode, request?: Request) {
  return await loadQuery<SystemPage | null>({
    query: groq`*[_type == "systemPage" && _id == $id][0]{
      _id,
      heading,
      linkLabel,
      linkHref,
      headerTheme
    }`,
    params: { id: systemPageId(code) },
    request,
    queryType: 'page',
  });
}
