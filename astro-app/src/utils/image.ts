import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import type { Image } from "@sanity/types";
import { sanityClient } from "sanity:client";

const builder = createImageUrlBuilder(sanityClient);

/**
 * Check if an image has been fully uploaded and processed.
 * Images with _upload property are still being processed.
 */
export function isImageReady(source: any): source is Image {
  if (!source || typeof source !== 'object') {
    return false;
  }

  // If image is still uploading, it's not ready
  if ('_upload' in source) {
    return false;
  }

  // Image needs either an asset reference or _ref
  return !!(source.asset || source._ref);
}

/** Pixel size of an uploaded image, read from its id (`image-<hash>-1600x900-png`). */
export function imageSize(ref: string | undefined): { width: number; height: number } | undefined {
  const match = /-(\d+)x(\d+)-\w+$/.exec(ref ?? '');
  return match ? { width: Number(match[1]), height: Number(match[2]) } : undefined;
}

// Accepts any source the builder understands (Sanity image objects, plain
// asset stubs with only a `url`), so callers don't need casts.
export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}
