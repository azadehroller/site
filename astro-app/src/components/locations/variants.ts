import type { StandaloneTwoColumnImage } from '../standaloneTwoColumn/variants';

export interface LocationsRegion {
  _key?: string;
  name?: string;
  text?: string;
}

export interface LocationsProps {
  _type?: 'locationsBlock';
  _key?: string;
  anchorId?: string;
  heading?: string;
  statement?: string;
  regions?: LocationsRegion[] | null;
  /** Decorative. */
  mapImage?: StandaloneTwoColumnImage | null;
  /** Decorative; phones and small tablets. */
  mapImageSmall?: StandaloneTwoColumnImage | null;
  awardsImage?: StandaloneTwoColumnImage | null;
  documentId?: string;
  documentType?: string;
}
