import {defineField} from 'sanity'

type HeaderTheme = 'light' | 'dark' | 'industry_report'

interface HeaderThemeFieldOptions {
  /** Theme preselected on new documents. Existing documents are not changed. */
  initialValue?: HeaderTheme
  /** What visitors see while the field is empty, when it is not Light. */
  emptyTheme?: string
}

/**
 * The "Header Theme" dropdown: the one setting that drives the site header on a
 * page. Every page document uses it, and each needs a 'settings' group.
 * The colors in the titles are --primary-50 and --blue-10 (astro-app colors.css).
 */
export const headerThemeField = ({
  initialValue = 'light',
  emptyTheme = 'Light',
}: HeaderThemeFieldOptions = {}) =>
  defineField({
    name: 'headerTheme',
    title: 'Header Theme',
    type: 'string',
    group: 'settings',
    description: `Sets the color of the site header (logo, menu and buttons) on this page. If empty, the page uses ${emptyTheme}.`,
    options: {
      list: [
        {title: 'Light: white bar, dark text', value: 'light'},
        {title: 'Dark: brand blue bar (#033180), white text', value: 'dark'},
        {title: 'Darker: deep navy bar (#011840), white text', value: 'industry_report'},
      ],
      layout: 'dropdown',
    },
    initialValue,
  })
