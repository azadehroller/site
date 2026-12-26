import type { APIRoute } from 'astro';
import { searchPosts } from '@utils/sanity';
import { postHref } from '@utils/blog';
import { cleanStega } from '@utils/stega';

const MIN_LENGTH = 2;
const MAX_LENGTH = 100;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

/** Search behind the field on /blog: the ten newest posts whose title or excerpt matches. */
export const GET: APIRoute = async ({ request, url }) => {
  // `*` is GROQ's wildcard; a search for it would match everything.
  const query = (url.searchParams.get('q') ?? '').replaceAll('*', '').trim().slice(0, MAX_LENGTH);
  if (query.length < MIN_LENGTH) return json({ results: [] });

  try {
    const { data } = await searchPosts(query, 10, request);
    return json({ results: data.map((post) => ({ title: cleanStega(post.title), url: postHref(post) })) });
  } catch (error) {
    console.error('Blog search failed:', error);
    return json({ results: [] }, 500);
  }
};
