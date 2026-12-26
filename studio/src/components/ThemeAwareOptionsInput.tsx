import {useEffect, useMemo, useRef} from 'react'
import {set, useFormValue, type StringInputProps} from 'sanity'
import {
  defaultStandaloneTwoColumnBackground,
  defaultStandaloneTwoColumnEyebrowColor,
  defaultStandaloneTwoColumnTextColor,
  resolveStandaloneTwoColumnTheme,
  STANDALONE_TWO_COLUMN_BACKGROUNDS,
  STANDALONE_TWO_COLUMN_BLOCK_BACKGROUNDS,
  STANDALONE_TWO_COLUMN_SECTION_BACKGROUNDS,
  STANDALONE_TWO_COLUMN_EYEBROW_COLORS,
  STANDALONE_TWO_COLUMN_SECTION_EYEBROW_COLORS,
  STANDALONE_TWO_COLUMN_TEXT_COLORS,
  standaloneTwoColumnOptionsForTheme,
  toSanityList,
  type StandaloneTwoColumnThemedOption,
  type StandaloneTwoColumnTheme,
} from '../../../astro-app/src/components/standaloneTwoColumn/options'
import {CTA_BANNER_BACKGROUNDS} from '../../../astro-app/src/components/ctaBanner/options'
import {
  STANDALONE_ONE_COLUMN_BACKGROUNDS,
  STANDALONE_ONE_COLUMN_EYEBROW_COLORS,
} from '../../../astro-app/src/components/standaloneOneColumn/options'
import {
  STATS_ROW_BACKGROUNDS,
  defaultStatsRowBackground,
} from '../../../astro-app/src/components/statsRow/options'
import {
  TRUSTED_BY_BACKGROUNDS,
  defaultTrustedByBackground,
} from '../../../astro-app/src/components/trustedBy/options'

function createThemeAwareOptionsInput(
  allOptions: readonly StandaloneTwoColumnThemedOption[],
  fallbackForTheme: (theme: StandaloneTwoColumnTheme) => string,
  levelsToBlock = 1,
) {
  return function ThemeAwareOptionsInput(props: StringInputProps) {
    const blockPath = props.path.slice(0, -levelsToBlock)
    const rawTheme = useFormValue([...blockPath, 'theme']) as string | undefined
    const rawBackground = useFormValue([...blockPath, 'background']) as string | undefined
    const theme = resolveStandaloneTwoColumnTheme(rawTheme, rawBackground)
    const onChange = props.onChange

    const list = useMemo(
      () => toSanityList(standaloneTwoColumnOptionsForTheme(allOptions, theme)),
      [theme],
    )

    const fallback = fallbackForTheme(theme)
    const current = typeof props.value === 'string' ? props.value : undefined
    const lastTheme = useRef(theme)

    useEffect(() => {
      if (lastTheme.current === theme) return
      lastTheme.current = theme
      if (current && !list.some((item) => item.value === current)) {
        onChange(set(fallback))
      }
    }, [theme, current, fallback, list, onChange])

    return props.renderDefault({
      ...props,
      schemaType: {
        ...props.schemaType,
        options: {
          ...props.schemaType.options,
          list,
        },
      },
    })
  }
}

export const ThemeAwareBackgroundInput = createThemeAwareOptionsInput(
  STANDALONE_TWO_COLUMN_BACKGROUNDS,
  defaultStandaloneTwoColumnBackground,
)

export const ThemeAwareTextColorInput = createThemeAwareOptionsInput(
  STANDALONE_TWO_COLUMN_TEXT_COLORS,
  defaultStandaloneTwoColumnTextColor,
)

export const ThemeAwareEyebrowColorInput = createThemeAwareOptionsInput(
  STANDALONE_TWO_COLUMN_EYEBROW_COLORS,
  defaultStandaloneTwoColumnEyebrowColor,
  2,
)

/** CTA Banner backgrounds: the shared list plus the white-to-light-blue fade. */
export const ThemeAwareCtaBannerBackgroundInput = createThemeAwareOptionsInput(
  CTA_BANNER_BACKGROUNDS,
  defaultStandaloneTwoColumnBackground,
)

/** Stats Row backgrounds: the shared list plus soft blue (#EBF2FE). */
export const ThemeAwareStatsRowBackgroundInput = createThemeAwareOptionsInput(
  STATS_ROW_BACKGROUNDS,
  defaultStatsRowBackground,
)

/** Trusted By backgrounds: the shared list plus the white-to-light-blue fade. */
export const ThemeAwareTrustedByBackgroundInput = createThemeAwareOptionsInput(
  TRUSTED_BY_BACKGROUNDS,
  defaultTrustedByBackground,
)

/** Two Column block only: adds soft blue, pale blue and purple. */
export const ThemeAwareTwoColumnBlockBackgroundInput = createThemeAwareOptionsInput(
  STANDALONE_TWO_COLUMN_BLOCK_BACKGROUNDS,
  defaultStandaloneTwoColumnBackground,
)

/** The shared list plus soft blue (#EBF2FE). */
export const ThemeAwareTwoColumnBackgroundInput = createThemeAwareOptionsInput(
  STANDALONE_TWO_COLUMN_SECTION_BACKGROUNDS,
  defaultStandaloneTwoColumnBackground,
)

/** Standalone One Column backgrounds: the two-column list plus the navy gradient (hero). */
export const ThemeAwareOneColumnBackgroundInput = createThemeAwareOptionsInput(
  STANDALONE_ONE_COLUMN_BACKGROUNDS,
  defaultStandaloneTwoColumnBackground,
)

/** One Column block only: adds bright blue. */
export const ThemeAwareOneColumnEyebrowColorInput = createThemeAwareOptionsInput(
  STANDALONE_ONE_COLUMN_EYEBROW_COLORS,
  defaultStandaloneTwoColumnEyebrowColor,
  2,
)

/** Two Column block only: adds the report-page colours. */
export const ThemeAwareTwoColumnEyebrowColorInput = createThemeAwareOptionsInput(
  STANDALONE_TWO_COLUMN_SECTION_EYEBROW_COLORS,
  defaultStandaloneTwoColumnEyebrowColor,
  2,
)
