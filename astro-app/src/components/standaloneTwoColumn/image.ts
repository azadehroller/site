/**
 * Responsive image sources for the Standalone Two Column Block.
 *
 * Sanity assets get a width-based `srcset` through @sanity/image-url (crop and
 * hotspot respected) plus intrinsic `width`/`height` from asset metadata so
 * the browser can reserve space and avoid layout shift. Plain URLs (Storybook
 * fixtures, legacy data) pass through unchanged.
 */
import type { SanityImageLike } from '@sanity/image-url';
import { urlFor } from '@utils/image';
import type { StandaloneTwoColumnImage } from './variants';

export interface ResponsiveImageSource {
  src: string;
  srcset?: string;
  width?: number;
  height?: number;
}

const SANITY_CDN = 'https://cdn.sanity.io/';

/** Candidate widths for a half-width column image (up to 2x on a 640px column). */
export const MEDIA_WIDTHS = [480, 640, 960, 1280] as const;

function assetId(image: StandaloneTwoColumnImage | undefined): string | undefined {
  const asset = image?.asset;
  if (!asset) return undefined;
  if (asset._ref) return asset._ref;
  if (asset._id) return asset._id;
  return undefined;
}

/** Intrinsic size after any editor crop, so width/height keep the real ratio. */
function croppedDimensions(
  image: StandaloneTwoColumnImage,
): { width: number; height: number } | undefined {
  const dims = image.asset?.metadata?.dimensions;
  if (!dims?.width || !dims?.height) return undefined;
  const crop = image.crop;
  const widthFactor = 1 - (crop?.left ?? 0) - (crop?.right ?? 0);
  const heightFactor = 1 - (crop?.top ?? 0) - (crop?.bottom ?? 0);
  return {
    width: Math.max(1, Math.round(dims.width * widthFactor)),
    height: Math.max(1, Math.round(dims.height * heightFactor)),
  };
}

export function buildResponsiveImage(
  image: StandaloneTwoColumnImage | undefined,
  widths: readonly number[] = MEDIA_WIDTHS,
): ResponsiveImageSource | null {
  if (!image?.asset) return null;

  const dimensions = croppedDimensions(image);
  const id = assetId(image);
  const url = image.asset.url;

  if (!id && !(url && url.startsWith(SANITY_CDN))) {
    return url ? { src: url, ...dimensions } : null;
  }

  const source: SanityImageLike = {
    asset: id ? { _ref: id } : { url },
    crop: image.crop,
    hotspot: image.hotspot,
  };

  // Never upscale: drop candidates wider than the (cropped) original.
  const maxWidth = dimensions?.width;
  const fitting = maxWidth ? widths.filter((w) => w <= maxWidth) : [...widths];
  // Originals that fall between candidates (e.g. 1200px) also serve at full size.
  if (maxWidth && maxWidth < widths[widths.length - 1] && !fitting.includes(maxWidth)) {
    fitting.push(maxWidth);
  }
  const candidates = fitting.length > 0 ? fitting : [widths[0]];

  const build = (w: number) => urlFor(source).width(w).auto('format').url();
  const srcset = candidates.map((w) => `${build(w)} ${w}w`).join(', ');
  const fallbackWidth = candidates[Math.min(1, candidates.length - 1)];

  return { src: build(fallbackWidth), srcset, ...dimensions };
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/**
 * CSS `object-position` that keeps the editor's hotspot in frame when an
 * image is shown with `object-fit: cover`.
 *
 * The hotspot is stored relative to the full original, but the served file is
 * already cut to the editor's crop rect (see `buildResponsiveImage`), so the
 * point is re-mapped into the cropped area first. Returns undefined when no
 * hotspot is set, so the browser default (centre) applies.
 */
export function hotspotObjectPosition(
  image: StandaloneTwoColumnImage | undefined,
): string | undefined {
  const hotspot = image?.hotspot;
  if (typeof hotspot?.x !== 'number' || typeof hotspot?.y !== 'number') return undefined;

  const crop = image?.crop;
  const left = crop?.left ?? 0;
  const right = crop?.right ?? 0;
  const top = crop?.top ?? 0;
  const bottom = crop?.bottom ?? 0;
  const width = 1 - left - right;
  const height = 1 - top - bottom;

  const x = width > 0 ? clamp01((hotspot.x - left) / width) : 0.5;
  const y = height > 0 ? clamp01((hotspot.y - top) / height) : 0.5;
  return `${Math.round(x * 100)}% ${Math.round(y * 100)}%`;
}
