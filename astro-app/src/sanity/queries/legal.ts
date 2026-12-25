import groq from "groq";
import { loadQuery } from "../../utils/loadQuery";
import type { LegalPage } from "../types";
import { standaloneOneColumnFields } from "./standaloneOneColumn";
import { standaloneTwoColumnFields } from "./standaloneTwoColumn";
import { cardGridFields } from "./cardGrid";
import { ctaBandFields } from "./ctaBand";
import { seoFields } from "./seo";

/** Links in the body are stored in full (typed addresses), so nothing needs resolving. */
const legalTextFields = groq`
  _type,
  _key,
  body,
  sidebarHeading,
  sidebarLinks[] {
    _key,
    label,
    href
  }
`;

export async function getLegalPage(slug: string, request?: Request) {
  return await loadQuery<LegalPage | null>({
    query: groq`*[_type == "legalPage" && slug.current == $slug][0]{
      _id,
      ${seoFields}
      title,
      slug,
      sections[]{
        _type,
        _key,
        _type == 'standaloneOneColumnBlock' => {
          ${standaloneOneColumnFields}
        },
        _type == 'legalTextBlock' => {
          ${legalTextFields}
        },
        _type == 'standaloneTwoColumnBlock' => {
          ${standaloneTwoColumnFields}
        },
        _type == 'cardGridBlock' => {
          ${cardGridFields}
        },
        _type == 'ctaBandBlock' => {
          ${ctaBandFields}
        }
      },
      headerTheme,
      announcementBar
    }`,
    params: { slug },
    request,
    queryType: 'page',
  });
}
