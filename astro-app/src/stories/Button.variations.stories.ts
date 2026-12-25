import type { Meta, StoryObj } from 'astrobook';
import ButtonVariantGrid from '@components/foundation/ButtonVariantGrid.astro';
import type { ButtonGroup, ButtonSample } from '@components/foundation/ButtonVariantGrid.astro';
import type { ButtonKind, ButtonTone } from '@components/foundation/buttonOptions';

const meta: Meta<typeof ButtonVariantGrid> = {
  title: 'Foundation/Button/Variations',
  component: ButtonVariantGrid,
};

export default meta;
type Story = StoryObj<typeof ButtonVariantGrid>;

function filledRow(
  label: string,
  kind: ButtonKind,
  tone: ButtonTone,
  surface: ButtonGroup['rows'][number]['surface'] = 'light',
): ButtonGroup['rows'][number] {
  const base: ButtonSample = { kind, tone };
  return {
    label,
    surface,
    samples: [
      base,
      { ...base, icon: 'leading' },
      { ...base, icon: 'trailing' },
      { ...base, forceHover: true },
      { ...base, disabled: true },
    ],
  };
}

const pillColumns = ['Default', 'Leading icon', 'Trailing icon', 'Hover', 'Disabled'];

const groups: ButtonGroup[] = [
  {
    title: 'Hierarchy',
    note: 'One primary button per section. Everything else steps down in prominence.',
    columns: ['Highest', 'High', 'Medium', 'Low', 'Least'],
    rows: [
      {
        label: 'Prominence',
        samples: [
          { kind: 'primary', tone: 'red' },
          { kind: 'primary', tone: 'navy' },
          { kind: 'tertiary', tone: 'navy' },
          { kind: 'quaternary', tone: 'navy', icon: 'outsideTrailing', iconTone: 'red' },
          { kind: 'ghost', tone: 'navy', buttonLabel: 'Ghost' },
        ],
      },
    ],
  },
  {
    title: 'Primary',
    note: 'Filled pill. Padding 8×24. Hover uses the documented darker colour. Disabled is the fill at 45% over white.',
    columns: pillColumns,
    rows: [
      filledRow('Red', 'primary', 'red'),
      filledRow('Blue', 'primary', 'blue'),
      filledRow('Navy', 'primary', 'navy'),
      filledRow('Ink', 'primary', 'ink'),
      filledRow('White', 'primary', 'white', 'tint'),
      filledRow('Purple (report pages)', 'primary', 'purple'),
      filledRow('Pale blue (report pages)', 'primary', 'paleBlue', 'dark'),
    ],
  },
  {
    title: 'Tertiary',
    note: 'Outlined pill. The stroke sits inside the 40px height. Hover fills the button with the stroke colour at 15%.',
    columns: pillColumns,
    rows: [
      filledRow('Navy', 'tertiary', 'navy'),
      filledRow('Blue', 'tertiary', 'blue'),
      filledRow('White', 'tertiary', 'white', 'dark'),
    ],
  },
  {
    title: 'Quaternary',
    note: 'Label plus a 40px icon circle. Hover darkens the circle and opens the gap from 8px to 12px.',
    columns: ['Icon after label', 'Icon before label', 'Hover', 'Disabled'],
    rows: [
      {
        label: 'Red icon',
        samples: [
          { kind: 'quaternary', tone: 'navy', icon: 'outsideTrailing', iconTone: 'red' },
          { kind: 'quaternary', tone: 'navy', icon: 'outsideLeading', iconTone: 'red' },
          { kind: 'quaternary', tone: 'navy', icon: 'outsideTrailing', iconTone: 'red', forceHover: true },
          { kind: 'quaternary', tone: 'navy', icon: 'outsideTrailing', iconTone: 'red', disabled: true },
        ],
      },
      {
        label: 'Blue icon',
        samples: [
          { kind: 'quaternary', tone: 'navy', icon: 'outsideTrailing', iconTone: 'blue' },
          { kind: 'quaternary', tone: 'navy', icon: 'outsideLeading', iconTone: 'blue' },
          { kind: 'quaternary', tone: 'navy', icon: 'outsideTrailing', iconTone: 'blue', forceHover: true },
          { kind: 'quaternary', tone: 'navy', icon: 'outsideTrailing', iconTone: 'blue', disabled: true },
        ],
      },
      {
        label: 'On dark',
        surface: 'dark',
        samples: [
          { kind: 'quaternary', tone: 'white', icon: 'outsideTrailing', iconTone: 'red' },
          { kind: 'quaternary', tone: 'white', icon: 'outsideLeading', iconTone: 'blue' },
          { kind: 'quaternary', tone: 'white', icon: 'outsideTrailing', iconTone: 'red', forceHover: true },
          { kind: 'quaternary', tone: 'white', icon: 'outsideTrailing', iconTone: 'red', disabled: true },
        ],
      },
    ],
  },
  {
    title: 'Icon',
    note: 'Icon only, 40px circle. The label is the accessible name and is not shown.',
    columns: ['Default', 'Hover', 'Disabled'],
    rows: [
      {
        label: 'Blue',
        samples: [
          { kind: 'icon', tone: 'blue' },
          { kind: 'icon', tone: 'blue', forceHover: true },
          { kind: 'icon', tone: 'blue', disabled: true },
        ],
      },
      {
        label: 'Navy',
        samples: [
          { kind: 'icon', tone: 'navy' },
          { kind: 'icon', tone: 'navy', forceHover: true },
          { kind: 'icon', tone: 'navy', disabled: true },
        ],
      },
      {
        label: 'White',
        surface: 'dark',
        samples: [
          { kind: 'icon', tone: 'white' },
          { kind: 'icon', tone: 'white', forceHover: true },
          { kind: 'icon', tone: 'white', disabled: true },
        ],
      },
    ],
  },
  {
    title: 'Ghost',
    note: 'Text only. Least prominence. White ghost hover shifts to the documented light blue.',
    columns: ['Default', 'With icon', 'Hover', 'Disabled'],
    rows: [
      {
        label: 'Navy',
        samples: [
          { kind: 'ghost', tone: 'navy', buttonLabel: 'Ghost' },
          { kind: 'ghost', tone: 'navy', buttonLabel: 'Ghost', icon: 'leading' },
          { kind: 'ghost', tone: 'navy', buttonLabel: 'Ghost', forceHover: true },
          { kind: 'ghost', tone: 'navy', buttonLabel: 'Ghost', disabled: true },
        ],
      },
      {
        label: 'Blue',
        samples: [
          { kind: 'ghost', tone: 'blue', buttonLabel: 'Ghost' },
          { kind: 'ghost', tone: 'blue', buttonLabel: 'Ghost', icon: 'trailing' },
          { kind: 'ghost', tone: 'blue', buttonLabel: 'Ghost', forceHover: true },
          { kind: 'ghost', tone: 'blue', buttonLabel: 'Ghost', disabled: true },
        ],
      },
      {
        label: 'White',
        surface: 'dark',
        samples: [
          { kind: 'ghost', tone: 'white', buttonLabel: 'Ghost' },
          { kind: 'ghost', tone: 'white', buttonLabel: 'Ghost', icon: 'trailing' },
          { kind: 'ghost', tone: 'white', buttonLabel: 'Ghost', forceHover: true },
          { kind: 'ghost', tone: 'white', buttonLabel: 'Ghost', disabled: true },
        ],
      },
    ],
  },
];

export const Matrix: Story = {
  args: { groups },
};
