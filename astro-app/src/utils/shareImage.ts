/** Widest a social network shows a share image. */
const SHARE_WIDTH = 1200;

export interface ShareImage {
  url: string;
  width?: number;
  height?: number;
}

/**
 * A Sanity image as a link preview, sitemap or feed can use it: a JPEG up to
 * 1200px wide (transparent parts become white), with its size, which social
 * networks need to show a large preview on the first share. SVG gives nothing,
 * because no social network shows it. Images from elsewhere pass unchanged.
 */
export function shareImage(url: string | undefined | null): ShareImage | undefined {
  if (!url || /\.svg(\?|$)/i.test(url)) return undefined;
  if (!url.startsWith('https://cdn.sanity.io/images/')) return { url };
  const [base] = url.split('?');
  const jpeg = `${base}?w=${SHARE_WIDTH}&fit=max&fm=jpg&q=80&bg=ffffff`;
  const size = /-(\d+)x(\d+)\.\w+$/.exec(base);
  if (!size) return { url: jpeg };
  const [originalWidth, originalHeight] = [Number(size[1]), Number(size[2])];
  const width = Math.min(SHARE_WIDTH, originalWidth);
  return { url: jpeg, width, height: Math.round((originalHeight * width) / originalWidth) };
}
