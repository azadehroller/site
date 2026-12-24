const LEGACY_COLUMNS = ['column1', 'column2', 'column3', 'column4'] as const

/**
 * Count of H1 headings inside an old Columns section (Heading Composition or
 * Rotating Text set to H1, with a title). Old sections stay on some pages until
 * the rebuild replaces them, so page-level H1 checks have to see them.
 */
export function legacyColumnsH1Count(item: unknown): number {
  if (!item || typeof item !== 'object') return 0
  const block = item as Record<string, unknown>
  if (block._type !== 'columnsBlock') return 0
  return LEGACY_COLUMNS.reduce((count, column) => {
    const content = block[column]
    if (!Array.isArray(content)) return count
    return (
      count +
      content.filter((entry) => {
        if (!entry || typeof entry !== 'object') return false
        const e = entry as {_type?: string; headingType?: string; title?: unknown}
        return (
          (e._type === 'headingComposition' || e._type === 'rotatingTextBlock') &&
          e.headingType === 'h1' &&
          typeof e.title === 'string' &&
          e.title.trim().length > 0
        )
      }).length
    )
  }, 0)
}
