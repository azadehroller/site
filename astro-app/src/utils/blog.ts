/** Small helpers shared by the blog pages and cards. */
import { postPath } from './postPath';
import { cleanStega } from './stega';
import type { BlogAuthor, BlogTopic, PostCard } from '../sanity/types';

export const POSTS_PER_PAGE = 9;
const WORDS_PER_MINUTE = 300;

export const BLOG_TITLE = 'Venue Management Software Blog | ROLLER Software';
export const BLOG_INTRO =
  'We’re here to help. Get free education, tips, and inspiration to help you start and grow a successful venue.';

type WithSlug = { slug?: { current?: string } };
const slugOf = (doc: WithSlug) => cleanStega(doc.slug?.current);

export const postHref = (post: WithSlug) => postPath(slugOf(post));
export const topicHref = (topic: WithSlug) => `/blog/tag/${slugOf(topic)}`;
export const authorHref = (author: Pick<BlogAuthor, 'slug'>) => `/blog/author/${slugOf(author)}`;

/** The topic a post is shown under: its first one that still exists. */
export function mainTopic(post: Pick<PostCard, 'topics'>): BlogTopic | undefined {
  return post.topics?.find((topic): topic is BlogTopic => Boolean(topic?.name && topic.slug?.current));
}

export const postDate = (post: PostCard) => post.publishedAt || post._createdAt;

/** Whole minutes, 0 for a very short post (then no reading time is shown). */
export const readingMinutes = (wordCount = 0) => Math.round(wordCount / WORDS_PER_MINUTE);

export const lastPage = (total: number) => Math.max(1, Math.ceil(total / POSTS_PER_PAGE));

/** The page number in an address: 1 or higher without leading zeros, otherwise undefined. */
export function parsePageParam(value: string | undefined): number | undefined {
  return value && /^[1-9]\d{0,3}$/.test(value) ? Number(value) : undefined;
}

export const notFound = () => new Response(null, { status: 404, statusText: 'Not Found' });
