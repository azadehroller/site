import groq from "groq";
import { loadQuery } from "../../utils/loadQuery";
import type { BlogAuthor, BlogLandingSettings, BlogTopic, Post, PostCard } from "../types";
import { seoFields } from "./seo";

/** Every published post, newest first. */
const ALL_POSTS = `_type == "post" && defined(slug.current)`;
const NEWEST_FIRST = `order(coalesce(publishedAt, _createdAt) desc, _id)`;
const EDITOR_PICKS_SLUG = "editor-picks";

/**
 * Words in a post, counted across every block that holds text. Used for the
 * reading time, so the cards never have to load whole posts.
 */
const wordCount = `"wordCount": length(string::split(array::join([
  coalesce(pt::text(body[].content[]), ""),
  coalesce(pt::text(body[].items[].answer[]), ""),
  coalesce(pt::text(body[].rows[].cells[].content[]), ""),
  coalesce(array::join(body[defined(items)].items[defined(question)].question, " "), ""),
  coalesce(array::join(body[defined(quote)].quote, " "), "")
], " "), " "))`;

/** What a post card needs. */
const postCard = `
  _type,
  _id,
  _createdAt,
  title,
  slug,
  featuredImage{ asset, alt, hotspot, crop },
  publishedAt,
  "topics": topics[]->{ _id, name, slug },
  ${wordCount}
`;

/** Tags for "Browse categories": most used first, without the internal Editor Picks tag. */
const browseTopics = `*[_type == "blogTopic" && defined(slug.current) && slug.current != "${EDITOR_PICKS_SLUG}"]{
  _id,
  _type,
  name,
  slug,
  "postCount": count(*[${ALL_POSTS} && references(^._id)])
}[postCount > 0] | order(postCount desc, name asc)`;

function pageRange(page: number, perPage: number) {
  const start = (page - 1) * perPage;
  return { start, end: start + perPage };
}

/** Everything the blog index needs, in one request. */
export async function getBlogLandingData(page: number, perPage: number, request?: Request) {
  return await loadQuery<{
    settings: BlogLandingSettings | null;
    posts: PostCard[];
    total: number;
    topics: BlogTopic[];
    editorPicks: PostCard[];
  }>({
    query: groq`{
      "settings": *[_type == "blogLandingPage"][0]{ title, description, headerTheme, ${seoFields} },
      "posts": *[${ALL_POSTS}] | ${NEWEST_FIRST} [$start...$end] { ${postCard} },
      "total": count(*[${ALL_POSTS}]),
      "topics": ${browseTopics},
      "editorPicks": *[${ALL_POSTS} && $page == 1 && "${EDITOR_PICKS_SLUG}" in topics[]->slug.current] | ${NEWEST_FIRST} [0...4] { ${postCard} }
    }`,
    params: { page, ...pageRange(page, perPage) },
    request,
  });
}

/** One tag and a page of its posts. */
export async function getTopicPage(slug: string, page: number, perPage: number, request?: Request) {
  return await loadQuery<{ topic: BlogTopic | null; posts: PostCard[]; total: number }>({
    query: groq`{
      "topic": *[_type == "blogTopic" && slug.current == $slug][0]{ _id, _type, name, slug, description, headerTheme, ${seoFields} },
      "posts": *[${ALL_POSTS} && $slug in topics[]->slug.current] | ${NEWEST_FIRST} [$start...$end] { ${postCard} },
      "total": count(*[${ALL_POSTS} && $slug in topics[]->slug.current])
    }`,
    params: { slug, ...pageRange(page, perPage) },
    request,
  });
}

/** One author and a page of their posts. */
export async function getAuthorPage(slug: string, page: number, perPage: number, request?: Request) {
  return await loadQuery<{ author: BlogAuthor | null; posts: PostCard[]; total: number; topics: BlogTopic[] }>({
    query: groq`{
      "author": *[_type == "blogAuthor" && slug.current == $slug][0]{ _id, _type, name, slug, bio, avatar, headerTheme, ${seoFields} },
      "posts": *[${ALL_POSTS} && author->slug.current == $slug] | ${NEWEST_FIRST} [$start...$end] { ${postCard} },
      "total": count(*[${ALL_POSTS} && author->slug.current == $slug]),
      "topics": ${browseTopics}
    }`,
    params: { slug, ...pageRange(page, perPage) },
    request,
  });
}

/** One post, plus the site-wide "Most popular" posts shown under it. */
export async function getPost(slug: string, request?: Request) {
  return await loadQuery<{ post: Post | null; popularPosts: PostCard[] | null }>({
    query: groq`{
      "post": *[_type == "post" && slug.current == $slug][0]{
        _type,
        _id,
        _createdAt,
        title,
        slug,
        excerpt,
        featuredImage{ asset, alt, hotspot, crop, "url": asset->url },
        publishedAt,
        updatedAt,
        body,
        metaDescription,
        headerTheme,
        ${seoFields}
        ${wordCount},
        "topics": topics[]->{ _id, name, slug },
        "author": author->{ _id, name, slug, bio, avatar }
      },
      "popularPosts": *[_type == "blogLandingPage"][0].popularPosts[]->{ ${postCard} }
    }`,
    params: { slug },
    request,
  });
}

/** The newest other posts that carry this tag. */
export async function getRelatedPosts(topicId: string, currentPostId: string, limit = 3, request?: Request) {
  return await loadQuery<PostCard[]>({
    query: groq`*[
      ${ALL_POSTS}
      && !(_id in [$currentPostId, "drafts." + $currentPostId])
      && $topicId in topics[]._ref
    ] | ${NEWEST_FIRST} [0...$limit] { ${postCard} }`,
    params: { topicId, currentPostId, limit },
    request,
  });
}

/** Posts whose title or excerpt matches the search text. */
export async function searchPosts(searchQuery: string, limit = 10, request?: Request) {
  return await loadQuery<Pick<Post, "title" | "slug">[]>({
    query: groq`*[
      ${ALL_POSTS}
      && (title match $searchQuery || excerpt match $searchQuery)
    ] | ${NEWEST_FIRST} [0...$limit] { title, slug }`,
    params: { searchQuery: `*${searchQuery}*`, limit },
    request,
  });
}
