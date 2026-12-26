import type { Meta, StoryObj } from 'astrobook';
import StandaloneTwoColumnVariantGrid from '@components/standaloneTwoColumn/StandaloneTwoColumnVariantGrid.astro';
import {
  STANDALONE_TWO_COLUMN_BACKGROUNDS,
  STANDALONE_TWO_COLUMN_BODY_SIZES,
  STANDALONE_TWO_COLUMN_BODY_SPACINGS,
  STANDALONE_TWO_COLUMN_FIGURE_STYLES,
  STANDALONE_TWO_COLUMN_HEADING_LEVELS,
  STANDALONE_TWO_COLUMN_HEADING_SIZES,
  STANDALONE_TWO_COLUMN_HERO_SPACINGS,
  STANDALONE_TWO_COLUMN_LAYOUTS,
  STANDALONE_TWO_COLUMN_MEDIA_SIDES,
  STANDALONE_TWO_COLUMN_PHONE_MEDIA,
  STANDALONE_TWO_COLUMN_SECTION_PADDINGS,
  STANDALONE_TWO_COLUMN_SECTION_BUTTON_STYLES,
  STANDALONE_TWO_COLUMN_SECTION_EYEBROW_COLORS,
  STANDALONE_TWO_COLUMN_TEXT_COLORS,
  STANDALONE_TWO_COLUMN_THEMES,
  defaultStandaloneTwoColumnBackground,
  defaultStandaloneTwoColumnEyebrowColor,
  defaultStandaloneTwoColumnTextColor,
  type StandaloneTwoColumnProps,
  type StandaloneTwoColumnTheme,
} from '@components/standaloneTwoColumn/variants';
import { reportBody } from './report/fixtures';
import { baseStandaloneTwoColumnProps } from './standaloneTwoColumn/fixtures';

const meta: Meta<typeof StandaloneTwoColumnVariantGrid> = {
  title: 'Standalone Two Column Block/Variations',
  component: StandaloneTwoColumnVariantGrid,
};

export default meta;
type Story = StoryObj<typeof StandaloneTwoColumnVariantGrid>;

function itemsFrom<T extends { title: string; value: string }>(
  options: readonly T[],
  apply: (option: T) => StandaloneTwoColumnProps,
) {
  return options.map((option) => ({
    label: option.title,
    props: apply(option),
  }));
}

export const ButtonStyles: Story = {
  args: {
    items: itemsFrom(STANDALONE_TWO_COLUMN_SECTION_BUTTON_STYLES, (style) => {
      // The white pill is for dark backgrounds only.
      const theme: StandaloneTwoColumnTheme = style.value === 'white' ? 'dark' : 'light';
      return {
        ...baseStandaloneTwoColumnProps,
        theme,
        background: defaultStandaloneTwoColumnBackground(theme),
        textColor: defaultStandaloneTwoColumnTextColor(theme),
        eyebrow: { text: 'Button style', color: defaultStandaloneTwoColumnEyebrowColor(theme) },
        heading: { text: `Button: ${style.title}`, size: 'normal' },
        buttons: [{ label: 'Learn more', style: style.value, link: { href: '#' } }],
      };
    }),
  },
};

export const Themes: Story = {
  args: {
    items: itemsFrom(STANDALONE_TWO_COLUMN_THEMES, (option) => {
      const theme = option.value as StandaloneTwoColumnTheme;
      return {
        ...baseStandaloneTwoColumnProps,
        theme,
        background: defaultStandaloneTwoColumnBackground(theme),
        textColor: defaultStandaloneTwoColumnTextColor(theme),
        eyebrow: {
          text: `${option.title} theme`,
          color: defaultStandaloneTwoColumnEyebrowColor(theme),
        },
        heading: { text: `${option.title} theme text colour`, size: 'normal' },
        buttons: [
          {
            label: 'Learn more',
            style: theme === 'dark' ? 'outlined' : 'transparentRedArrow',
            link: { href: '#' },
          },
        ],
      };
    }),
  },
};

export const Backgrounds: Story = {
  args: {
    items: itemsFrom(STANDALONE_TWO_COLUMN_BACKGROUNDS, (background) => ({
      ...baseStandaloneTwoColumnProps,
      theme: background.theme,
      background: background.value,
      textColor: defaultStandaloneTwoColumnTextColor(background.theme),
      eyebrow: {
        text: 'Background',
        color: defaultStandaloneTwoColumnEyebrowColor(background.theme),
      },
      heading: { text: background.title, size: 'normal' },
      buttons: [
        {
          label: 'Learn more',
          style: background.theme === 'dark' ? 'outlined' : 'transparentRedArrow',
          link: { href: '#' },
        },
      ],
    })),
  },
};

export const TextColors: Story = {
  args: {
    items: itemsFrom(STANDALONE_TWO_COLUMN_TEXT_COLORS, (color) => {
      const theme = (color.themes[0] ?? 'light') as StandaloneTwoColumnTheme;
      return {
        ...baseStandaloneTwoColumnProps,
        theme,
        background: defaultStandaloneTwoColumnBackground(theme),
        textColor: color.value,
        eyebrow: {
          text: `${color.title} text`,
          color: defaultStandaloneTwoColumnEyebrowColor(theme),
        },
        heading: { text: `${color.title} heading and body`, size: 'normal' },
        buttons: [
          {
            label: 'Learn more',
            style: theme === 'dark' ? 'outlined' : 'transparentRedArrow',
            link: { href: '#' },
          },
        ],
      };
    }),
  },
};

export const HeadingSizes: Story = {
  args: {
    items: itemsFrom(STANDALONE_TWO_COLUMN_HEADING_SIZES, (size) => ({
      ...baseStandaloneTwoColumnProps,
      // As H1 (the hero case): Normal follows the level, Section, Large and Title do not.
      heading: { text: `${size.title} heading size`, size: size.value, level: 'h1' },
    })),
  },
};

export const BodySizes: Story = {
  args: {
    items: itemsFrom(STANDALONE_TWO_COLUMN_BODY_SIZES, (size) => ({
      ...baseStandaloneTwoColumnProps,
      heading: { text: `${size.title} paragraph size`, size: 'normal' },
      bodySize: size.value,
    })),
  },
};

export const EyebrowColors: Story = {
  args: {
    items: itemsFrom(STANDALONE_TWO_COLUMN_SECTION_EYEBROW_COLORS, (color) => {
      const theme = (
        color.themes.includes('light') ? 'light' : 'dark'
      ) as StandaloneTwoColumnTheme;
      return {
        ...baseStandaloneTwoColumnProps,
        theme,
        background: defaultStandaloneTwoColumnBackground(theme),
        textColor: defaultStandaloneTwoColumnTextColor(theme),
        eyebrow: { text: `${color.title} eyebrow`, color: color.value },
        heading: { text: 'Eyebrow colour', size: 'normal' },
      };
    }),
  },
};

export const Layouts: Story = {
  args: {
    items: itemsFrom(STANDALONE_TWO_COLUMN_LAYOUTS, (option) => ({
      ...baseStandaloneTwoColumnProps,
      layout: option.value,
      rowMode: 'single',
      mediaSide: 'right',
      heading: { text: option.title, size: 'normal' },
    })),
  },
};

export const MediaSides: Story = {
  args: {
    items: itemsFrom(STANDALONE_TWO_COLUMN_MEDIA_SIDES, (side) => ({
      ...baseStandaloneTwoColumnProps,
      mediaSide: side.value,
      mediaOnTopMobile: side.value === 'left',
      heading: { text: `Media on the ${side.title.toLowerCase()}`, size: 'normal' },
    })),
  },
};

/** Outline level only: every item looks the same, the rendered tag differs. */
export const HeadingLevels: Story = {
  args: {
    items: itemsFrom(STANDALONE_TWO_COLUMN_HEADING_LEVELS, (level) => ({
      ...baseStandaloneTwoColumnProps,
      heading: { text: `Rendered as ${level.value.toUpperCase()}`, size: 'normal', level: level.value },
    })),
  },
};

export const Paddings: Story = {
  args: {
    items: itemsFrom(STANDALONE_TWO_COLUMN_SECTION_PADDINGS, (padding) => ({
      ...baseStandaloneTwoColumnProps,
      background: 'lightBlue',
      paddingTop: padding.value,
      paddingBottom: padding.value,
      heading: { text: `Space above and below: ${padding.title}`, size: 'normal' },
    })),
  },
};

/** Live industry sub-page heroes: each spacing on the split live uses it with. */
export const HeroSpacings: Story = {
  args: {
    items: itemsFrom(STANDALONE_TWO_COLUMN_HERO_SPACINGS, (spacing) => ({
      ...baseStandaloneTwoColumnProps,
      layout: spacing.value === 'roomy' ? 'widerMedia' : 'widerText',
      heroSpacing: spacing.value,
      mediaSide: 'right',
      mediaOnTopMobile: true,
      heading: { text: `Hero spacing: ${spacing.title}`, size: 'title', level: 'h1' },
    })),
  },
};

/**
 * Live competitor-page heroes: wide text column, square image box, media edge
 * to edge and full-width buttons on phones (view below 768px to compare).
 */
export const CompetitorHeroes: Story = {
  args: {
    items: itemsFrom(STANDALONE_TWO_COLUMN_PHONE_MEDIA, (phoneMedia) => ({
      ...baseStandaloneTwoColumnProps,
      layout: 'wideText',
      heroSpacing: 'compactLowImage',
      paddingBottom: 'medium',
      phoneMedia: phoneMedia.value,
      fullWidthButtonsOnPhones: true,
      squareImage: true,
      mediaSide: 'right',
      mediaOnTopMobile: false,
      heading: { text: `Media on phones: ${phoneMedia.title}`, size: 'large', level: 'h1', wrap: 'fill' },
    })),
  },
};

/** Live competitor pages: 64px between rows instead of 80px. */
export const CloseRows: Story = {
  args: {
    items: [
      {
        label: 'Close rows (64px)',
        props: {
          ...baseStandaloneTwoColumnProps,
          background: 'softBlue',
          rowGap: 'close',
          mediaSide: 'left',
          heading: { text: 'First row', size: 'normal' },
          moreRows: [
            {
              _key: 'second',
              mediaSide: 'right',
              image: baseStandaloneTwoColumnProps.image,
              heading: { text: 'Second row', size: 'normal' },
              body: baseStandaloneTwoColumnProps.body,
            },
          ],
        },
      },
    ],
  },
};

/** Live /about-us/values: lines around the rows, small pictures. */
export const LinedRows: Story = {
  args: {
    items: [
      {
        label: 'Lines between the rows',
        props: {
          ...baseStandaloneTwoColumnProps,
          layout: 'wideText',
          rowGap: 'lined',
          heading: { text: 'First row', size: 'normal' },
          moreRows: [
            {
              _key: 'second',
              image: baseStandaloneTwoColumnProps.image,
              heading: { text: 'Second row', size: 'normal' },
              body: baseStandaloneTwoColumnProps.body,
            },
          ],
        },
      },
    ],
  },
};

/** Live report pages: taller lines and a tight list. */
export const BodySpacings: Story = {
  args: {
    items: itemsFrom(STANDALONE_TWO_COLUMN_BODY_SPACINGS, (spacing) => ({
      ...baseStandaloneTwoColumnProps,
      heading: { text: spacing.title, size: 'normal' },
      body: reportBody,
      bodySize: 'large',
      bodySpacing: spacing.value,
    })),
  },
};

/** Live /2026-benchmark-report: two figures instead of an image. */
export const Figures: Story = {
  args: {
    items: itemsFrom(STANDALONE_TWO_COLUMN_FIGURE_STYLES, (style) => ({
      ...baseStandaloneTwoColumnProps,
      theme: 'dark',
      background: 'darkBlue',
      textColor: 'white',
      eyebrow: { text: 'Two figures', color: 'brightBlue' },
      heading: { text: style.title, size: 'normal' },
      buttons: [],
      mediaType: 'figures',
      figureStyle: style.value,
      figures: [
        { _key: 'one', value: '4.9x', label: 'Member visits' },
        { _key: 'two', value: '1.3x', label: 'Non-member visits' },
      ],
    })),
  },
};
