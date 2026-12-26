import groq from "groq";
import { loadQuery } from "../../utils/loadQuery";
import { documentPath, PAGE_TYPES } from "../../utils/documentPath";
import { PRODUCTION_BASE } from "../../utils/host";
import { cleanStega } from "../../utils/stega";

/** Queries for the files that list the site: sitemap.xml, llms.txt and the blog feed. */

interface IndexedDocument {
  _type: string;
  _updatedAt: string;
  slug?: string;
  title?: string;
  description?: string;
  canonicalUrl?: string;
  imageUrl?: string;
}

export interface IndexedPage extends IndexedDocument {
  path: string;
}

/** False when the canonical points at another page. */
function isOwnCanonical(canonicalUrl: string | undefined, path: string): boolean {
  const canonical = cleanStega(canonicalUrl);
  if (!canonical) return true;
  try {
    return new URL(canonical, PRODUCTION_BASE).href.replace(/\/$/, '') === new URL(path, PRODUCTION_BASE).href.replace(/\/$/, '');
  } catch {
    return true;
  }
}

/**
 * Every published page that search engines may list: not hidden, not pointing its
 * canonical elsewhere, and for a blog tag or author, with at least one post.
 */
export async function getIndexedPages(request?: Request): Promise<IndexedPage[]> {
  const { data } = await loadQuery<IndexedDocument[]>({
    query: groq`*[
      _type in $types
      && noIndex != true
      && (!(_type in ["blogTopic", "blogAuthor"]) || count(*[_type == "post" && references(^._id)]) > 0)
      && !(_type == "blogTopic" && slug.current == "editor-picks")
    ] | order(_type asc, coalesce(publishedAt, _createdAt) desc) {
      _type,
      "_updatedAt": select(_type == "post" => coalesce(updatedAt, publishedAt, _createdAt), _updatedAt),
      canonicalUrl,
      "slug": slug.current,
      "title": coalesce(seoTitle, title, name),
      "description": coalesce(seoDescription, metaDescription, excerpt),
      "imageUrl": coalesce(seoImage.asset->url, featuredImage.asset->url)
    }`,
    params: { types: PAGE_TYPES },
    request,
  });

  // One entry per address: a slug can be used by two document types.
  const pages = new Map<string, IndexedPage>();
  for (const doc of data ?? []) {
    const path = documentPath(doc._type, doc.slug);
    if (path && isOwnCanonical(doc.canonicalUrl, path) && !pages.has(path)) pages.set(path, { ...doc, path });
  }
  return [...pages.values()];
}

export interface FeedPost {
  title?: string;
  slug?: { current?: string };
  summary?: string;
  date: string;
  image?: { url?: string; alt?: string };
  author?: string;
  topics?: (string | null)[];
}

/** The newest posts, for /blog/rss.xml. */
export async function getFeedPosts(limit: number, request?: Request) {
  return await loadQuery<FeedPost[]>({
    query: groq`*[_type == "post" && defined(slug.current) && noIndex != true]
      | order(coalesce(publishedAt, _createdAt) desc, _id) [0...$limit] {
        title,
        slug,
        "summary": coalesce(excerpt, seoDescription, metaDescription),
        "date": coalesce(publishedAt, _createdAt),
        "image": featuredImage{ alt, "url": asset->url },
        "author": author->name,
        "topics": topics[]->name
      }`,
    params: { limit },
    request,
  });
}
