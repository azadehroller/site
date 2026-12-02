// Server-only: signed draft-mode (preview) cookie.
//
// /api/draft-mode/enable sets the `sanity-preview` cookie only after Sanity's
// preview-URL secret check passes. The cookie used to hold the plain value
// "true", so anyone could set it by hand and get draft content rendered with
// the read token. Now it holds an expiry time plus an HMAC of that expiry, and
// every place that decides "is this a preview request?" verifies the HMAC and
// the expiry. A forged or expired cookie is treated as a normal visitor.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { SANITY_API_READ_TOKEN, SANITY_PREVIEW_SECRET } from 'astro:env/server'

export const PREVIEW_COOKIE = 'sanity-preview'
export const PERSPECTIVE_COOKIE = 'sanity-preview-perspective'

/**
 * How long a draft-mode session lasts. After opening Presentation once, that
 * browser keeps "Open in Studio" and draft content on the site for this long,
 * or until the editor exits preview (/api/draft-mode/disable). Rotating
 * SANITY_PREVIEW_SECRET ends every session at once.
 */
export const PREVIEW_MAX_AGE_SECONDS = 30 * 24 * 60 * 60

const VERSION = 'v1'

/**
 * Signing key. Prefer the dedicated SANITY_PREVIEW_SECRET; otherwise derive a
 * key from the read token (also server-only), so preview keeps working when
 * the dedicated secret isn't set. Rotating either one ends existing sessions.
 * Returns undefined when neither is set — then no cookie can be valid, which
 * matches reality: drafts can't be read without the token anyway.
 */
function signingKey(): string | undefined {
  if (SANITY_PREVIEW_SECRET) return SANITY_PREVIEW_SECRET
  if (SANITY_API_READ_TOKEN) {
    return createHash('sha256').update(`sanity-preview-cookie:${SANITY_API_READ_TOKEN}`).digest('hex')
  }
  return undefined
}

function sign(key: string, expiresAt: number): string {
  return createHmac('sha256', key).update(`${PREVIEW_COOKIE}|${VERSION}|${expiresAt}`).digest('base64url')
}

/** Value for a new preview cookie, or null when no signing key is configured. */
export function createPreviewCookieValue(now: number = Date.now()): string | null {
  const key = signingKey()
  if (!key) return null
  const expiresAt = now + PREVIEW_MAX_AGE_SECONDS * 1000
  return `${VERSION}.${expiresAt}.${sign(key, expiresAt)}`
}

/** True only for an unexpired cookie value signed with the current key. */
export function isValidPreviewCookieValue(value: string | undefined | null, now: number = Date.now()): boolean {
  if (!value) return false
  const key = signingKey()
  if (!key) return false

  const [version, expiresAtRaw, signature, ...rest] = value.split('.')
  if (version !== VERSION || !expiresAtRaw || !signature || rest.length > 0) return false
  if (!/^\d{1,16}$/.test(expiresAtRaw)) return false

  const expiresAt = Number(expiresAtRaw)
  if (!Number.isSafeInteger(expiresAt) || expiresAt <= now) return false

  const expected = Buffer.from(sign(key, expiresAt))
  const actual = Buffer.from(signature)
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}

/** Read one cookie from a raw `Cookie` header (exact name match). */
export function readCookie(cookieHeader: string | null | undefined, name: string): string | undefined {
  if (!cookieHeader) return undefined
  for (const part of cookieHeader.split(';')) {
    const eq = part.indexOf('=')
    if (eq === -1) continue
    if (part.slice(0, eq).trim() !== name) continue
    const raw = part.slice(eq + 1).trim()
    try {
      return decodeURIComponent(raw)
    } catch {
      return raw
    }
  }
  return undefined
}

/** Is this request in draft mode? Verifies the signed cookie from a raw `Cookie` header. */
export function isPreviewRequest(cookieHeader: string | null | undefined): boolean {
  return isValidPreviewCookieValue(readCookie(cookieHeader, PREVIEW_COOKIE))
}
