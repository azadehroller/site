/** Everything a post page shows, for the two routes that render one. */
import { mainTopic } from './blog';
import { getLayoutData, getPost, getRelatedPosts } from './sanity';

const RELATED_POSTS = 3;

/** Props for templates/blog/BlogPost.astro, or null when no post has this slug. */
export async function loadPostPage(slug: string, request: Request) {
  const [{ data }, layoutSanity] = await Promise.all([getPost(slug, request), getLayoutData(request)]);
  const { post } = data;
  if (!post) return null;

  const topicId = mainTopic(post)?._id;
  const relatedPosts = topicId
    ? (await getRelatedPosts(topicId, post._id.replace(/^drafts\./, ''), RELATED_POSTS, request)).data
    : [];
  const popularPosts = (data.popularPosts ?? []).filter(Boolean);

  return { post, relatedPosts, popularPosts, layoutSanity };
}
