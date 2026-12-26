import type { APIRoute } from 'astro';
import { getFeedPosts } from '../../sanity/queries/siteIndex';
import { BLOG_INTRO, postHref } from '@utils/blog';
import { PRODUCTION_BASE } from '@utils/host';
import { shareImage } from '@utils/shareImage';
import { escapeXml } from '@utils/xml';

/** Live lists 10; feed readers and AI crawlers get a little more history here. */
const FEED_LENGTH = 20;

/** The blog feed at its live address, /blog/rss.xml: title, image and summary of the newest posts. */
export const GET: APIRoute = async ({ request }) => {
  const { data: posts } = await getFeedPosts(FEED_LENGTH, request);

  const items = posts.map((post) => {
    const url = escapeXml(new URL(postHref(post), PRODUCTION_BASE).href);
    const image = shareImage(post.image?.url);
    const summary = escapeXml(post.summary);
    const html = [
      image && `<p><a href="${url}"><img src="${escapeXml(image.url)}" alt="${escapeXml(post.image?.alt)}"></a></p>`,
      summary && `<p>${summary}</p>`,
      `<p><a href="${url}">Read the full article</a></p>`,
    ].filter(Boolean).join('');
    return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${summary}</description>
      <content:encoded>${escapeXml(html)}</content:encoded>
${(post.topics ?? []).filter(Boolean).map((topic) => `      <category>${escapeXml(topic)}</category>\n`).join('')}${post.author ? `      <dc:creator>${escapeXml(post.author)}</dc:creator>\n` : ''}${image ? `      <media:content url="${escapeXml(image.url)}" medium="image" type="image/jpeg" />\n` : ''}    </item>`;
  });

  const newest = posts[0] ? `\n    <lastBuildDate>${new Date(posts[0].date).toUTCString()}</lastBuildDate>` : '';
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>ROLLER Blog</title>
    <link>${PRODUCTION_BASE}/blog</link>
    <atom:link href="${PRODUCTION_BASE}/blog/rss.xml" rel="self" type="application/rss+xml" />
    <description>${escapeXml(BLOG_INTRO)}</description>
    <language>en-us</language>${newest}
${items.join('\n')}
  </channel>
</rss>
`,
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
  );
};
