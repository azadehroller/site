import groq from "groq";
import { loadQuery } from "../../utils/loadQuery";
import type { CustomerStory } from "../types";
import { seoFields } from "./seo";
import { storySummaryFields } from "./storySummary";

const imageFields = groq`
  asset->{ _id, url, metadata { dimensions { width, height } } },
  alt,
  crop,
  hotspot
`;

const linkFields = groq`{ label, href, openInNewTab }`;

/** Customer story by the last part of its URL (/customers/stories/<slug>). */
export async function getCustomerStory(slug: string, request?: Request) {
  return await loadQuery<CustomerStory | null>({
    query: groq`*[_type == "customerStory" && slug.current == $slug][0]{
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
        _type == 'storyHeroBlock' => {
          heading,
          text,
          watchLabel,
          videoId,
          endMessage,
          endButton ${linkFields},
          posterImage { ${imageFields} },
          "backgroundVideoUrl": backgroundVideo.asset->url,
          "backgroundVideoWebmUrl": backgroundVideoWebm.asset->url
        },
        _type == 'storySummary' => {
          ${storySummaryFields}
        },
        _type == 'storyGalleryBlock' => {
          images[]{ _key, ${imageFields} }
        },
        _type == 'storyArticleBlock' => {
          chapters[]{
            _key,
            label,
            heading,
            anchorId,
            body[]{
              ...,
              _type == 'block' => {
                markDefs[]{ ..., _type == 'link' => { href, openInNewTab } }
              }
            }
          },
          resultsHeading,
          results[]{ _key, figure, label }
        },
        _type == 'storySupportBlock' => {
          eyebrow,
          heading,
          items[]{ _key, icon { ${imageFields} }, title, text },
          stats[]{ _key, figure, label }
        },
        _type == 'storyClosingBlock' => {
          eyebrow,
          heading,
          text,
          action,
          button ${linkFields},
          "form": form->{ _id, name, portalId, formId, region },
          thanksMessage
        }
      }
    }`,
    params: { slug },
    request,
    queryType: 'page',
  });
}
