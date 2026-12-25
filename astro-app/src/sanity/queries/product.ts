import groq from "groq";
import { loadQuery } from "../../utils/loadQuery";
import type { ProductLandingPage, ProductPage } from "../types";
import { cardGridFields } from "./cardGrid";
import { ctaBandFields } from "./ctaBand";
import { faqBlockFields } from "./faqBlock";
import {
  launchFeatureFields,
  launchHeroFields,
  launchReleasesFields,
  launchReportsFields,
  launchUpdatesFields,
} from "./launch";
import { seoFields } from "./seo";
import { standaloneOneColumnFields } from "./standaloneOneColumn";
import { standaloneTwoColumnFields } from "./standaloneTwoColumn";

/** Both page types take the same blocks (LaunchPage.astro renders them). */
const launchPageFields = groq`
  _id,
  _type,
  ${seoFields}
  title,
  sections[] {
    _type,
    _key,
    _type == 'launchHeroBlock' => { ${launchHeroFields} },
    _type == 'launchFeatureBlock' => { ${launchFeatureFields} },
    _type == 'launchReleasesBlock' => { ${launchReleasesFields} },
    _type == 'launchUpdatesBlock' => { ${launchUpdatesFields} },
    _type == 'launchReportsBlock' => { ${launchReportsFields} },
    _type == 'ctaBandBlock' => { ${ctaBandFields} },
    _type == 'standaloneTwoColumnBlock' => { ${standaloneTwoColumnFields} },
    _type == 'standaloneOneColumnBlock' => { ${standaloneOneColumnFields} },
    _type == 'cardGridBlock' => { ${cardGridFields} },
    _type == 'faqBlock' => { ${faqBlockFields} },
    _type == 'globalStatsBlock' => { ... }
  },
  headerTheme,
  announcementBar
`;

/** Product launch index, /product-launch. */
export async function getProductLandingPage(request?: Request) {
  return await loadQuery<ProductLandingPage | null>({
    query: groq`*[_type == "productLandingPage"][0]{ ${launchPageFields} }`,
    request,
    queryType: 'page',
  });
}

/** One product launch, /product-launch/<slug>. */
export async function getProductPage(slug: string, request?: Request) {
  return await loadQuery<ProductPage | null>({
    query: groq`*[_type == "productPage" && slug.current == $slug][0]{ ${launchPageFields}, slug }`,
    params: { slug },
    request,
    queryType: 'page',
  });
}
