import { urlFor } from '@utils/image';
import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';

/** Poster for MediaVideo, wide enough for sharp screens at the 1264px video width. */
export function launchPoster(image: StandaloneTwoColumnImage | null | undefined) {
  if (!image?.asset) return undefined;
  const id = image.asset._id ?? image.asset._ref;
  const url = id
    ? urlFor({ asset: { _ref: id }, crop: image.crop, hotspot: image.hotspot }).width(2528).fit('max').auto('format').url()
    : image.asset.url;
  return { asset: { url }, alt: image.alt };
}
