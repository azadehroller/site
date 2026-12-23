import type {Path, ValidationError} from 'sanity'
import {
  CUSTOMER_COUNT_PLACEHOLDER,
  findMistypedPlaceholder,
  isAddress,
} from '../../../astro-app/src/utils/customerCount'

/** Raw code fields: braces are normal there, so a check would only make noise. */
const CODE_KEY = /^(?:html|rawHtml|tableHtml)$/

function checkText(text: string, key: string | undefined, path: Path): ValidationError[] {
  if (isAddress(key, text)) {
    return text.includes(CUSTOMER_COUNT_PLACEHOLDER)
      ? [{message: `${CUSTOMER_COUNT_PLACEHOLDER} does not work in links or slugs. Type the address in full.`, path}]
      : []
  }
  const typo = findMistypedPlaceholder(text)
  return typo
    ? [{message: `"${typo}" looks like a mistyped placeholder. Type ${CUSTOMER_COUNT_PLACEHOLDER} exactly.`, path}]
    : []
}

/** Walk a document and list every mistyped placeholder with the path of its field. */
export function findPlaceholderWarnings(value: unknown, path: Path = [], key?: string): ValidationError[] {
  if (typeof value === 'string') return checkText(value, key, path)

  if (Array.isArray(value)) {
    return value.flatMap((item, index) => {
      const itemKey = (item as {_key?: unknown} | null)?._key
      return findPlaceholderWarnings(item, [...path, typeof itemKey === 'string' ? {_key: itemKey} : index])
    })
  }

  if (typeof value === 'object' && value !== null) {
    const {_type, children} = value as {_type?: unknown; children?: unknown}
    // Rich text: read the paragraph as one string, formatting can split a word.
    if (_type === 'block' && Array.isArray(children)) {
      return checkText(children.map((child) => child?.text ?? '').join(''), undefined, path)
    }
    return Object.entries(value).flatMap(([name, item]) =>
      name.startsWith('_') || CODE_KEY.test(name) ? [] : findPlaceholderWarnings(item, [...path, name], name),
    )
  }

  return []
}

/**
 * Add the check to every document type, so all plain and rich text fields are
 * covered, new ones included, without touching each field. Warnings only: they
 * never stop publishing.
 */
export function withCustomerCountCheck<T extends {type: string; validation?: unknown}>(types: T[]): T[] {
  return types.map((type) => {
    if (type.type !== 'document') return type
    if (type.validation) {
      throw new Error('withCustomerCountCheck: this document type has its own validation; combine the two here.')
    }
    return {
      ...type,
      validation: (Rule: {custom: (fn: (value: unknown) => true | ValidationError[]) => {warning: () => unknown}}) =>
        Rule.custom((value) => {
          const warnings = findPlaceholderWarnings(value)
          return warnings.length > 0 ? warnings : true
        }).warning(),
    }
  })
}
