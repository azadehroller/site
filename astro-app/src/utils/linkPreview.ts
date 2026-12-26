/**
 * Link previews while the staging sign-in gate is on (`middleware.ts`).
 *
 * Slack, Facebook, X and the others read a shared link with a bot, which cannot
 * sign in. These bots get the page's preview tags (title, description, image) and
 * nothing else. A user agent can be faked, so treat those tags as public: never
 * return more of the page here.
 */

/**
 * Bots that robots.txt must name, because some of them (Twitterbot, LinkedInBot)
 * read it before they fetch a page.
 */
export const LINK_PREVIEW_ROBOTS = [
  'Slackbot',
  'Slackbot-LinkExpanding',
  'facebookexternalhit', // Facebook, Instagram, Messenger, Threads
  'Twitterbot',
  'LinkedInBot',
  'TelegramBot',
  'WhatsApp',
  'Discordbot',
  'SkypeUriPreview', // Microsoft Teams
  'Pinterestbot',
  'redditbot',
] as const;

/**
 * The apps' own browsers must not match, or a person would get an empty page:
 * "WhatsApp" counts only at the start, and no pattern matches Slack_SSB,
 * FBAN/FBAV, "Twitter for iPhone" or LinkedInApp. iMessage names
 * facebookexternalhit and Twitterbot in its user agent.
 */
const LINK_PREVIEW_BOT =
  /^WhatsApp\/|Slackbot|facebookexternalhit|Twitterbot|LinkedInBot|TelegramBot|Discordbot|SkypeUriPreview|Pinterestbot|redditbot/i;

export function isLinkPreviewBot(request: Request): boolean {
  if (request.method !== 'GET' && request.method !== 'HEAD') return false;
  return LINK_PREVIEW_BOT.test(request.headers.get('user-agent') ?? '');
}

// Quoted values may contain ">", so they are matched as a whole.
const TITLE_OR_META = /<title>[^<]*<\/title>|<meta\s(?:[^>"]|"[^"]*")*>/g;
const PREVIEW_META = /\s(?:name|property)="(?:description|robots|og:[^"]+|article:[^"]+|twitter:[^"]+)"/;
// og:url names the live domain. Facebook and LinkedIn would read that page instead.
const OG_URL = /\sproperty="og:url"/;

/**
 * The preview tags of a rendered page as a page of their own. Null when the
 * response is not a normal HTML page; the caller then sends the sign-in redirect.
 */
export async function linkPreviewResponse(page: Response): Promise<Response | null> {
  if (page.status !== 200 || !page.headers.get('content-type')?.includes('text/html')) return null;

  const [head] = (await page.text()).split('</head>', 1);
  const tags = (head.match(TITLE_OR_META) ?? []).filter(
    (tag) => tag.startsWith('<title>') || (PREVIEW_META.test(tag) && !OG_URL.test(tag))
  );
  if (!tags.some((tag) => tag.includes('property="og:title"'))) return null;

  return new Response(
    `<!DOCTYPE html>\n<html>\n<head>\n<meta charset="utf-8">\n${tags.join('\n')}\n</head>\n<body></body>\n</html>\n`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}
