/**
 * Foundation button vocabulary.
 *
 * Shared by the Button component, Storybook, and any block that renders a
 * button. This is not a page module — editors do not pick it on its own.
 *
 * Colours follow the Website library 2023 button spec (node 2192:98006):
 *   Red   ROLLER Red/50   #ff290c  → --secondary-50
 *   Blue  ROLLER Blue/50  #0960f6  → --blue-50
 *   Navy  ROLLER Blue/30  #033180  → --primary-50
 *   Ink   ROLLER Blue/10  #011840  → --blue-10
 *   White Neutral/white   #ffffff  → --neutral-white
 * Report pages only, not in the library:
 *   Purple    #603ff5  → --iris-50
 *   Pale blue #9dbffb  → --primary-20
 */

export const BUTTON_KINDS = [
  { title: 'Primary', value: 'primary' },
  { title: 'Tertiary', value: 'tertiary' },
  { title: 'Quaternary', value: 'quaternary' },
  { title: 'Icon', value: 'icon' },
  { title: 'Ghost', value: 'ghost' },
] as const;

export const BUTTON_TONES = [
  { title: 'Red', value: 'red' },
  { title: 'Blue', value: 'blue' },
  { title: 'Navy', value: 'navy' },
  { title: 'Ink', value: 'ink' },
  { title: 'White', value: 'white' },
  { title: 'Purple (filled only)', value: 'purple' },
  { title: 'Pale blue (filled only)', value: 'paleBlue' },
  { title: 'Inherit', value: 'inherit' },
] as const;

export const BUTTON_ICON_POSITIONS = [
  { title: 'None', value: 'none' },
  { title: 'Leading', value: 'leading' },
  { title: 'Trailing', value: 'trailing' },
  { title: 'Outside, before the label', value: 'outsideLeading' },
  { title: 'Outside, after the label', value: 'outsideTrailing' },
] as const;

export type ButtonKind = (typeof BUTTON_KINDS)[number]['value'];
export type ButtonTone = (typeof BUTTON_TONES)[number]['value'];
export type ButtonIcon = (typeof BUTTON_ICON_POSITIONS)[number]['value'];

const KIND_VALUES = new Set<string>(BUTTON_KINDS.map((option) => option.value));
const TONE_VALUES = new Set<string>(BUTTON_TONES.map((option) => option.value));
const ICON_VALUES = new Set<string>(BUTTON_ICON_POSITIONS.map((option) => option.value));

export function resolveButtonKind(value: string | undefined, fallback: ButtonKind = 'primary'): ButtonKind {
  return value && KIND_VALUES.has(value) ? (value as ButtonKind) : fallback;
}

export function resolveButtonTone(value: string | undefined, fallback: ButtonTone = 'red'): ButtonTone {
  return value && TONE_VALUES.has(value) ? (value as ButtonTone) : fallback;
}

export function resolveButtonIcon(value: string | undefined, fallback: ButtonIcon = 'none'): ButtonIcon {
  return value && ICON_VALUES.has(value) ? (value as ButtonIcon) : fallback;
}
